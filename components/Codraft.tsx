'use client';
// Exemple de prompt construit avec CODRAFT, au choix pour trois métiers.
import {useState} from 'react';
import {codraft, CODRAFT_ORDER} from '@/data/content';

const DOMAINS = [['finance', 'Finance'], ['rh', 'RH'], ['it', 'IT']] as const;
type D = (typeof DOMAINS)[number][0];

export default function Codraft() {
  const [domain, setDomain] = useState<D>('finance');
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(CODRAFT_ORDER.map(({key}) => codraft[domain][key]).join('\n'));
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {}
  };
  return (
    <div className="lab">
      <div className="lab-bar">
        <div role="group" aria-label="Exemple par métier" className="lab-tabs">
          {DOMAINS.map(([k, label]) => (
            <button key={k} type="button" aria-pressed={domain === k} onClick={() => setDomain(k)}>{label}</button>
          ))}
        </div>
        <button type="button" className="link-btn" onClick={copy}>{copied ? 'Copié' : 'Copier le prompt'}</button>
      </div>
      <dl>
        {CODRAFT_ORDER.map(({key, label}) => (
          <div key={key}>
            <dt>{label}</dt>
            <dd>{codraft[domain][key]}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
