// Small pieces several pages share: channel caps and chips, mix bars, stat readouts, case cards, the lead form.
(() => {
    const RV = (window.RV = window.RV || {});
    const {html, pad2} = RV.util;
    const icon = RV.icon;

    const tagById = Object.fromEntries(RV.caseTags.map((t) => [t.id, t]));

    // The fader-cap glyph that stands for a channel everywhere on the site.
    const cap = (channelId) => html`<i class="cap-g4h ch-${channelId}"></i>`;

    const channelChip = (channelId) => {
        const ch = RV.channelById[channelId];
        return html`<a class="chip ch-${ch.id}" href="#/channels/${ch.id}">${ch.name}</a>`;
    };

    // A case's own colour signature: one segment per channel in its mix.
    const mixbar = (channelIds) =>
        html`<span class="mixbar-p9d" aria-hidden="true">${channelIds.map((id) => html`<i class="ch-${id}"></i>`)}</span>`;

    const readout = ({value, label, note}, mod = "") => html`
        <div class="readout-t5n ${mod}">
          <b class="num">${value}</b>
          <span>${label}</span>
          ${note && html`<small>${note}</small>`}
        </div>`;

    // Cards lead with the live site's categories; cases it left untagged fall back to the channels in their mix.
    const caseChips = (c) =>
        c.tags.length
            ? c.tags.map((id) => html`<span class="chip ch-${tagById[id].ch}">${tagById[id].name}</span>`)
            : c.channels.map((id) => html`<span class="chip ch-${id}">${RV.channelById[id].name}</span>`);

    const caseCard = (c) => {
        const head = c.stats[0];
        return html`
        <a class="case-card-c3w" href="#/work/${c.slug}">
          ${mixbar(c.channels)}
          <span class="chip-row">${caseChips(c)}</span>
          ${head
              ? html`<span class="stat"><b class="num">${head.value}</b><span>${head.label}</span></span>`
              : html`<span class="stat is-empty"><span>Challenge and approach</span></span>`}
          <span class="title">${c.title}</span>
          <span class="meta"><span>${c.client} · ${c.industry}</span>${icon("arrow")}</span>
        </a>`;
    };

    // ---------- lead form (demo and contact share one form; nothing is sent) ----------
    const leadForm = (mode) => {
        const copy = RV.lead[mode];
        return html`
        <div class="lead-form-f6j" data-lead-form>
          <form novalidate>
            <div class="row">
              <label class="field"><span>First name <i>*</i></span><input type="text" name="firstName" autocomplete="given-name" required></label>
              <label class="field"><span>Last name <i>*</i></span><input type="text" name="lastName" autocomplete="family-name" required></label>
            </div>
            <label class="field"><span>Work email <i>*</i></span><input type="email" name="email" autocomplete="email" required></label>
            <div class="row">
              <label class="field"><span>Company name</span><input type="text" name="company" autocomplete="organization"></label>
              <label class="field"><span>Website URL</span><input type="text" name="website" inputmode="url" placeholder="yourbrand.com"></label>
            </div>
            <fieldset class="choice">
              <legend>Do you sell on Amazon? <i>*</i></legend>
              <label><input type="radio" name="amazon" value="yes" required><span>Yes, I sell on Amazon</span></label>
              <label><input type="radio" name="amazon" value="no"><span>No, I do not sell on Amazon</span></label>
              ${mode === "contact" && html`<label><input type="radio" name="amazon" value="question"><span>I have a campaign-specific question</span></label>`}
            </fieldset>
            <label class="field"><span>Additional comments</span><textarea name="comments" rows="3"></textarea></label>
            <label class="consent"><input type="checkbox" name="updates"><span>I agree to receive relevant updates from Revive Media.</span></label>
            <p class="error" role="alert" hidden></p>
            <div class="send">
              <button type="submit" class="btn is-primary">${copy.submit}</button>
              <span class="label">Mockup form · nothing is sent</span>
            </div>
          </form>
          <div class="sent" role="status" hidden>
            <span class="tick">${icon("check")}</span>
            <p class="h3">Thanks, <span data-sent-name></span>.</p>
            <p>We’ll reach out at <b data-sent-email></b> to set things up.</p>
            <button type="button" class="btn is-small" data-lead-reset>Send another</button>
          </div>
        </div>`;
    };

    const firstInvalid = (form) => [...form.elements].find((el) => el.willValidate && !el.checkValidity());

    const mountLeadForms = (root) => {
        const onSubmit = (e) => {
            const box = e.target.closest("[data-lead-form]");
            if (!box) return;
            e.preventDefault();
            const form = e.target;
            const error = form.querySelector(".error");
            const bad = firstInvalid(form);
            if (bad) {
                error.textContent = bad.type === "radio" ? "Please tell us whether you sell on Amazon." : "Please fill in your name and a valid work email.";
                error.hidden = false;
                bad.focus();
                return;
            }
            error.hidden = true;
            box.querySelector("[data-sent-name]").textContent = form.elements.firstName.value.trim();
            box.querySelector("[data-sent-email]").textContent = form.elements.email.value.trim();
            form.hidden = true;
            box.querySelector(".sent").hidden = false;
        };
        const onClick = (e) => {
            const reset = e.target.closest("[data-lead-reset]");
            if (!reset) return;
            const box = reset.closest("[data-lead-form]");
            const form = box.querySelector("form");
            form.reset();
            form.hidden = false;
            box.querySelector(".sent").hidden = true;
        };
        root.addEventListener("submit", onSubmit);
        root.addEventListener("click", onClick);
        return () => {
            root.removeEventListener("submit", onSubmit);
            root.removeEventListener("click", onClick);
        };
    };

    // ---------- tabs: items are {key?, name, body} where body is html`` ----------
    const tabs = ({id, label, items}) => html`
        <div class="tabs-v9r" data-tabs>
          <div class="list" role="tablist" aria-label="${label}">
            ${items.map(
                (it, i) => html`
                <button type="button" class="tab" role="tab" id="${id}-tab-${i}" aria-controls="${id}-panel-${i}"
                  aria-selected="${String(i === 0)}" tabindex="${i === 0 ? 0 : -1}">
                  ${it.key && html`<span class="label">${it.key}</span>`}
                  <b>${it.name}</b>
                </button>`,
            )}
          </div>
          ${items.map(
              (it, i) => html`
              <div class="panel" role="tabpanel" id="${id}-panel-${i}" aria-labelledby="${id}-tab-${i}" tabindex="0" ${i > 0 && "hidden"}>
                ${it.body}
              </div>`,
          )}
        </div>`;

    const selectTab = (tab) => {
        const box = tab.closest("[data-tabs]");
        box.querySelectorAll(":scope > .list > [role=tab]").forEach((t) => {
            const on = t === tab;
            t.setAttribute("aria-selected", String(on));
            t.tabIndex = on ? 0 : -1;
            document.getElementById(t.getAttribute("aria-controls")).hidden = !on;
        });
    };

    const mountTabs = (root) => {
        const onClick = (e) => {
            const tab = e.target.closest("[data-tabs] [role=tab]");
            if (tab) selectTab(tab);
        };
        const onKey = (e) => {
            const tab = e.target.closest("[data-tabs] [role=tab]");
            const step = {ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1}[e.key];
            if (!tab || !step) return;
            const all = [...tab.parentElement.querySelectorAll("[role=tab]")];
            const next = all[(all.indexOf(tab) + step + all.length) % all.length];
            e.preventDefault();
            selectTab(next);
            next.focus();
        };
        root.addEventListener("click", onClick);
        root.addEventListener("keydown", onKey);
        return () => {
            root.removeEventListener("click", onClick);
            root.removeEventListener("keydown", onKey);
        };
    };

    // Wires every shared interactive piece inside a page; returns one cleanup.
    const mountAll = (root) => {
        const cleanups = [mountLeadForms(root), mountTabs(root)];
        return () => cleanups.forEach((fn) => fn());
    };

    // A numbered index label such as "03 / 08".
    const count = (n, of) => `${pad2(n)} / ${pad2(of)}`;

    RV.parts = {cap, channelChip, mixbar, readout, caseChips, caseCard, leadForm, tabs, mountAll, count};
})();
