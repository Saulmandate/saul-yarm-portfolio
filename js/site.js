(() => {
  const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const io = 'IntersectionObserver' in window;
  const onView = (el, threshold, fn) => {
    if (!el) return;
    if (reduce || !io) { fn(); return; }
    const ob = new IntersectionObserver((es) => { if (es.some((e) => e.isIntersecting)) { ob.disconnect(); fn(); } }, { threshold });
    ob.observe(el);
  };
  // hero marker + "how I work" timeline
  document.querySelectorAll('[data-js="marker"]').forEach((el) => onView(el, 0.6, () => el.classList.add('go')));
  document.querySelectorAll('[data-js="timeline"]').forEach((el) => onView(el, 0.35, () => el.classList.add('go')));
  // stat count-up (numbers are already correct in the HTML for no-JS, SEO and ATS)
  const stats = document.querySelector('[data-js="stats"]');
  if (stats && !reduce) {
    const nums = [...stats.querySelectorAll('[data-count]')];
    nums.forEach((n) => { n.textContent = '0' + n.dataset.suffix; });
    onView(stats, 0.4, () => {
      const t0 = performance.now(), dur = 1400;
      const step = (t) => {
        const x = Math.min(1, (t - t0) / dur), p = 1 - Math.pow(1 - x, 3);
        nums.forEach((n) => { n.textContent = Math.round(+n.dataset.count * p) + n.dataset.suffix; });
        if (x < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    });
  }
  // experience timeline reveal
  const xp = document.querySelector('.xpwrap');
  if (xp) {
    const rm = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const xgo = () => xp.classList.add('go');
    if (!rm) xp.classList.add('js-anim');
    if (rm || !('IntersectionObserver' in window)) xgo();
    else { const io = new IntersectionObserver((es) => { if (es.some((e) => e.isIntersecting)) { xgo(); io.disconnect(); } }, { threshold: 0.3 }); io.observe(xp); setTimeout(xgo, 9000); }
  }
  // back to top button
  const top = document.querySelector('.totop');
  if (top) { const t = () => top.classList.toggle('on', window.scrollY > 800); window.addEventListener('scroll', t, { passive: true }); t(); }
  // close the mobile menu after choosing a link
  document.querySelectorAll('.mnav-panel a').forEach((a) => a.addEventListener('click', () => { const d = a.closest('details'); if (d) d.open = false; }));
  document.addEventListener('click', (e) => { document.querySelectorAll('details.mnav[open]').forEach((d) => { if (!d.contains(e.target)) d.open = false; }); });
})();
