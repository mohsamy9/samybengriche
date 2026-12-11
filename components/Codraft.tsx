'use client';
// Le labo CODRAFT : on choisit un métier, le prompt s'écrit bloc par bloc.
import {useEffect, useRef, useState} from 'react';
import {codraft, CODRAFT_ORDER} from '@/data/content';

const DOMAINS = [
  ['finance', 'Finance'],
  ['rh', 'RH'],
  ['it', 'IT'],
] as const;
type D = (typeof DOMAINS)[number][0];

export default function Codraft() {
  const [domain, setDomain] = useState<D>('finance');
  const [shown, setShown] = useState(Infinity);
  const [copied, setCopied] = useState(false);
  const started = useRef(false);
  const box = useRef<HTMLDivElement>(null);
  const full = CODRAFT_ORDER.map(({key}) => codraft[domain][key]).join('\n');

  const play = () => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return setShown(Infinity);
    setShown(0);
  };
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting && !started.current) {
        started.current = true;
        play();
      }
    }, {threshold: 0.35});
    io.observe(box.current!);
    return () => io.disconnect();
  }, []);
  useEffect(() => {
    if (shown >= full.length) return;
    const id = setTimeout(() => setShown((s) => s + 3), 12);
    return () => clearTimeout(id);
  }, [shown, full.length]);

  let left = shown;
  const copy = async () => {
    await navigator.clipboard.writeText(full);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <div className="lab" ref={box}>
      <div className="lab-bar">
        <div role="radiogroup" aria-label="Exemple par métier" className="lab-tabs">
          {DOMAINS.map(([k, label]) => (
            <button
              key={k}
              role="radio"
              aria-checked={domain === k}
              className={domain === k ? 'is-on' : ''}
              onClick={() => {
                setDomain(k);
                play();
              }}
            >
              {label}
            </button>
          ))}
        </div>
        <button className="lab-copy" onClick={copy}>
          {copied ? 'Copié' : 'Copier le prompt'}
        </button>
      </div>
      <ol className="lab-lines">
        {CODRAFT_ORDER.map(({key, letter, label}) => {
          const text = codraft[domain][key];
          const part = left >= text.length ? text : text.slice(0, Math.max(0, left));
          const active = left >= 0 && left < text.length;
          left -= text.length + 1;
          return (
            <li key={key} className={part.length ? 'is-typed' : ''}>
              <span className="lab-letter" aria-hidden="true">{letter}</span>
              <span className="lab-label">{label}</span>
              <span className="lab-text">
                <span className="sr-only">{text}</span>
                <span aria-hidden="true">
                  {part}
                  {active && <i className="caret" />}
                </span>
              </span>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
