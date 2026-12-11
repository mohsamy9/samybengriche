import {useEffect, useRef} from 'react';

// The hero's ground, drawn in characters on an 8 by 16 cell. Left, the pilot:
// scattered, uneven glyphs. Right, daily use: the same glyphs resolved into
// steady rows. A pointer lens thickens the field near the hand. It runs at
// 30 fps, sleeps offscreen and holds one composed still under reduced motion.
const RAMP = ' .·:-=+*#%@';
const CW = 8;
const CH = 16;

function hash(x: number, y: number) {
  const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453;
  return s - Math.floor(s);
}
function noise(x: number, y: number) {
  const xi = Math.floor(x), yi = Math.floor(y), xf = x - xi, yf = y - yi;
  const u = xf * xf * (3 - 2 * xf), v = yf * yf * (3 - 2 * yf);
  const a = hash(xi, yi), b = hash(xi + 1, yi), c = hash(xi, yi + 1), d = hash(xi + 1, yi + 1);
  return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v;
}

export function AsciiField() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
    let w = 0, h = 0, cols = 0, rows = 0, raf = 0, last = 0, t = 0, visible = true;
    let colors: string[] = [];
    const lens = {x: -999, y: -999};

    const readColors = () => {
      const cs = getComputedStyle(canvas);
      colors = ['--color-glyph-1', '--color-glyph-2', '--color-glyph-3', '--color-glyph-4', '--color-accent-deep'].map(v =>
        cs.getPropertyValue(v).trim(),
      );
    };
    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = canvas.clientWidth;
      h = canvas.clientHeight;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      cols = Math.ceil(w / CW);
      rows = Math.ceil(h / CH);
      readColors();
      draw();
    };

    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      ctx.font = '500 12px "JetBrains Mono", ui-monospace, monospace';
      ctx.textBaseline = 'top';
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const fx = c / cols;
          // how far the work has come: raw on the left, resolved on the right
          const order = Math.min(1, Math.max(0, (fx - 0.58) / 0.3));
          const raw = noise(c * 0.11 + t * 0.35, r * 0.19 - t * 0.12);
          const lane = (r % 3 === 0 ? 0.9 : r % 3 === 1 ? 0.55 : 0.2) * (0.75 + 0.25 * noise(c * 0.04 - t * 0.6, r));
          let d = raw * (1 - order) + lane * order;
          // the left keeps clear where the headline sits: a faint dust, then the raw pilot, then the rows
          const ramp = Math.min(1, Math.max(0, (fx - 0.46) / 0.12));
          d *= 0.42 + 0.58 * ramp * ramp * (3 - 2 * ramp);
          const dx = (c * CW - lens.x) / 140, dy = (r * CH - lens.y) / 90;
          d += 0.35 * Math.exp(-(dx * dx + dy * dy)) * (0.4 + 0.6 * ramp);
          if (d < 0.32) continue;
          const k = Math.min(RAMP.length - 1, Math.floor((d - 0.32) * 1.6 * RAMP.length) + 1);
          const tone = d > 0.98 ? 4 : d > 0.8 ? 3 : d > 0.62 ? 2 : d > 0.46 ? 1 : 0;
          ctx.fillStyle = colors[tone];
          ctx.fillText(RAMP[k], c * CW, r * CH + 2);
        }
      }
    };

    const tick = (now: number) => {
      raf = 0;
      if (!visible || reduce.matches) return;
      if (now - last > 33) {
        t += (now - last) / 1000;
        last = now;
        draw();
      }
      raf = requestAnimationFrame(tick);
    };
    const start = () => {
      if (!raf && visible && !reduce.matches) {
        last = performance.now();
        raf = requestAnimationFrame(tick);
      }
    };

    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (visible) start();
    });
    io.observe(canvas);
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);
    const host = canvas.parentElement;
    const onMove = (e: PointerEvent) => {
      const b = canvas.getBoundingClientRect();
      lens.x = e.clientX - b.left;
      lens.y = e.clientY - b.top;
      if (reduce.matches) draw();
    };
    const onLeave = () => {
      lens.x = lens.y = -999;
      if (reduce.matches) draw();
    };
    host?.addEventListener('pointermove', onMove);
    host?.addEventListener('pointerleave', onLeave);
    const scheme = new MutationObserver(() => {
      readColors();
      draw();
    });
    scheme.observe(document.documentElement, {attributes: true, attributeFilter: ['data-theme']});
    reduce.addEventListener('change', start);
    resize();
    start();
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      ro.disconnect();
      scheme.disconnect();
      reduce.removeEventListener('change', start);
      host?.removeEventListener('pointermove', onMove);
      host?.removeEventListener('pointerleave', onLeave);
    };
  }, []);

  return <canvas ref={ref} className="field" aria-hidden="true" />;
}
