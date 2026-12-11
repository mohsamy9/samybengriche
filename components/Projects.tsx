'use client';
// Projets d'école en mosaïque : filtre par famille, fiche détaillée en fenêtre.
import {useRef, useState} from 'react';
import Image from 'next/image';
import {projects, CATS, type Project} from '@/data/content';

export default function Projects() {
  const [cat, setCat] = useState<string>('all');
  const [open, setOpen] = useState<Project | null>(null);
  const dlg = useRef<HTMLDialogElement>(null);
  const list = projects.filter((p) => cat === 'all' || p.cat === cat);

  const show = (p: Project) => {
    setOpen(p);
    dlg.current?.showModal();
  };

  return (
    <>
      <div className="filters" role="radiogroup" aria-label="Filtrer les projets">
        {CATS.map((c) => {
          const n = c.key === 'all' ? projects.length : projects.filter((p) => p.cat === c.key).length;
          return (
            <button key={c.key} role="radio" aria-checked={cat === c.key} onClick={() => setCat(c.key)}>
              {c.label}
              <span className="filters-n">{n}</span>
            </button>
          );
        })}
      </div>
      <ul className="bento" aria-live="polite">
        {list.map((p, i) => (
          <li key={p.id} className={`bento-cell b${i % 7}`} style={{'--i': i} as React.CSSProperties}>
            <button className="bento-btn" onClick={() => show(p)} data-cursor="Voir">
              <Image src={p.img} alt="" fill sizes="(max-width: 760px) 100vw, 40vw" />
              <span className="bento-meta">
                <span className="bento-title">{p.title}</span>
                <span className="bento-sum">{p.summary}</span>
                <span className="bento-tags">{p.tags}</span>
              </span>
            </button>
          </li>
        ))}
      </ul>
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
              <Image src={open.img} alt={`Visuel du projet ${open.title}`} fill sizes="(max-width: 760px) 100vw, 640px" />
            </div>
            <div className="sheet-body">
              <h3 id="sheet-title">{open.title}</h3>
              <p className="sheet-sum">{open.summary}</p>
              <dl>
                {open.details.map(([k, v]) => (
                  <div key={k}>
                    <dt>{k}</dt>
                    <dd>{v}</dd>
                  </div>
                ))}
                <div>
                  <dt>Technologies</dt>
                  <dd>{open.tags}</dd>
                </div>
              </dl>
            </div>
            <button className="sheet-close" onClick={() => dlg.current?.close()} aria-label="Fermer">
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" /></svg>
            </button>
          </div>
        )}
      </dialog>
    </>
  );
}
