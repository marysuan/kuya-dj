(() => {
  const $ = s => document.querySelector(s);
  const $$ = s => [...document.querySelectorAll(s)];

  /* Hanging ornaments: red, cream, green */
  const ORN = [['#b3121f', -70, 46], ['#f3e6c6', 0, 86], ['#1f5a38', 70, 56]];
  $$('.hangs').forEach(h => {
    h.innerHTML = ORN.map(([c, x, l], i) =>
      `<div class="hang" style="--x:${x}px;--len:${l}px;color:${c};animation-delay:-${i * 1.3}s"><svg viewBox="0 0 60 74"><use href="#ball"/></svg></div>`
    ).join('');
  });

  /* Pine, holly & berry corners + gold snowflakes and stars on every page */
  $$('.page,#intro').forEach(p => {
    ['tl', 'tr', 'bl', 'br'].forEach(c =>
      p.insertAdjacentHTML('afterbegin', `<svg class="sw ${c}" viewBox="0 -45 260 150"><use href="#swag"/></svg>`));
    for (let i = 0; i < 8; i++) {
      p.insertAdjacentHTML('afterbegin',
        `<svg class="sp" viewBox="-10 -10 20 20" style="left:${8 + Math.random() * 84}%;top:${8 + Math.random() * 84}%;width:${10 + Math.random() * 10}px;animation-delay:-${Math.random() * 3}s"><use href="#${i % 2 ? 'st' : 'fl'}"/></svg>`);
    }
  });

  /* Photos: show the file name if an image is missing */
  $$('.ph img,.qr img').forEach(img => {
    const miss = () => { img.parentNode.classList.add('miss'); img.parentNode.dataset.n = img.getAttribute('src'); };
    img.addEventListener('error', miss);
    if (img.complete && !img.naturalWidth) miss();
  });

  /* Smooth scrolling */
  $$('a[href^="#"]').forEach(a => a.addEventListener('click', e => {
    e.preventDefault();
    $(a.getAttribute('href')).scrollIntoView({ behavior: 'smooth' });
  }));

  /* Scroll reveals + closing animation */
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return;
    e.target.classList.add('on');
    io.unobserve(e.target);
    if (e.target.id === 'thanks') burst();
  }), { threshold: .15 });
  const watch = () => $$('.rv,#thanks').forEach(el => io.observe(el));

  function burst() {
    const w = $('#tb');
    for (let i = 0; i < 16; i++) {
      const s = document.createElement('i');
      s.className = 'bs';
      s.textContent = i % 2 ? '✦' : '❄';
      const a = i / 16 * 6.283, d = 90 + Math.random() * 80;
      s.style.setProperty('--x', Math.cos(a) * d + 'px');
      s.style.setProperty('--y', Math.sin(a) * d + 'px');
      w.appendChild(s);
      setTimeout(() => s.remove(), 2600);
    }
  }

  /* Gentle golden snowfall */
  function snow() {
    if (matchMedia('(prefers-reduced-motion:reduce)').matches) return;
    const f = document.createDocumentFragment();
    for (let i = 0; i < 26; i++) {
      const s = document.createElement('i');
      s.className = 'sn';
      s.textContent = i % 3 ? '❄' : '•';
      s.style.cssText = `left:${Math.random() * 100}%;font-size:${8 + Math.random() * 12}px;animation-duration:${9 + Math.random() * 10}s;animation-delay:-${Math.random() * 15}s;--dx:${Math.random() * 80 - 40}px`;
      f.appendChild(s);
    }
    document.body.appendChild(f);
  }

  /* Untie the ribbon */
  const intro = $('#intro');
  let opened = false;
  $('#rb').addEventListener('click', () => {
    if (opened) return;
    opened = true;
    intro.classList.add('opening');
    setTimeout(() => {
      intro.classList.add('gone');
      document.body.classList.remove('locked');
      window.scrollTo(0, 0);
      watch();
      snow();
    }, 2400);
    setTimeout(() => intro.remove(), 3500);
  });

  /* Copy GCash number */
  const cb = $('#copy'), msg = $('#cmsg'), NUM = $('#num').textContent.trim();
  cb.addEventListener('click', async () => {
    let ok = false;
    try { await navigator.clipboard.writeText(NUM); ok = true; }
    catch (e) {
      const t = document.createElement('textarea');
      t.value = NUM; t.style.cssText = 'position:fixed;opacity:0';
      document.body.appendChild(t); t.select();
      try { ok = document.execCommand('copy'); } catch (_) {}
      t.remove();
    }
    msg.textContent = ok ? '✓ GCash number copied!' : 'Please copy the number manually: ' + NUM;
    msg.classList.add('show');
    clearTimeout(cb._t);
    cb._t = setTimeout(() => msg.classList.remove('show'), 3000);
  });
})();
