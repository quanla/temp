// Contact: a sunset over a moving panel floor, the company's details, and a short consult form.
// The form validates on the page and shows a confirmation; this mockup sends nothing anywhere.
(() => {
  const HS5 = (window.HS5 = window.HS5 || {});
  const {library, esc} = HS5.util;
  const {icon, motion} = HS5;
  const {site} = library;

  const NEEDS = ['Điện mặt trời gia đình', 'Điện mặt trời doanh nghiệp', 'Pin lưu trữ', 'Hệ thống điện', 'Điều hòa, thông gió', 'PCCC'];
  const mapUrl = `https://www.google.com/maps/search/?api=1&query=${site.map.lat},${site.map.lng}`;

  function render() {
    return `<section class="contact-n8u" id="lien-he" aria-labelledby="contact-title">
      <div class="horizon" aria-hidden="true"><i class="sun"></i><i class="floor"></i></div>
      <div class="wrap grid">
        <div class="info">
          <p class="eyebrow on-dark">Liên hệ</p>
          <h2 id="contact-title" class="display" data-split>Sẵn sàng đón nắng?</h2>
          <p class="lede">Kể cho chúng tôi về mái nhà, nhà xưởng hay công trình của bạn. Kỹ sư CTH-E sẽ khảo sát và đề xuất giải pháp kèm dự toán chi phí.</p>
          <a class="phone" href="tel:${site.phone.tel}" data-magnetic>${icon('phone', 26)}<span><small>Gọi trực tiếp</small>${esc(site.phone.display)}</span></a>
          <ul class="lines">
            <li>${icon('mail', 18)}<a href="mailto:${site.email}">${esc(site.email)}</a></li>
            <li>${icon('pin', 18)}<a href="${mapUrl}" target="_blank" rel="noopener">${esc(site.address)}</a></li>
            <li>${icon('facebook', 18)}<a href="${site.facebook}" target="_blank" rel="noopener">facebook.com/cthhanoi</a></li>
          </ul>
        </div>
        <form class="form" novalidate>
          <div class="sent" hidden>
            <span class="tick">${icon('check', 40)}</span>
            <h3>Đã ghi nhận yêu cầu</h3>
            <p>CTH-E sẽ liên hệ lại qua số điện thoại bạn để lại.</p>
            <p class="note">Bản mockup: biểu mẫu chưa gửi dữ liệu đi đâu.</p>
            <button type="button" class="text-link" data-reset>Gửi yêu cầu khác ${icon('arrow', 16)}</button>
          </div>
          <div class="fields">
            <h3>Nhận tư vấn</h3>
            <label class="field"><span>Họ và tên</span><input name="name" autocomplete="name" required></label>
            <label class="field"><span>Số điện thoại</span><input name="phone" type="tel" inputmode="tel" autocomplete="tel" required></label>
            <fieldset>
              <legend>Bạn quan tâm đến</legend>
              <div class="needs">${NEEDS.map((n) => `<button type="button" aria-pressed="false" data-need>${esc(n)}</button>`).join('')}</div>
            </fieldset>
            <label class="field"><span>Lời nhắn <small>(không bắt buộc)</small></span><textarea name="message" rows="3"></textarea></label>
            <p class="error" role="alert" hidden></p>
            <button type="submit" class="btn btn-sun">Gửi yêu cầu ${icon('arrow', 18)}</button>
          </div>
        </form>
      </div>
    </section>`;
  }

  function mount(root) {
    const section = root.querySelector('.contact-n8u');
    const form = section.querySelector('form');
    const fields = form.querySelector('.fields');
    const sent = form.querySelector('.sent');
    const error = form.querySelector('.error');
    const cleanups = [...section.querySelectorAll('[data-magnetic]')].map((el) => motion.magnetic(el, 0.18));

    const reset = () => {
      form.reset();
      form.querySelectorAll('[data-need]').forEach((b) => b.setAttribute('aria-pressed', 'false'));
      form.querySelectorAll('[aria-invalid]').forEach((el) => el.removeAttribute('aria-invalid'));
      error.hidden = true;
      sent.hidden = true;
      fields.hidden = false;
      form.classList.remove('is-sent');
    };
    const onClick = (e) => {
      const need = e.target.closest('[data-need]');
      if (need) need.setAttribute('aria-pressed', String(need.getAttribute('aria-pressed') !== 'true'));
      if (e.target.closest('[data-reset]')) reset();
    };
    const onSubmit = (e) => {
      e.preventDefault();
      const name = form.elements.name.value.trim();
      const phone = form.elements.phone.value.replace(/[\s.()-]/g, '');
      const phoneOk = /^(\+?84|0)\d{9,10}$/.test(phone);
      const problems = [!name && 'họ và tên', !phoneOk && 'số điện thoại hợp lệ (ví dụ 0333 396 190)'].filter(Boolean);
      form.elements.name.toggleAttribute('aria-invalid', !name);
      form.elements.phone.toggleAttribute('aria-invalid', !phoneOk);
      if (problems.length) {
        error.textContent = `Vui lòng nhập ${problems.join(' cùng ')}.`;
        error.hidden = false;
        return;
      }
      error.hidden = true;
      fields.hidden = true;
      sent.hidden = false;
      form.classList.add('is-sent');
    };
    form.addEventListener('click', onClick);
    form.addEventListener('submit', onSubmit);
    prefillHere = (text) => {
      reset();
      form.elements.message.value = text;
      section.scrollIntoView({behavior: 'smooth'});
      setTimeout(() => form.elements.name.focus({preventScroll: true}), 700);
    };
    return () => {
      prefillHere = null;
      form.removeEventListener('click', onClick);
      form.removeEventListener('submit', onSubmit);
      cleanups.forEach((fn) => fn());
    };
  }

  // Another part of the page (a product's "request a quote") can start the form with a message.
  let prefillHere = null;
  const prefill = (text) => prefillHere?.(text);

  HS5.contact = {render, mount, prefill};
})();
