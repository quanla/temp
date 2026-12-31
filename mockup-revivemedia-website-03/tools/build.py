"""Rebuild revivemedia.com homepage as a static mockup without scroll-jacking.

Usage: python3 -I tools/build.py <orig_dir> <out_dir>
<orig_dir> holds the live index.html and webflow.css; tools/form.html is the static demo form.
"""
import os, re, sys, html, urllib.parse, urllib.request, hashlib

ORIG, OUT = sys.argv[1], sys.argv[2]
SITE = "https://www.revivemedia.com"
CDN = re.compile(r'https://cdn\.prod\.website-files\.com/[^\s"\'<>,]+')

src = open(os.path.join(ORIG, "index.html"), encoding="utf-8").read()
css = open(os.path.join(ORIG, "webflow.css"), encoding="utf-8").read()

# ---------- body extraction ----------
body = src[src.find("<body"):]
body = body[body.find(">") + 1: body.rfind("</body>")]


def remove_balanced(s, start_pat, tag="div"):
    """Remove the element whose opening tag matches start_pat (regex), with its subtree."""
    while True:
        m = re.search(start_pat, s)
        if not m:
            return s
        depth, pos = 0, m.start()
        for t in re.finditer(r'<(/?)%s\b[^>]*>' % tag, s[m.start():]):
            depth += -1 if t.group(1) else 1
            if depth == 0:
                end = m.start() + t.end()
                break
        s = s[:pos] + s[end:]


# cookie banner + its styles/scripts
body = remove_balanced(body, r'<div id="cookie-banner"')
# GTM noscript iframe
body = re.sub(r'<div class="w-embed w-iframe"><noscript>.*?</noscript></div>', "", body, flags=re.S)
body = re.sub(r'<noscript>.*?</noscript>', "", body, flags=re.S)

# collect inline <style> blocks (drop cookie + lenis-fix ones)
styles = []
def take_style(m):
    t = m.group(1)
    if "#cookie-banner" in t or "FIX A" in t:
        return ""
    styles.append(t.strip("\n"))
    return ""
body = re.sub(r'<style[^>]*>(.*?)</style>', take_style, body, flags=re.S)
# head style block too
for m in re.finditer(r'<style[^>]*>(.*?)</style>', src[:src.find("<body")], flags=re.S):
    styles.insert(0, m.group(1).strip("\n"))

# HubSpot form embed -> static form
FORM = open(os.path.join(os.path.dirname(os.path.abspath(__file__)), "form.html"), encoding="utf-8").read()
body = re.sub(r'(<div class="contact-form-2">)\s*<div class="w-embed w-script">.*?</div>',
              lambda m: m.group(1) + FORM, body, count=1, flags=re.S)

# all scripts out (behaviour is rewritten in js/home.js)
body = re.sub(r'<script\b[^>]*>.*?</script>', "", body, flags=re.S)
# embeds left empty after pulling styles/scripts
body = re.sub(r'<div class="[^"]*\bw-embed\b[^"]*">\s*</div>', "", body)
# Webflow interaction ids
body = re.sub(r'\sdata-w-id="[^"]*"', "", body)
# Webflow interaction start-state transforms (we style these states in css/home.css)
body = re.sub(r'\sstyle="-webkit-transform:translate3d\(0, 0, 0\)[^"]*"', "", body)
# tracking pixel
body = re.sub(r'<img[^>]*px\.ads\.linkedin\.com[^>]*>', "", body)

# links: home stays local, other pages go to the live site
body = re.sub(r'href="/"', 'href="./"', body)
body = re.sub(r'href="(/[^"/][^"]*)"', lambda m: 'href="%s%s"' % (SITE, m.group(1)), body)
body = re.sub(r'\saria-current="page"', "", body)

# ---------- assets ----------
os.makedirs(os.path.join(OUT, "images"), exist_ok=True)
os.makedirs(os.path.join(OUT, "css"), exist_ok=True)
os.makedirs(os.path.join(OUT, "js"), exist_ok=True)
local = {}

def fetch(url, sub="images"):
    if url in local:
        return local[url] or url
    name = urllib.parse.unquote(url.split("/")[-1].split("?")[0])
    name = re.sub(r'^[0-9a-f]{24}[_-]', "", name)
    name = re.sub(r'[^A-Za-z0-9._-]+', "-", name).strip("-").lower()
    base, ext = os.path.splitext(name)
    name = "%s-%s%s" % (base[:60], hashlib.md5(url.encode()).hexdigest()[:6], ext)
    path = os.path.join(OUT, sub, name)
    if not os.path.exists(path):
        req = urllib.request.Request(url, headers={"User-Agent": "Mozilla/5.0"})
        try:
            with urllib.request.urlopen(req, timeout=60) as r:
                data = r.read()
        except Exception as e:
            print("SKIP", url, e)
            local[url] = None
            return url
        open(path, "wb").write(data)
    local[url] = name
    return name

def prefix(p, url):
    n = fetch(url)
    return n if n.startswith("http") else p + n

# srcset: keep only up to 1080w variants + original to limit download size
def fix_srcset(m):
    parts = []
    for item in m.group(1).split(","):
        item = item.strip()
        if not item:
            continue
        url, *w = item.split()
        width = int(w[0][:-1]) if w and w[0].endswith("w") else 0
        if "-p-" in url and width > 1080:
            continue
        parts.append(" ".join([prefix("images/", url)] + w))
    return 'srcset="%s"' % ", ".join(parts)
body = re.sub(r'srcset="([^"]*)"', fix_srcset, body)
body = CDN.sub(lambda m: prefix("images/", m.group(0)), body)

# ---------- prune the shared Webflow stylesheet to homepage selectors ----------
used = set()
for m in re.finditer(r'class="([^"]*)"', body):
    used.update(m.group(1).split())
used.update(["body", "active", "prev", "next", "short", "open", "w--open", "w-mod-js", "w-mod-touch"])
extra_css = "\n".join(styles)

def selector_ok(sel):
    sel = re.sub(r':(not|is|where|has)\([^)]*\)', "", sel)
    classes = re.findall(r'\.(-?[_a-zA-Z][\w-]*)', sel)
    return all(c in used for c in classes)

def prune(block):
    out, i = [], 0
    while i < len(block):
        j = block.find("{", i)
        if j < 0:
            break
        head = block[i:j].strip()
        if head.startswith("@media") or head.startswith("@supports"):
            depth, k = 1, j + 1
            while depth:
                depth += {"{": 1, "}": -1}.get(block[k], 0)
                k += 1
            inner = prune(block[j + 1:k - 1])
            if inner.strip():
                out.append("%s {\n%s}\n" % (head, inner))
            i = k
            continue
        if head.startswith("@keyframes") or head.startswith("@-webkit-keyframes"):
            depth, k = 1, j + 1
            while depth:
                depth += {"{": 1, "}": -1}.get(block[k], 0)
                k += 1
            out.append(block[i:k].strip() + "\n")
            i = k
            continue
        k = block.find("}", j)
        rule = block[j:k + 1]
        if head.startswith("@font-face"):
            out.append(head + " " + rule + "\n")
        else:
            sels = [s.strip() for s in head.split(",") if s.strip() and selector_ok(s)]
            if sels:
                out.append(",\n".join(sels) + " " + rule + "\n")
        i = k + 1
    return "".join(out)

pruned = prune(css)
# drop @font-face for families the page never uses
def font_ok(m):
    fam = re.search(r'font-family:\s*["\']?([^;"\']+)', m.group(0)).group(1).strip()
    return m.group(0) if re.search(r'font-family:[^;]*\b%s\b' % re.escape(fam), pruned.replace(m.group(0), "")) else ""
pruned = re.sub(r'@font-face\s*\{[^}]*\}\n?', font_ok, pruned)
pruned = CDN.sub(lambda m: prefix("../images/", m.group(0)), pruned)
extra_css = CDN.sub(lambda m: prefix("../images/", m.group(0)), extra_css)

open(os.path.join(OUT, "css", "webflow-home.css"), "w").write(
    "/* Rules from revivemedia.com's shared Webflow stylesheet that the homepage uses. */\n" + pruned)
open(os.path.join(OUT, "css", "embeds.css"), "w").write(
    "/* Styles the original page kept in Webflow embeds. */\n" + extra_css + "\n")

title = html.unescape(re.search(r'<title>(.*?)</title>', src).group(1))
desc = re.search(r'<meta content="([^"]*)" name="description"', src)
desc = desc.group(1) if desc else ""

page = """<!DOCTYPE html>
<html lang="en" class="w-mod-js">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>{title}</title>
  <meta name="description" content="{desc}">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="css/webflow-home.css">
  <link rel="stylesheet" href="css/embeds.css">
  <link rel="stylesheet" href="css/home.css">
</head>
<body class="body">
{body}
<script src="js/home.js"></script>
</body>
</html>
""".format(title=html.escape(title), desc=desc, body=body.strip())
open(os.path.join(OUT, "index.html"), "w").write(page)
print("assets:", len(local), "css bytes:", len(pruned))
