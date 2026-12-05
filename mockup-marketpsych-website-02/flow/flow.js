// "Our process" as a working pipeline: pick one text (or type your own) and watch it pass through all four stages.
(() => {
    const MP = (window.MP = window.MP || {});
    const {html, raw, signed, rng, seedOf} = MP.util;
    const icon = MP.icon;

    const KINDS = [
        {id: "entity", label: "entity"},
        {id: "event", label: "event"},
        {id: "pos", label: "positive"},
        {id: "neg", label: "negative"},
    ];

    const pad = (n, len = 2) => String(n).padStart(len, "0");
    const clockNow = () => {
        const d = new Date();
        return `${pad(d.getHours())}:${pad(d.getMinutes())}:${pad(d.getSeconds())}.${pad(d.getMilliseconds(), 3)}`;
    };
    const plainText = (parts) => parts.map((part) => (Array.isArray(part) ? part[0] : part)).join("");

    const ownSample = (text) => ({id: "own", source: "own", via: "API", ts: clockNow(), cluster: null, ...MP.tagger.tag(text)});

    // ---------- 01 information ----------
    const stageInfo = (F, sample) => {
        const source = F.sources.find((s) => s.id === sample.source);
        return html`
          <ul class="sources">
            ${F.sources.map(
                (s) => html`
                <li class="${s.id === sample.source ? "is-on" : ""}">
                  <b>${s.name}</b>
                  <span>${s.note}</span>
                  ${s.tags.length ? html`<i>${s.tags.join(" · ")}</i>` : ""}
                </li>`,
            )}
          </ul>
          <figure class="raw">
            <figcaption>${source.name} · ${sample.via} · ${sample.ts}</figcaption>
            <p>${plainText(sample.parts)}</p>
          </figure>`;
    };

    // ---------- 02 AI & NLP ----------
    const stageNlp = (F, sample) => html`
      <p class="engine"><b>${F.engine.name}</b>${F.engine.note}</p>
      <ol class="steps">
        ${F.engine.steps.map((step) => html`<li><span>${step}</span>${icon("check")}</li>`)}
      </ol>
      <p class="tagged">${sample.parts.map((part) => (Array.isArray(part) ? html`<mark class="k-${part[1]}">${part[0]}</mark>` : part))}</p>
      <ul class="legend">
        ${KINDS.map((kind) => html`<li class="k-${kind.id}">${kind.label}</li>`)}
      </ul>`;

    // ---------- 03 intelligence ----------
    const stageIntel = (F, sample) => {
        const source = F.sources.find((s) => s.id === sample.source);
        const record = [
            ["entity", sample.entity],
            ["event", sample.event],
            ["src", source.name.toLowerCase()],
            ["sent", signed(sample.sent)],
            ["ts", sample.ts],
        ];
        const most = Math.max(...F.clusters.map((c) => c.n)) + 1;
        return html`
          <dl class="record">
            ${record.map(([key, val]) => html`<div><dt>${key}</dt><dd>${val}</dd></div>`)}
          </dl>
          <div class="meter" style="--v:${sample.sent}">
            <p class="num">${signed(sample.sent)}<small>${MP.mood.word(sample.sent)}</small></p>
            <p class="bar"><i></i></p>
            <p class="ends"><span>−1 fear</span><span>optimism +1</span></p>
          </div>
          <div class="themes">
            <p class="label">Event clustering</p>
            <ul class="clusters">
              ${F.clusters.map((c) => {
                  const on = c.id === sample.cluster;
                  const n = c.n + (on ? 1 : 0);
                  return html`
                  <li class="${on ? "is-on" : ""}">
                    <span>${c.label}</span>
                    <b>n=${n}${on ? html`<em>+1</em>` : ""}</b>
                    <i style="--w:${Math.round((n / most) * 100)}%"></i>
                  </li>`;
              })}
            </ul>
            ${sample.cluster ? "" : html`<p class="lone">No cluster matches yet. This could be the start of a new narrative.</p>`}
          </div>`;
    };

    // ---------- 04 action ----------
    const DECILES = 10;

    // Two illustrative lines that drift with the text's score: sentiment leads, price follows.
    const sparkline = (sample) => {
        const rand = rng(seedOf(sample.id + sample.ts));
        const N = 40;
        const W = 240;
        const H = 46;
        const walk = (drift, lag) => {
            let v = 0;
            return Array.from({length: N}, (_, i) => (v += (rand() - 0.5) * 0.9 + (i >= lag ? drift : 0)));
        };
        const points = (vals) => {
            const min = Math.min(...vals);
            const span = Math.max(...vals) - min || 1;
            return vals.map((v, i) => `${((i / (N - 1)) * W).toFixed(1)},${(H - 3 - ((v - min) / span) * (H - 6)).toFixed(1)}`).join(" ");
        };
        const drift = sample.sent * 0.5;
        return html`
          <span class="series">
            <svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="none" aria-hidden="true">
              <polyline class="px" points="${points(walk(drift * 0.8, 10))}"/>
              <polyline class="sent" points="${points(walk(drift, 0))}"/>
            </svg>
            <span class="keys"><i class="sent"></i>sent<i class="px"></i>px</span>
          </span>`;
    };

    const outputExtra = (output, sample) => {
        if (output.id === "series") return sparkline(sample);
        if (output.id === "forecast") {
            return html`
              <span class="deciles" aria-hidden="true">
                ${Array.from({length: DECILES}, (_, i) => {
                    const t = i / (DECILES - 1);
                    return html`<i style="--h:${Math.round(22 + t * 78)}%;--c:${MP.mood.css(t * 2 - 1)}"></i>`;
                })}
                <small>D1</small><small>D10</small>
              </span>`;
        }
        if (output.chips) return html`<span class="chips">${output.chips.map((chip) => html`<i>${chip}</i>`)}</span>`;
        if (output.code) return html`<code>${output.code}</code>`;
        return "";
    };

    const stageAction = (F, sample) => html`
      <ul class="outs">
        ${F.outputs.map((o) => html`<li><b>${o.title}</b><span>${o.note}</span>${outputExtra(o, sample)}</li>`)}
      </ul>`;

    const STAGES = [stageInfo, stageNlp, stageIntel, stageAction];

    const render = () => {
        const F = MP.content.flow;
        const first = F.samples[0];
        return html`
          <section class="flow-p8d on-paper" id="process" data-section="flow">
            <div class="wrap">
              ${MP.ui.secHead({
                  n: "01",
                  label: "Our process",
                  title: html`From ingestion to <em>execution.</em>`,
                  aside: "Pick a text and follow it through all four stages.",
              })}
              <fieldset class="picker">
                <legend class="label">Follow one text</legend>
                ${F.samples.map(
                    (s) => html`
                    <label class="chip">
                      <input type="radio" name="flow-sample" value="${s.id}" ${s.id === first.id ? raw("checked") : ""}>
                      <span>${s.pick}</span>
                    </label>`,
                )}
                <label class="chip is-own">
                  <input type="radio" name="flow-sample" value="own">
                  <span>${icon("pen")}${F.ownPick}</span>
                </label>
              </fieldset>
              <form class="own" hidden>
                <input type="text" name="text" maxlength="160" value="${F.ownDefault}" aria-label="Your own headline" autocomplete="off" spellcheck="false">
                <button class="btn is-ink" type="submit">Run it${icon("arrow")}</button>
                <p class="note">A toy tagger with a short word list, running in your browser. Nothing is sent anywhere. A live build would call the Text Tagging Engine.</p>
              </form>
              <div class="line">
                <span class="pulse" aria-hidden="true"><i></i></span>
                <ol class="stages">
                  ${F.steps.map(
                      (step, i) => html`
                      <li class="stage">
                        <header>
                          <b>${step.n}</b>
                          <h3>${step.title}</h3>
                          <p>${step.text}</p>
                        </header>
                        <div class="body">${STAGES[i](F, first)}</div>
                      </li>`,
                  )}
                </ol>
              </div>
            </div>
          </section>`;
    };

    const mount = (root) => {
        const F = MP.content.flow;
        const form = root.querySelector(".own");
        const input = form.elements.text;
        const bodies = [...root.querySelectorAll(".stage > .body")];
        const pulse = root.querySelector(".pulse");
        // The result of the last text the visitor ran, kept so switching samples and back does not lose it.
        let own = ownSample(F.ownDefault);

        // New nodes on every run, so the stage and pulse animations play again.
        const run = (sample) => {
            bodies.forEach((body, i) => {
                body.innerHTML = STAGES[i](F, sample);
            });
            pulse.innerHTML = "<i></i>";
        };

        root.querySelector(".picker").addEventListener("change", (e) => {
            const id = e.target.value;
            form.hidden = id !== "own";
            run(id === "own" ? own : F.samples.find((s) => s.id === id));
        });

        form.addEventListener("submit", (e) => {
            e.preventDefault();
            const text = input.value.trim();
            if (!text) return;
            own = ownSample(text);
            run(own);
        });
    };

    MP.sections = MP.sections || {};
    MP.sections.flow = {render, mount};
})();
