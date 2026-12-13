/* site.js: shared touches for every page.
   Add to each page's <head>, before lightbox.js:   <script src="site.js"></script>
   - Light / dark switch in the nav (remembers the choice; follows the device until clicked)
   - Menu button on phones instead of a sideways-scrolling row of links
   - Sections fade up as you scroll to them, and numbers marked data-count count up
   - Buttons with data-copy="text" copy that text
   Anyone whose device asks for reduced motion gets no fades or counting. */
(() => {
  const root = document.documentElement;
  const KEY = 'theme';
  let saved = null;
  try { saved = localStorage.getItem(KEY); } catch (e) {}
  if (saved === 'light' || saved === 'dark') root.dataset.theme = saved;   // set before the page paints
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!reduce && 'IntersectionObserver' in window) root.classList.add('js-reveal');

  const isDark = () => root.dataset.theme ? root.dataset.theme === 'dark' : matchMedia('(prefers-color-scheme: dark)').matches;
  const SUN = '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><circle cx="12" cy="12" r="4.5" fill="none" stroke="currentColor" stroke-width="2"/><path d="M12 1.5v3M12 19.5v3M1.5 12h3M19.5 12h3M4.6 4.6l2.1 2.1M17.3 17.3l2.1 2.1M4.6 19.4l2.1-2.1M17.3 6.7l2.1-2.1" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>';
  const MOON = '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M20.5 14.5A8.5 8.5 0 0 1 9.5 3.5a8.5 8.5 0 1 0 11 11z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/></svg>';

  document.addEventListener('DOMContentLoaded', () => {
    /* nav: theme switch + phone menu */
    const nav = document.querySelector('.nav .wrap');
    const links = nav && nav.querySelector('.links');
    if (nav && links) {
      links.id = links.id || 'site-links';
      const tools = document.createElement('div');
      tools.className = 'nav-tools';
      tools.innerHTML = `<button class="icon-btn theme-btn" type="button"></button>
        <button class="icon-btn menu-btn" type="button" aria-expanded="false" aria-controls="${links.id}">
          <span class="bars" aria-hidden="true"><i></i><i></i><i></i></span><span class="sr">Menu</span></button>`;
      nav.appendChild(tools);
      nav.parentElement.classList.add('has-menu');

      const themeBtn = tools.querySelector('.theme-btn');
      const paint = () => {
        const dark = isDark();
        themeBtn.innerHTML = dark ? SUN : MOON;
        themeBtn.setAttribute('aria-label', dark ? 'Switch to light mode' : 'Switch to dark mode');
      };
      paint();
      matchMedia('(prefers-color-scheme: dark)').addEventListener('change', paint);
      themeBtn.addEventListener('click', () => {
        const next = isDark() ? 'light' : 'dark';
        root.dataset.theme = next;
        try { localStorage.setItem(KEY, next); } catch (e) {}
        paint();
      });

      const menuBtn = tools.querySelector('.menu-btn');
      const header = nav.parentElement;
      const setOpen = open => {
        header.classList.toggle('open', open);
        menuBtn.setAttribute('aria-expanded', String(open));
      };
      menuBtn.addEventListener('click', () => setOpen(!header.classList.contains('open')));
      document.addEventListener('keydown', e => {
        if (e.key === 'Escape' && header.classList.contains('open')) { setOpen(false); menuBtn.focus(); }
      });
    }

    /* fade sections up as they scroll into view */
    if (root.classList.contains('js-reveal')) {
      const els = document.querySelectorAll('main .row, main .dir li, main .stats li, main .letter, main .cert, main .edu, main .facts, main .tags li, main .contact-cards li, main .group > h2');
      const io = new IntersectionObserver(entries => {
        entries.forEach(en => {
          if (!en.isIntersecting) return;
          en.target.classList.add('in');
          io.unobserve(en.target);
        });
      }, { rootMargin: '0px 0px -8% 0px' });
      els.forEach((el, n) => {
        el.classList.add('reveal');
        // stagger siblings in a grid or list a little
        const sibs = el.parentElement ? [...el.parentElement.children].filter(c => c.matches(el.tagName)) : [];
        el.style.setProperty('--d', Math.min(sibs.indexOf(el), 6) * 60 + 'ms');
        io.observe(el);
      });
    }

    /* count numbers up the first time they appear */
    const counters = document.querySelectorAll('[data-count]');
    if (counters.length && !reduce && 'IntersectionObserver' in window) {
      const run = el => {
        const end = +el.dataset.count, t0 = performance.now(), dur = 1100;
        const tick = t => {
          const p = Math.min(1, (t - t0) / dur);
          el.textContent = Math.round(end * (1 - Math.pow(1 - p, 3)));
          if (p < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
      };
      const io2 = new IntersectionObserver(es => es.forEach(e => {
        if (e.isIntersecting) { run(e.target); io2.unobserve(e.target); }
      }), { threshold: .6 });
      counters.forEach(el => io2.observe(el));
    }

    /* copy buttons */
    document.querySelectorAll('[data-copy]').forEach(btn => {
      btn.addEventListener('click', async () => {
        try {
          await navigator.clipboard.writeText(btn.dataset.copy);
          btn.textContent = 'Copied';
        } catch (e) { btn.textContent = 'Press Ctrl+C'; }
        setTimeout(() => { btn.textContent = 'Copy'; }, 1800);
      });
    });
  });
})();
