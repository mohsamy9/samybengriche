'use client';
// Réalisations en grille de cartes compactes ; le détail complet s'ouvre dans une fenêtre.
// Les fenêtres sont rendues d'avance pour que leur texte reste dans la page (référencement).
import {useRef} from 'react';
import Image from 'next/image';
import Tilt from '@/components/Tilt';
import Voice from '@/components/Voice';
import {REALISATIONS, type Realisation} from '@/data/content';

function Card({r}: {r: Realisation}) {
  const dlg = useRef<HTMLDialogElement>(null);
  return (
    <li className="work">
      {r.image && r.url && (
        <Tilt>
          <a className="work-media" href={r.url} target="_blank" rel="noreferrer" aria-label={`Ouvrir ${r.title}`}>
            <Image src={r.image} alt={r.alt ?? ''} width={1280} height={800} sizes="(max-width: 960px) 100vw, 50vw" />
          </a>
        </Tilt>
      )}
      {r.image && !r.url && (
        <div className="work-media">
          <Image src={r.image} alt={r.alt ?? ''} width={1280} height={800} sizes="(max-width: 960px) 100vw, 50vw" />
        </div>
      )}
      {r.audio && (
        <div className="work-media voice-card">
          <p className="voice-name">Henri Guillemin</p>
          <Voice src={r.audio} bars={48} />
          <p className="voice-caption">Extrait généré : les premières pages de <cite>Voyage au bout de la nuit</cite></p>
        </div>
      )}
      <div className="work-body">
        <p className="case-kicker">{r.kicker}</p>
        <h3>{r.title}</h3>
        <p className="work-sum">{r.summary}</p>
        <div className="work-actions">
          {r.url && <a className="pill pill-gold" href={r.url} target="_blank" rel="noreferrer">{r.cta}</a>}
          <button type="button" className="pill pill-ghost" aria-haspopup="dialog" aria-label={`Détails de ${r.title}`} onClick={() => dlg.current?.showModal()}>
            Détails
          </button>
        </div>
      </div>
      <dialog
        ref={dlg}
        className="sheet sheet-work"
        aria-labelledby={`detail-${r.id}`}
        onClick={(e) => e.target === dlg.current && dlg.current.close()}
      >
        <div className="sheet-body">
          <p className="case-kicker">{r.kicker}</p>
          <h3 id={`detail-${r.id}`}>{r.title}</h3>
          <p className="case-lede">{r.text}</p>
          {r.pipeline && (
            <ol className="case-steps" aria-label="Chaîne de traitement">
              {r.pipeline.map(([a, b], i) => (
                <li key={a}><span>{String(i + 1).padStart(2, '0')}</span><strong>{a}</strong><small>{b}</small></li>
              ))}
            </ol>
          )}
          <ul className="case-points">
            {r.points.map(([k, v]) => <li key={k}><strong>{k} :</strong> {v}</li>)}
          </ul>
          <ul className="case-tags">{r.tags.map((t) => <li key={t}>{t}</li>)}</ul>
          {(r.url || r.code) && (
            <div className="work-actions">
              {r.url && <a className="pill pill-gold" href={r.url} target="_blank" rel="noreferrer">{r.cta}</a>}
              {r.code && <a className="pill pill-ghost" href={r.code} target="_blank" rel="noreferrer">Code sur GitHub</a>}
            </div>
          )}
        </div>
        <button type="button" className="sheet-close" onClick={() => dlg.current?.close()} aria-label="Fermer">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" /></svg>
        </button>
      </dialog>
    </li>
  );
}

export default function Realisations() {
  return (
    <ul className="works" data-reveal>
      {REALISATIONS.map((r) => <Card key={r.id} r={r} />)}
    </ul>
  );
}
