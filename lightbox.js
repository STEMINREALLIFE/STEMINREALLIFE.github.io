/* lightbox.js: click (or press Enter on) any photo on the page to see it full screen.
   Add to every page, right before </head>:   <script src="lightbox.js" defer></script>
   - Works on photos added later too (like the ones on the Projects page).
   - Photos inside a link are skipped, so the link still works.
   - To leave one photo out, add  data-no-zoom  to its <img> tag. */
(() => {
  const SEL = 'main img:not([data-no-zoom])';

  const style = document.createElement('style');
  style.textContent = `
    img[data-zoom]{cursor:zoom-in}
    .lb{position:fixed;inset:0;z-index:1000;display:grid;grid-template-columns:auto minmax(0,1fr) auto;
      align-items:center;gap:8px;padding:64px 12px 20px;background:#011425;color:#fff;
      font-family:"Archivo",system-ui,sans-serif;animation:lb-in .18s ease-out}
    .lb[hidden]{display:none}
    @keyframes lb-in{from{opacity:0}to{opacity:1}}
    @media(prefers-reduced-motion:reduce){.lb{animation:none}}
    .lb-fig{grid-column:2;margin:0;height:100%;min-height:0;display:grid;grid-template-rows:minmax(0,1fr) auto;
      justify-items:center;gap:12px}
    .lb-fig img{width:100%;height:100%;object-fit:contain}
    .lb-fig figcaption{font-size:.9375rem;color:#D5E0E4;text-align:center}
    .lb-count{margin-left:10px;color:#9DB6C0}
    .lb button{min-width:48px;min-height:48px;padding:0 16px;border:1.5px solid rgba(255,255,255,.45);
      border-radius:4px;background:rgba(1,20,37,.6);color:#fff;font:inherit;font-weight:600;cursor:pointer}
    .lb button:hover{background:#1F4959;border-color:#1F4959}
    .lb button:focus-visible{outline:3px solid #fff;outline-offset:2px}
    .lb-close{position:absolute;top:12px;right:12px}
    .lb-prev,.lb-next{font-size:1.75rem;line-height:1}
    .lb-prev{grid-column:1}.lb-next{grid-column:3}
    @media(max-width:600px){.lb{grid-template-columns:minmax(0,1fr);padding:64px 8px 76px}
      .lb-fig{grid-column:1}.lb-prev,.lb-next{position:absolute;bottom:16px}.lb-prev{left:16px}.lb-next{right:16px}}
  `;
  document.head.appendChild(style);

  const box = document.createElement('div');
  box.className = 'lb';
  box.hidden = true;
  box.setAttribute('role', 'dialog');
  box.setAttribute('aria-modal', 'true');
  box.setAttribute('aria-label', 'Full-screen photo');
  box.innerHTML = `
    <button class="lb-close" type="button">Close</button>
    <button class="lb-prev" type="button" aria-label="Previous photo">‹</button>
    <figure class="lb-fig"><img alt=""><figcaption><span class="lb-cap"></span><span class="lb-count"></span></figcaption></figure>
    <button class="lb-next" type="button" aria-label="Next photo">›</button>`;
  document.body.appendChild(box);

  const big = box.querySelector('.lb-fig img');
  const cap = box.querySelector('.lb-cap');
  const count = box.querySelector('.lb-count');
  const prevBtn = box.querySelector('.lb-prev');
  const nextBtn = box.querySelector('.lb-next');
  let list = [], i = 0, returnTo = null;

  // Mark every photo that can be opened, including ones added later.
  function prep() {
    document.querySelectorAll(SEL).forEach(img => {
      if (img.dataset.zoom || img.closest('a, button')) return;
      img.dataset.zoom = '1';
      img.tabIndex = 0;
      img.setAttribute('role', 'button');
      img.setAttribute('aria-label', (img.alt ? img.alt + '. ' : '') + 'View full screen');
    });
  }
  prep();
  new MutationObserver(prep).observe(document.querySelector('main') || document.body, { childList: true, subtree: true });

  function show() {
    const src = list[i];
    big.src = src.currentSrc || src.src;
    big.alt = src.alt;
    cap.textContent = src.alt;
    const many = list.length > 1;
    count.textContent = many ? `${i + 1} of ${list.length}` : '';
    prevBtn.hidden = nextBtn.hidden = !many;
  }
  function open(img) {
    // Only photos you can currently see (closed project categories are skipped).
    list = [...document.querySelectorAll('img[data-zoom]')].filter(el => el.getClientRects().length);
    i = Math.max(0, list.indexOf(img));
    returnTo = img;
    show();
    box.hidden = false;
    document.documentElement.style.overflow = 'hidden';
    box.querySelector('.lb-close').focus();
  }
  function close() {
    box.hidden = true;
    big.removeAttribute('src');
    document.documentElement.style.overflow = '';
    if (returnTo) returnTo.focus();
  }
  const step = d => { i = (i + d + list.length) % list.length; show(); };

  document.addEventListener('click', e => {
    const img = e.target.closest('img[data-zoom]');
    if (img && box.hidden) open(img);
  });
  box.querySelector('.lb-close').addEventListener('click', close);
  prevBtn.addEventListener('click', () => step(-1));
  nextBtn.addEventListener('click', () => step(1));
  box.addEventListener('click', e => { if (e.target === box || e.target.classList.contains('lb-fig')) close(); });

  document.addEventListener('keydown', e => {
    if (box.hidden) {
      const img = e.target.closest && e.target.closest('img[data-zoom]');
      if (img && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); open(img); }
      return;
    }
    if (e.key === 'Escape') close();
    else if (e.key === 'ArrowLeft' && list.length > 1) step(-1);
    else if (e.key === 'ArrowRight' && list.length > 1) step(1);
    else if (e.key === 'Tab') {            // keep keyboard focus inside the full-screen view
      const btns = [...box.querySelectorAll('button')].filter(b => !b.hidden);
      const at = btns.indexOf(document.activeElement);
      e.preventDefault();
      btns[(at + (e.shiftKey ? -1 : 1) + btns.length) % btns.length].focus();
    }
  });

  // Swipe left or right on phones to move between photos.
  let x0 = null;
  box.addEventListener('touchstart', e => { x0 = e.touches[0].clientX; }, { passive: true });
  box.addEventListener('touchend', e => {
    if (x0 === null || list.length < 2) return;
    const dx = e.changedTouches[0].clientX - x0;
    if (Math.abs(dx) > 50) step(dx < 0 ? 1 : -1);
    x0 = null;
  });
})();
