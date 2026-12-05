// Contact as a drawer over the page, so "Request demo" never costs the visitor their place.
// This is a mockup: submitting shows a confirmation and sends nothing.
(() => {
    const MP = (window.MP = window.MP || {});
    const {html, ext} = MP.util;
    const icon = MP.icon;

    const field = ({name, label, type = "text", autocomplete, required}) => html`
      <label class="field">
        <span>${label}${required ? "" : html`<small>optional</small>`}</span>
        <input type="${type}" name="${name}" autocomplete="${autocomplete}" ${required ? html`required` : ""}>
      </label>`;

    const render = () => {
        const C = MP.content.contact;
        return html`
          <dialog class="drawer-c8y" aria-labelledby="contact-title">
            <div class="panel">
              <header>
                <p class="label">Contact us</p>
                <button class="shut" type="button" data-close aria-label="Close">${icon("close")}</button>
                <h2 id="contact-title">Tell us what you need.</h2>
                <p class="lede">${C.lede}</p>
              </header>
              <form>
                <fieldset class="intent">
                  <legend>I’m looking for</legend>
                  ${C.intents.map(
                      (intent) => html`
                      <label>
                        <input type="radio" name="intent" value="${intent.id}">
                        <span>${intent.label}</span>
                      </label>`,
                  )}
                </fieldset>
                <div class="pair">
                  ${field({name: "first", label: "First name", autocomplete: "given-name", required: true})}
                  ${field({name: "last", label: "Last name", autocomplete: "family-name", required: true})}
                </div>
                <div class="pair">
                  ${field({name: "email", label: "Email", type: "email", autocomplete: "email", required: true})}
                  ${field({name: "firm", label: "Firm", autocomplete: "organization", required: true})}
                </div>
                ${field({name: "country", label: "Country", autocomplete: "country-name"})}
                <label class="field">
                  <span>Comments<small>optional</small></span>
                  <textarea name="comments" rows="4"></textarea>
                </label>
                <button class="btn is-gold" type="submit">Submit request${icon("arrow")}</button>
                <p class="fine">Mockup only: nothing you type here leaves this page.</p>
              </form>
              <div class="done" tabindex="-1" hidden>
                <p class="label">Mockup</p>
                <h3>Thanks, <span data-name></span>. That is where the form would send.</h3>
                <p>Nothing was submitted. On the live site this request goes to the MarketPsych team.</p>
                <a class="btn" ${ext(MP.site.contact)}>Open the live contact page${icon("out")}</a>
              </div>
              <section class="faq">
                <h3 class="label">Frequently asked</h3>
                ${C.faq.map((item) => html`<details><summary>${item.q}</summary><p>${item.a}</p></details>`)}
              </section>
            </div>
          </dialog>`;
    };

    const mount = (host) => {
        host.innerHTML = render();
        const dialog = host.firstElementChild;
        const form = dialog.querySelector("form");
        const done = dialog.querySelector(".done");

        form.addEventListener("submit", (e) => {
            e.preventDefault();
            done.querySelector("[data-name]").textContent = form.elements.first.value.trim();
            form.hidden = true;
            done.hidden = false;
            done.focus();
        });
        dialog.addEventListener("click", (e) => {
            if (e.target === dialog || e.target.closest("[data-close]")) dialog.close();
        });

        return {
            open: (intent = "demo") => {
                form.reset();
                form.elements.intent.value = intent;
                form.hidden = false;
                done.hidden = true;
                if (!dialog.open) dialog.showModal();
            },
            close: () => dialog.close(),
        };
    };

    MP.contact = {mount};
})();
