'use client';
// Incline légèrement son contenu vers le pointeur.
import {useRef} from 'react';

export default function Tilt({children, className}: {children: React.ReactNode; className?: string}) {
  const ref = useRef<HTMLDivElement>(null);
  const move = (e: React.PointerEvent) => {
    if (e.pointerType !== 'mouse' || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const b = ref.current!.getBoundingClientRect();
    const x = (e.clientX - b.left) / b.width - 0.5;
    const y = (e.clientY - b.top) / b.height - 0.5;
    ref.current!.style.setProperty('--rx', `${-y * 8}deg`);
    ref.current!.style.setProperty('--ry', `${x * 10}deg`);
    ref.current!.style.setProperty('--gx', `${(x + 0.5) * 100}%`);
    ref.current!.style.setProperty('--gy', `${(y + 0.5) * 100}%`);
  };
  const reset = () => {
    ref.current!.style.setProperty('--rx', '0deg');
    ref.current!.style.setProperty('--ry', '0deg');
  };
  return (
    <div ref={ref} className={`tilt ${className ?? ''}`} onPointerMove={move} onPointerLeave={reset}>
      {children}
    </div>
  );
}
