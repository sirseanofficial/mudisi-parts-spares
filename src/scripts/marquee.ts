type Options = {
  speedPxPerSec?: number;
};

export function initMarquee(root: Element | null, opts: Options = {}): void {
  if (!root) return;

  const track = root.querySelector<HTMLElement>('[data-marquee-track]');
  if (!track) return;

  const speed = opts.speedPxPerSec ?? 60;
  const reduceQuery = window.matchMedia('(prefers-reduced-motion: reduce)');

  if (reduceQuery.matches) {
    (root as HTMLElement).classList.add('is-static');
    return;
  }

  const inner = track.firstElementChild as HTMLElement | null;
  if (!inner) return;

  const clone = inner.cloneNode(true) as HTMLElement;
  clone.setAttribute('aria-hidden', 'true');
  track.appendChild(clone);

  let offset = 0;
  let last = performance.now();
  let paused = false;
  let rafId = 0;

  const loopWidth = () => inner.getBoundingClientRect().width;

  const tick = (now: number) => {
    const dt = (now - last) / 1000;
    last = now;
    if (!paused) {
      offset += speed * dt;
      const w = loopWidth();
      if (w > 0 && offset >= w) offset -= w;
      track.style.transform = `translate3d(${-offset}px, 0, 0)`;
    }
    rafId = requestAnimationFrame(tick);
  };

  rafId = requestAnimationFrame(tick);

  root.addEventListener('mouseenter', () => { paused = true; });
  root.addEventListener('mouseleave', () => { paused = false; last = performance.now(); });
  root.addEventListener('focusin', () => { paused = true; });
  root.addEventListener('focusout', () => { paused = false; last = performance.now(); });

  reduceQuery.addEventListener('change', (e) => {
    if (e.matches) {
      cancelAnimationFrame(rafId);
      track.style.transform = '';
      (root as HTMLElement).classList.add('is-static');
    }
  });
}
