// Signature background: fine lines rolling like a breaking wave.
const still = matchMedia('(prefers-reduced-motion:reduce)').matches || innerWidth < 900; // phones get a still picture, for speed and battery
document.querySelectorAll<HTMLCanvasElement>('canvas[data-waves]').forEach((c) => {
  const g = c.getContext('2d')!; let W = 0, H = 0, on = false, raf = 0, last = 0, t = 1.2;
  const draw = () => {
    g.clearRect(0, 0, W, H);
    const N = W < 700 ? 26 : 44, step = W < 700 ? 14 : 18, L = Math.max(760, W * 0.78), k = (Math.PI * 2) / L;
    for (let i = 0; i < N; i++) {
      const p = i / (N - 1), base = H * (0.2 + 0.72 * p), ph = t * 0.32 + p * 2.1, amp = (30 + 74 * Math.sin(Math.PI * p)) * (W < 700 ? 0.6 : 1);
      g.beginPath();
      for (let u = -240; u <= W + 240; u += step) {
        const q = k * u - ph, env = 0.55 + 0.45 * Math.sin(u / (W * 0.62) + p * 1.7 + 0.4);
        const x = u + amp * 1.5 * env * Math.sin(q), y = base - amp * env * Math.cos(q) - amp * 0.28 * env * Math.cos(2 * q + p);
        u === -240 ? g.moveTo(x, y) : g.lineTo(x, y);
      }
      g.strokeStyle = `rgba(72,101,95,${(0.07 + 0.3 * Math.sin(Math.PI * p)).toFixed(3)})`; g.lineWidth = 1; g.stroke();
    }
  };
  const loop = (n: number) => { raf = requestAnimationFrame(loop); if (n - last < 33) return; t += Math.min(0.05, (n - last) / 1000); last = n; draw(); };
  const size = () => { const d = Math.min(1.5, devicePixelRatio || 1); W = c.clientWidth; H = c.clientHeight; c.width = W * d; c.height = H * d; g.setTransform(d, 0, 0, d, 0, 0); draw(); };
  const ro = new ResizeObserver(size); ro.observe(c);
  if (!still) { const io = new IntersectionObserver((es) => { on = es[es.length - 1].isIntersecting; cancelAnimationFrame(raf); if (on) raf = requestAnimationFrame(loop); }); io.observe(c); }
});
