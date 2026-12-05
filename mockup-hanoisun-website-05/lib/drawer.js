// One side sheet for the whole page, built on <dialog> so focus, Esc and the backdrop behave natively.
// open({label, html, onMount}) replaces its content; the sheet animates in and out with the .is-open class.
(() => {
  const HS5 = (window.HS5 = window.HS5 || {});
  const {esc, reduced} = HS5.util;
  const {icon} = HS5;

  let dialog;
  let body;
  let cleanup = () => {};

  function ensure() {
    if (dialog) return;
    dialog = document.createElement('dialog');
    dialog.className = 'sheet-d7w';
    dialog.innerHTML = `
      <div class="sheet-panel">
        <header class="sheet-bar">
          <span class="sheet-label"></span>
          <button type="button" class="sheet-close" aria-label="Đóng">${icon('close', 22)}</button>
        </header>
        <div class="sheet-body"></div>
      </div>`;
    document.body.append(dialog);
    body = dialog.querySelector('.sheet-body');
    dialog.querySelector('.sheet-close').addEventListener('click', close);
    dialog.addEventListener('cancel', (e) => {
      e.preventDefault();
      close();
    });
    // A click on the dialog itself (outside the panel) is a click on the backdrop.
    dialog.addEventListener('click', (e) => {
      if (e.target === dialog) close();
    });
  }

  function open({label, html, onMount}) {
    ensure();
    cleanup();
    dialog.querySelector('.sheet-label').innerHTML = esc(label);
    body.innerHTML = html;
    body.scrollTop = 0;
    if (!dialog.open) {
      dialog.showModal();
      document.documentElement.classList.add('has-sheet');
      requestAnimationFrame(() => dialog.classList.add('is-open'));
    }
    cleanup = onMount?.(body) || (() => {});
    body.focus?.();
  }

  function close() {
    if (!dialog?.open) return;
    dialog.classList.remove('is-open');
    const finish = () => {
      cleanup();
      cleanup = () => {};
      dialog.close();
      document.documentElement.classList.remove('has-sheet');
    };
    if (reduced.matches) finish();
    else setTimeout(finish, 420);
  }

  HS5.drawer = {open, close};
})();
