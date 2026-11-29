export function initRouteMap(root: Element | null): void {
  if (!root) return;

  const path = root.querySelector<SVGPathElement>('[data-route-path]');
  const pins = Array.from(root.querySelectorAll<HTMLElement>('[data-waypoint]'));
  const labels = Array.from(root.querySelectorAll<HTMLElement>('[data-step]'));
  if (!path) return;

  const length = path.getTotalLength();
  path.style.strokeDasharray = String(length);

  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');

  const activate = (p: number) => {
    const thresholds = [0.1, 0.52, 0.92];
    pins.forEach((pin, i) => {
      pin.classList.toggle('is-on', p >= thresholds[i]);
    });
    labels.forEach((lbl, i) => {
      lbl.classList.toggle('is-on', p >= thresholds[i]);
    });
  };

  const setStatic = () => {
    path.style.strokeDashoffset = '0';
    activate(1);
  };

  if (reduce.matches) {
    setStatic();
    return;
  }

  path.style.strokeDashoffset = String(length);

  let visible = false;
  let ticking = false;

  const compute = () => {
    const rect = (root as HTMLElement).getBoundingClientRect();
    const vh = window.innerHeight;
    const total = rect.height + vh * 0.6;
    const scrolled = vh - rect.top;
    const p = Math.max(0, Math.min(1, scrolled / total));
    path.style.strokeDashoffset = String((1 - p) * length);
    activate(p);
  };

  const io = new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        visible = e.isIntersecting;
        if (visible) compute();
      }
    },
    { threshold: 0 },
  );
  io.observe(root);

  const onScroll = () => {
    if (!visible || ticking) return;
    ticking = true;
    requestAnimationFrame(() => {
      compute();
      ticking = false;
    });
  };

  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll);

  reduce.addEventListener('change', (e) => {
    if (e.matches) {
      window.removeEventListener('scroll', onScroll);
      io.disconnect();
      setStatic();
    }
  });

  compute();
}
