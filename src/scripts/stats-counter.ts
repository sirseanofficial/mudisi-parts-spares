export function initStatsCounter(root: Element | null): void {
  if (!root) return;

  const nodes = Array.from(root.querySelectorAll<HTMLElement>('[data-count-to]'));
  if (!nodes.length) return;

  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (reduce) {
    for (const el of nodes) {
      const target = Number(el.dataset.countTo ?? '0');
      el.textContent = String(target);
    }
    return;
  }

  const easeOutExpo = (t: number) => (t === 1 ? 1 : 1 - Math.pow(2, -10 * t));

  for (const el of nodes) el.textContent = '0';

  const run = (el: HTMLElement) => {
    const target = Number(el.dataset.countTo ?? '0');
    const duration = 1200;
    const start = performance.now();

    const tick = (now: number) => {
      const elapsed = Math.min(1, (now - start) / duration);
      const eased = easeOutExpo(elapsed);
      el.textContent = String(Math.round(target * eased));
      if (elapsed < 1) requestAnimationFrame(tick);
    };

    requestAnimationFrame(tick);
  };

  const io = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          for (const el of nodes) run(el);
          io.disconnect();
          break;
        }
      }
    },
    { threshold: 0.4 },
  );

  io.observe(root);
}
