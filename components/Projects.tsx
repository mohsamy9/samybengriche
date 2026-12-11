'use client';
// Cinq projets en images, les autres en liste compacte. Fiche en fenêtre.
import {useRef, useState} from 'react';
import Image from 'next/image';
import {projects, FEATURED_IDS, type Project} from '@/data/content';

const top = FEATURED_IDS.map((id) => projects.find((p) => p.id === id)!);
const rest = projects.filter((p) => !FEATURED_IDS.includes(p.id));

export default function Projects() {
  const [open, setOpen] = useState<Project | null>(null);
  const dlg = useRef<HTMLDialogElement>(null);
  const show = (p: Project) => {
    setOpen(p);
    dlg.current?.showModal();
  };
  return (
    <>
      <ul className="proj-top">
        {top.map((p) => (
          <li key={p.id}>
            <button type="button" onClick={() => show(p)}>
              <span className="proj-img">
                <Image src={p.img} alt="" fill sizes="(max-width: 700px) 50vw, 20vw" />
              </span>
              <strong>{p.title}</strong>
              <span>{p.summary}</span>
            </button>
          </li>
        ))}
      </ul>
      <ul className="proj-rest">
        {rest.map((p) => (
          <li key={p.id}>
            <button type="button" onClick={() => show(p)}>
              <strong>{p.title}</strong>
              <span>{p.tags}</span>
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
              <Image src={open.img} alt={`Visuel du projet ${open.title}`} fill sizes="(max-width: 760px) 100vw, 480px" />
            </div>
            <div className="sheet-body">
              <h3 id="sheet-title">{open.title}</h3>
              <p>{open.summary}</p>
              <dl>
                {[...open.details, ['Technologies', open.tags]].map(([k, v]) => (
                  <div key={k}>
                    <dt>{k}</dt>
                    <dd>{v}</dd>
                  </div>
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
