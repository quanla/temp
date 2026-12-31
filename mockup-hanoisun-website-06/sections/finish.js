// FINISH · Contact. A finish gantry with the visitor's race clock, the company's contact details, and the request form
// behind a finish tape. Sending the form stops the clock, breaks the tape, throws confetti and hangs a finisher medal
// with the visitor's time. This is a mockup: nothing is sent anywhere.
(() => {
  const HS6 = (window.HS6 = window.HS6 || {});
  const {library, esc, reduced} = HS6.util;
  const {icon, race} = HS6;
  const {site} = library;
  const KINDS = ['Nhà ở, biệt thự', 'Văn phòng, doanh nghiệp', 'Nhà xưởng, khu công nghiệp', 'Trang trại, nông nghiệp', 'Khác'];

  let refs = null; // set while mounted, so prefill() can reach the form

  const medal = () => `<svg class="medal" viewBox="0 0 200 272" aria-hidden="true">
      <defs>
        <radialGradient id="hs6-gold" cx="40%" cy="34%" r="72%">
          <stop offset="0" stop-color="#fff3cf"/>
          <stop offset=".45" stop-color="#ffc35e"/>
          <stop offset="1" stop-color="#d4720a"/>
        </radialGradient>
      </defs>
      <path d="M56 0h36l26 120-32 8z" fill="#1f9de2"/>
      <path d="M144 0h-36L82 120l32 8z" fill="#f8a022"/>
      <path d="M68 0h8l26 118h-6z" fill="#fff" opacity=".45"/>
      <circle cx="100" cy="186" r="78" fill="url(#hs6-gold)" stroke="#b25e08" stroke-width="5"/>
      <circle cx="100" cy="186" r="64" fill="none" stroke="#fff" stroke-opacity=".65" stroke-width="2" stroke-dasharray="2 6"/>
      <path d="M50 204 76 170l14 16 18-26 42 44z" fill="#0a2a43" opacity=".88"/>
      <circle cx="128" cy="160" r="9" fill="#fff" opacity=".85"/>
      <text x="100" y="152" class="m1">CTH-E</text>
      <text x="100" y="232" class="m2" data-medal-time>00:00</text>
      <text x="100" y="250" class="m3">FINISHER · 42,195 KM</text>
    </svg>`;

  function render() {
    const mapUrl = `https://www.google.com/maps?q=${site.map.lat},${site.map.lng}`;
    return `<section class="hs6-finish-z7r on-dark" id="ve-dich" data-cp="FINISH" data-cp-label="Về đích">
      <div class="gantry" aria-hidden="true">
        <div class="beam">
          <span class="checker"></span>
          <p class="word"><span class="side">Finish ·</span> Về đích <span class="side">· Finish</span></p>
          <span class="checker"></span>
        </div>
      </div>
      <div class="clock">
        <p class="lbl">${icon('clock', 14)} Thời gian của bạn trên trang</p>
        <p class="time" data-clock>00:00</p>
        <p class="pace">pace của bạn <b data-pace>0:00</b> /km · chạy sub-3 cần ${race.pace(3 * 3600 * 1000)} /km</p>
      </div>
      <div class="wrap grid">
        <div class="info">
          <p class="cp"><span class="cp-tag">${icon('flag', 14)} Finish</span><span>Liên hệ</span><span class="cp-km">km 42,195</span></p>
          <h2 class="h2" data-split>Còn một bước <em>là về đích.</em></h2>
          <p class="lede" data-reveal>Để lại số điện thoại, kỹ sư CTH sẽ gọi lại tư vấn và hẹn khảo sát miễn phí cho công trình của bạn.</p>
          <ul class="contacts" data-reveal>
            <li><a href="tel:${esc(site.phone.tel)}"><span class="ico">${icon('phone', 20)}</span><span><small>Hotline</small><b>${esc(site.phone.display)}</b></span></a></li>
            <li><a href="mailto:${esc(site.email)}"><span class="ico">${icon('mail', 20)}</span><span><small>Email</small><b>${esc(site.email)}</b></span></a></li>
            <li><a href="${esc(mapUrl)}" target="_blank" rel="noopener"><span class="ico">${icon('pin', 20)}</span><span><small>Văn phòng</small><b>${esc(site.address)}</b></span></a></li>
            <li><a href="${esc(site.facebook)}" target="_blank" rel="noopener"><span class="ico">${icon('facebook', 20)}</span><span><small>Facebook</small><b>facebook.com/cthhanoi</b></span></a></li>
          </ul>
        </div>
        <div class="formwrap" data-formwrap data-reveal="right">
          <div class="tape" aria-hidden="true">
            <span class="half l"><i>CTH-E · VỀ ĐÍCH · CTH-E · VỀ ĐÍCH ·</i></span>
            <span class="half r"><i>· VỀ ĐÍCH · CTH-E · VỀ ĐÍCH · CTH-E</i></span>
          </div>
          <form class="form" novalidate data-form aria-label="Yêu cầu tư vấn">
            <div class="row two">
              <label class="field"><span>Họ và tên *</span><input name="fullname" autocomplete="name" required aria-describedby="hs6-err-fullname"><em class="err" id="hs6-err-fullname"></em></label>
              <label class="field"><span>Số điện thoại *</span><input name="phone" type="tel" inputmode="tel" autocomplete="tel" required aria-describedby="hs6-err-phone"><em class="err" id="hs6-err-phone"></em></label>
            </div>
            <div class="row two">
              <label class="field"><span>Email</span><input name="email" type="email" autocomplete="email" aria-describedby="hs6-err-email"><em class="err" id="hs6-err-email"></em></label>
              <label class="field"><span>Loại công trình</span><select name="kind">${KINDS.map((k) => `<option>${esc(k)}</option>`).join('')}</select></label>
            </div>
            <fieldset class="needs">
              <legend>Bạn quan tâm</legend>
              <div>${site.fields
                .map((f) => `<label class="pick"><input type="checkbox" name="need" value="${esc(f.label)}"><span>${icon(f.icon, 16)} ${esc(f.short || f.label)}</span></label>`)
                .join('')}</div>
            </fieldset>
            <label class="field"><span>Lời nhắn</span><textarea name="message" rows="4" placeholder="Ví dụ: mái tôn 120 m², hóa đơn điện khoảng 3 triệu đồng mỗi tháng"></textarea></label>
            <div class="send">
              <button class="btn btn-sun" type="submit">${icon('flag', 18)} Về đích · Gửi yêu cầu</button>
              <p class="note">Bản mockup: biểu mẫu chưa gửi dữ liệu đi đâu.</p>
            </div>
          </form>
          <div class="done" data-done hidden tabindex="-1">
            ${medal()}
            <h3>Bạn đã về đích!</h3>
            <p data-done-msg></p>
            <button type="button" class="btn btn-line" data-again>Gửi yêu cầu khác</button>
          </div>
          <canvas class="confetti" data-confetti aria-hidden="true"></canvas>
        </div>
      </div>
    </section>`;
  }

  // Field checks for the request form. Returns {fieldName: message} for each problem.
  function validate({fullname, phone, email}) {
    const errors = {};
    if (!fullname.trim()) errors.fullname = 'Cho chúng tôi biết tên của bạn.';
    if (!/^(\+?84|0)\d{8,10}$/.test(phone.replace(/[\s.()-]/g, ''))) errors.phone = 'Số điện thoại chưa đúng, ví dụ 0333 396 190.';
    if (email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) errors.email = 'Email chưa đúng định dạng.';
    return errors;
  }

  function confetti(canvas, origin) {
    if (reduced.matches) return;
    const ctx = canvas.getContext('2d');
    const rect = canvas.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = rect.width * dpr;
    canvas.height = rect.height * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const colors = ['#f8a022', '#ffca72', '#1f9de2', '#ffffff', '#ff6b2c', '#8ccff4'];
    const bits = Array.from({length: 170}, () => ({
      x: origin.x, y: origin.y,
      vx: (Math.random() - 0.5) * 16, vy: -Math.random() * 15 - 4,
      w: 5 + Math.random() * 7, h: 3 + Math.random() * 5,
      rot: Math.random() * 6.28, vr: (Math.random() - 0.5) * 0.4,
      color: colors[Math.floor(Math.random() * colors.length)],
    }));
    const t0 = performance.now();
    const life = 2800;
    const step = (now) => {
      const t = now - t0;
      ctx.clearRect(0, 0, rect.width, rect.height);
      ctx.globalAlpha = Math.max(0, 1 - t / life);
      for (const b of bits) {
        b.vy += 0.34;
        b.vx *= 0.985;
        b.x += b.vx;
        b.y += b.vy;
        b.rot += b.vr;
        ctx.save();
        ctx.translate(b.x, b.y);
        ctx.rotate(b.rot);
        ctx.fillStyle = b.color;
        ctx.fillRect(-b.w / 2, -b.h / 2, b.w, b.h * Math.abs(Math.cos(b.rot * 2)) + 1);
        ctx.restore();
      }
      if (t < life) requestAnimationFrame(step);
      else ctx.clearRect(0, 0, rect.width, rect.height);
    };
    requestAnimationFrame(step);
  }

  function mount(main) {
    const section = main.querySelector('.hs6-finish-z7r');
    const wrap = section.querySelector('[data-formwrap]');
    const form = section.querySelector('[data-form]');
    const done = section.querySelector('[data-done]');
    const doneMsg = section.querySelector('[data-done-msg]');
    const medalTime = section.querySelector('[data-medal-time]');
    const canvas = section.querySelector('[data-confetti]');
    const clock = section.querySelector('[data-clock]');
    const pace = section.querySelector('[data-pace]');
    const field = (name) => form.elements.namedItem(name);
    refs = {section, form, field};

    const stopRace = race.subscribe((ms) => {
      clock.textContent = race.format(ms);
      pace.textContent = race.pace(ms);
    });

    const showErrors = (errors) => {
      for (const name of ['fullname', 'phone', 'email']) {
        const input = field(name);
        input.setAttribute('aria-invalid', String(Boolean(errors[name])));
        section.querySelector(`#hs6-err-${name}`).textContent = errors[name] || '';
      }
    };

    const onSubmit = (e) => {
      e.preventDefault();
      const values = {fullname: field('fullname').value, phone: field('phone').value, email: field('email').value};
      const errors = validate(values);
      showErrors(errors);
      const first = Object.keys(errors)[0];
      if (first) {
        field(first).focus();
        return;
      }
      const ms = race.stop();
      const time = race.format(ms);
      medalTime.textContent = time;
      doneMsg.textContent = `Cảm ơn ${values.fullname.trim()}! Kỹ sư CTH sẽ gọi lại số ${values.phone.trim()} trong giờ làm việc. Thời gian về đích của bạn: ${time}, pace ${race.pace(ms)}/km.`;
      wrap.classList.add('is-finished');
      form.hidden = true;
      done.hidden = false;
      done.focus({preventScroll: true});
      const w = canvas.getBoundingClientRect();
      const t = wrap.getBoundingClientRect();
      confetti(canvas, {x: t.left - w.left + t.width / 2, y: t.top - w.top + 10});
    };

    const onAgain = (e) => {
      if (!e.target.closest('[data-again]')) return;
      form.reset();
      showErrors({});
      form.hidden = false;
      done.hidden = true;
      wrap.classList.remove('is-finished');
      field('fullname').focus();
    };

    form.addEventListener('submit', onSubmit);
    done.addEventListener('click', onAgain);

    return () => {
      refs = null;
      stopRace();
      form.removeEventListener('submit', onSubmit);
      done.removeEventListener('click', onAgain);
    };
  }

  // Puts a message (for example the gear bag's contents) into the form and brings the form into view.
  function prefill(text) {
    if (!refs) return;
    const message = refs.field('message');
    message.value = text;
    message.classList.remove('is-filled');
    void message.offsetWidth;
    message.classList.add('is-filled');
    refs.section.scrollIntoView({behavior: reduced.matches ? 'auto' : 'smooth', block: 'start'});
    setTimeout(() => refs?.field('fullname').focus({preventScroll: true}), 700);
  }

  HS6.finish = {render, mount, prefill};
})();
