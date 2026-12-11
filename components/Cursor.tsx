'use client';
// Un disque qui suit le pointeur en mode différence et grossit sur les liens.
// Absent sur écran tactile et quand l'animation est réduite.
import {useEffect, useRef} from 'react';

export default function Cursor() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!matchMedia('(hover: hover) and (pointer: fine)').matches) return;
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const el = ref.current!;
    document.documentElement.classList.add('has-cursor');
    let x = innerWidth / 2, y = innerHeight / 2, tx = x, ty = y, raf = 0;
    const move = (e: PointerEvent) => {
      tx = e.clientX;
      ty = e.clientY;
      const t = e.target as HTMLElement;
      const hot = t.closest('a, button, [role="button"], input, textarea, label, summary');
      el.classList.toggle('is-hot', !!hot);
      el.dataset.label = (t.closest('[data-cursor]') as HTMLElement | null)?.dataset.cursor ?? '';
    };
    const tick = () => {
      x += (tx - x) * 0.2;
      y += (ty - y) * 0.2;
      el.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      raf = requestAnimationFrame(tick);
    };
    const leave = () => el.classList.add('is-out');
    const enter = () => el.classList.remove('is-out');
    addEventListener('pointermove', move, {passive: true});
    document.addEventListener('pointerleave', leave);
    document.addEventListener('pointerenter', enter);
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      removeEventListener('pointermove', move);
      document.removeEventListener('pointerleave', leave);
      document.removeEventListener('pointerenter', enter);
      document.documentElement.classList.remove('has-cursor');
    };
  }, []);
  return <div ref={ref} className="cursor" aria-hidden="true" />;
}
