if (document.documentElement.classList.contains('anim')) {
  const done = new WeakSet<HTMLElement>();
  const count = (el: HTMLElement) => {
    if (done.has(el)) return; done.add(el);
    const to = parseFloat(el.textContent!), t0 = performance.now();
    const step = (t: number) => { const p = Math.min(1, Math.max(0, (t - t0) / 1100)); el.textContent = (to * (1 - (1 - p) ** 3)).toFixed(1); if (p < 1) requestAnimationFrame(step); };
    requestAnimationFrame(step);
  };
  const io = new IntersectionObserver((es) => es.forEach((e) => {
    if (!e.isIntersecting) return;
    io.unobserve(e.target); e.target.classList.add('in');
    e.target.querySelectorAll<HTMLElement>('[data-count]').forEach(count);
  }), { rootMargin: '0px 0px -12% 0px', threshold: 0.05 });
  document.querySelectorAll('[data-a]').forEach((el) => io.observe(el));
  // Anything already scrolled past is shown at once, so a jump down the page never leaves gaps.
  addEventListener('scroll', () => document.querySelectorAll('[data-a]:not(.in)').forEach((el) => { if (el.getBoundingClientRect().bottom < 0) { el.classList.add('in'); io.unobserve(el); } }), { passive: true });

}
