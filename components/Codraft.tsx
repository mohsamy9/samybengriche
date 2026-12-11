'use client';
// Labo CODRAFT : le prompt s'écrit bloc par bloc, puis se lit assemblé.
import {useEffect, useRef, useState} from 'react';
import {codraft, CODRAFT_ORDER} from '@/data/content';

const DOMAINS = [['finance', 'Finance'], ['rh', 'RH'], ['it', 'IT']] as const;
type D = (typeof DOMAINS)[number][0];

export default function Codraft() {
  const [domain, setDomain] = useState<D>('finance');
  const [whole, setWhole] = useState(false);
  const [shown, setShown] = useState(Infinity);
  const [copied, setCopied] = useState(false);
  const box = useRef<HTMLDivElement>(null);
  const total = CODRAFT_ORDER.reduce((n, {key}) => n + codraft[domain][key].length, 0);
  const c = codraft[domain];
  const low = (s: string) => s.charAt(0).toLowerCase() + s.slice(1);
  const prompt = `${c.role} ${c.context} Ton objectif : ${low(c.objective)} Destinataire : ${low(c.destination)} ${c.action} Format attendu : ${low(c.format)} Ton : ${low(c.tone)}`;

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
        <div role="group" aria-label="Exemple par métier" className="lab-tabs">
          {DOMAINS.map(([k, label]) => (
            <button key={k} type="button" aria-pressed={domain === k} onClick={() => { setDomain(k); play(); }}>{label}</button>
          ))}
        </div>
        <div className="lab-actions">
          <button type="button" className="lab-whole" aria-pressed={whole} onClick={() => setWhole((w) => !w)}>
            {whole ? 'Voir les sept blocs' : 'Voir le prompt assemblé'}
          </button>
          <button type="button" className="lab-copy" onClick={copy}>{copied ? 'Copié' : 'Copier'}</button>
        </div>
      </div>
      {whole ? (
        <p className="lab-prompt" aria-live="polite">{prompt}</p>
      ) : (
        <dl className="lab-lines">
          {CODRAFT_ORDER.map(({key, letter, label}) => {
            const text = codraft[domain][key];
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
