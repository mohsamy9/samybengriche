'use client';
// Mosaïque : cinq projets d'abord, les autres se déroulent avec un bouton.
import {useRef, useState} from 'react';
import Image from 'next/image';
import {projects, FEATURED_IDS, type Project} from '@/data/content';

const sorted = [
  ...FEATURED_IDS.map((id) => projects.find((p) => p.id === id)!),
  ...projects.filter((p) => !FEATURED_IDS.includes(p.id)),
];
const FIRST = FEATURED_IDS.length;

export default function Projects() {
  const [all, setAll] = useState(false);
  const [open, setOpen] = useState<Project | null>(null);
  const dlg = useRef<HTMLDialogElement>(null);
  const top = useRef<HTMLUListElement>(null);
  const show = (p: Project) => {
    setOpen(p);
    dlg.current?.showModal();
  };
  const toggle = () => {
    if (all) top.current?.scrollIntoView({block: 'start'});
    setAll(!all);
  };
  const cell = (p: Project, i: number) => (
    <li key={p.id} style={{'--i': i} as React.CSSProperties}>
      <button type="button" onClick={() => show(p)}>
        <Image src={p.img} alt="" fill sizes="(max-width: 760px) 100vw, 50vw" />
        <span className="bento-meta">
          <strong>{p.title}</strong>
          <span>{p.summary}</span>
        </span>
      </button>
    </li>
  );
  return (
    <>
      <ul className="bento" ref={top}>{sorted.slice(0, FIRST).map(cell)}</ul>
      <ul className="bento bento-more" id="autres-projets" hidden={!all}>{sorted.slice(FIRST).map(cell)}</ul>
      <button type="button" className="pill pill-ghost pill-lg bento-toggle" aria-expanded={all} aria-controls="autres-projets" onClick={toggle}>
        {all ? 'Réduire la liste' : `Voir les ${sorted.length - FIRST} autres projets`}
      </button>
      <dialog
        ref={dlg}
        className="sheet"
        aria-labelledby="sheet-title"
        onClose={() => setOpen(null)}
        onClick={(e) => e.target === dlg.current && dlg.current.close()}
      >
        {open && (
          <div className="sheet-inner">
            <div className="sheet-media">
              <Image src={open.img} alt={`Visuel du projet ${open.title}`} fill sizes="(max-width: 760px) 100vw, 480px" />
            </div>
            <div className="sheet-body">
              <h3 id="sheet-title">{open.title}</h3>
              <p className="sheet-sum">{open.summary}</p>
              <dl>
                {[...open.details, ['Technologies', open.tags]].map(([k, v]) => (
                  <div key={k}><dt>{k}</dt><dd>{v}</dd></div>
                ))}
              </dl>
            </div>
            <button type="button" className="sheet-close" onClick={() => dlg.current?.close()} aria-label="Fermer">
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" /></svg>
            </button>
          </div>
        )}
      </dialog>
    </>
  );
}
