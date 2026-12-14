'use client';
// Labo CODRAFT : le prompt s'écrit bloc par bloc, puis se lit assemblé.
import {useEffect, useRef, useState} from 'react';
import type {CodraftKey, CodraftText, Domain} from '@/data/types';

export default function Codraft({t}: {t: CodraftText}) {
  const [domain, setDomain] = useState<Domain>('finance');
  const [whole, setWhole] = useState(false);
  const [shown, setShown] = useState(Infinity);
  const [copied, setCopied] = useState(false);
  const box = useRef<HTMLDivElement>(null);
  const total = t.order.reduce((n, {key}) => n + t.examples[domain][key].length, 0);
  const c = t.examples[domain];
  const low = (s: string) => s.charAt(0).toLowerCase() + s.slice(1);
  // Le prompt assemblé garde la trace de chaque bloc, pour les souligner à l'affichage
  const parts: [CodraftKey, string][] = [
    ['role', c.role],
    ['context', c.context],
    ['objective', t.lead.objective + low(c.objective)],
    ['destination', t.lead.destination + low(c.destination)],
    ['action', c.action],
    ['format', t.lead.format + low(c.format)],
    ['tone', t.lead.tone + low(c.tone)],
  ];
  const prompt = parts.map(([, text]) => text).join(' ');

  const play = () => setShown(matchMedia('(prefers-reduced-motion: reduce)').matches ? Infinity : 0);
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      play();
    }, {threshold: 0.3});
    io.observe(box.current!);
    return () => io.disconnect();
  }, []);
  useEffect(() => {
    if (shown >= total) return;
    const id = setTimeout(() => setShown((s) => s + 4), 14);
    return () => clearTimeout(id);
  }, [shown, total]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(prompt);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {}
  };

  let left = shown;
  return (
    <div className="lab" ref={box}>
      <div className="lab-bar">
        <div role="group" aria-label={t.group} className="lab-tabs">
          {t.domains.map(([k, label]) => (
            <button key={k} type="button" aria-pressed={domain === k} onClick={() => { setDomain(k); play(); }}>{label}</button>
          ))}
        </div>
        <div className="lab-actions">
          <button type="button" className="lab-whole" aria-pressed={whole} onClick={() => setWhole((w) => !w)}>
            {whole ? t.blocks : t.whole}
          </button>
          <button type="button" className="lab-copy" onClick={copy}>{copied ? t.copied : t.copy}</button>
        </div>
      </div>
      {whole ? (
        <p className="lab-prompt" aria-live="polite">
          {parts.map(([key, text]) => (
            <span key={key} className={`seg seg-${key}`}>
              <b>{t.order.find((o) => o.key === key)!.label}</b>
              <span>{text}</span>{' '}
            </span>
          ))}
        </p>
      ) : (
        <dl className="lab-lines">
          {t.order.map(({key, letter, label}) => {
            const text = t.examples[domain][key];
            const n = Math.max(0, Math.min(text.length, left));
            left -= text.length;
            return (
              <div key={key}>
                <dt><b aria-hidden="true">{letter}</b>{label}</dt>
                <dd>
                  {text.slice(0, n)}
                  <span className="lab-wait">{text.slice(n)}</span>
                </dd>
              </div>
            );
          })}
        </dl>
      )}
    </div>
  );
}
