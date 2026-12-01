// Header strip: a fluid that breaks up into SPH-like particles as it flows right.
{
  const el = document.getElementById('fluid'), c = el.getContext('2d');
  const still = matchMedia('(prefers-reduced-motion: reduce)');
  let W = 0, H = 0, z = 1, gap = 15, span = 1, pts = [], raf = 0, seen = true, stops;

  // Colours come from --strip in the stylesheet, hot to cold.
  const colours = () => {
    stops = getComputedStyle(document.documentElement).getPropertyValue('--strip').split(',')
      .map(h => [1, 3, 5].map(i => parseInt(h.trim().slice(i, i + 2), 16)));
  };
  const tint = f => {
    const x = Math.min(0.9999, f) * (stops.length - 1), i = Math.floor(x);
    return `rgb(${stops[i].map((v, k) => Math.round(v + (stops[i + 1][k] - v) * (x - i)))})`;
  };

  const build = () => {
    colours();
    W = el.clientWidth; H = el.clientHeight;
    z = Math.max(0.6, Math.min(1, H / 130)); gap = 15 * z; // smaller particles in a thinner strip
    const k = Math.min(devicePixelRatio || 1, 2);
    el.width = Math.round(W * k); el.height = Math.round(H * k);
    c.setTransform(k, 0, 0, k, 0, 0);
    let s = 42;
    const rnd = () => (s = s * 16807 % 2147483647) / 2147483647;
    span = W + 3 * gap; pts = [];
    const n = Math.ceil(span / gap);
    for (let j = -1, y = -gap; y < H + gap; y += gap * 0.866, j++)
      for (let i = 0; i < n; i++)
        pts.push([i * span / n + (j & 1 ? gap / 2 : 0) + (rnd() - 0.5) * 6 * z, y + (rnd() - 0.5) * 6 * z, rnd(), rnd() * 6.28]);
  };

  const draw = t => {
    const x0 = W * 0.2, x1 = W * 0.94;
    c.clearRect(0, 0, W, H);
    c.fillStyle = tint(0);
    c.fillRect(0, 0, x0 * 0.72, H);
    for (const [px, py, u, phase] of pts) {
      const x = (px + t * 9 * z) % span - gap;
      const f = Math.max(0, Math.min(1, (x - x0 + 26 * Math.sin(py * 0.045 + t * 0.35)) / (x1 - x0)));
      const keep = 1.05 - 0.72 * f;               // fewer particles survive downstream
      if (u > keep) continue;
      const a = 7 * f * z, r = z * (11.5 * (1 - f) ** 1.35 + 1.3) * Math.min(1, (keep - u) / 0.05);
      c.fillStyle = tint(f);
      c.beginPath();
      c.arc(x + a * Math.sin(t * 0.6 + phase), py + a * Math.cos(t * 0.7 + phase), r, 0, 7);
      c.fill();
    }
  };

  const tick = ms => { draw(8 + ms / 1000); raf = requestAnimationFrame(tick); };
  const run = () => {
    cancelAnimationFrame(raf);
    if (still.matches || !seen) draw(8 + (still.matches ? 0 : performance.now() / 1000));
    else raf = requestAnimationFrame(tick);
  };
  new ResizeObserver(() => { build(); run(); }).observe(el);
  new IntersectionObserver(e => { seen = e[0].isIntersecting; run(); }).observe(el);
  still.addEventListener('change', run);
  el.classList.add('on');
}
