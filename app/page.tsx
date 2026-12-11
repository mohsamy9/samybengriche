import Image from 'next/image';
import Nav from '@/components/Nav';
import Engraving from '@/components/Engraving';
import Codraft from '@/components/Codraft';
import Voice from '@/components/Voice';
import Projects from '@/components/Projects';
import Contact from '@/components/Contact';
import {FIELDS, CERTS, STAGES, JOBS, SKILL_ROWS, ROCS, CHKOBA, GUILLEMIN, LINKEDIN, EMAIL, PHONE} from '@/data/content';

export default function Home() {
  return (
    <>
      <a className="skip" href="#contenu">Aller au contenu</a>
      <Nav />
      <main id="contenu">
        <section className="hero" id="top" aria-labelledby="hero-title">
          <Image className="hero-photo" src="/img/montagne-1535.webp" alt="" fill priority sizes="100vw" />
          <Engraving src="/img/montagne-1535.webp" />
          <div className="hero-inner">
            <h1 id="hero-title">Samy Bengriche, ingénieur informatique</h1>
            <p>
              Réseaux, sécurité, IA générative et développement. J’ai piloté le déploiement de Copilot auprès de
              15 000 utilisateurs chez Renault et cofondé un studio de production à Paris.
            </p>
            <div className="hero-actions">
              <a className="btn" href="#contact">Me contacter</a>
              <a className="btn btn-line" href="#realisations">Voir les réalisations</a>
            </div>
          </div>
        </section>

        <section className="section fields" aria-labelledby="profil">
          <h2 id="profil">Un ingénieur à l’aise de l’infrastructure jusqu’aux utilisateurs</h2>
          <ul>
            {FIELDS.map((f) => (
              <li key={f.title}>
                <h3>{f.title}</h3>
                <p>{f.text}</p>
              </li>
            ))}
          </ul>
        </section>

        <section className="renault" aria-labelledby="ia">
          <div className="wrap">
            <div className="renault-head">
              <h2 id="ia">L’IA générative déployée chez Renault</h2>
              <p>
                Avec Wavestone, j’ai fait entrer les outils d’IA dans le quotidien des directions métiers :
                déploiement par vagues, formations en français et en anglais, guides de prompt engineering et suivi
                présenté en comité de pilotage.
              </p>
            </div>
            <dl className="figures">
              <div><dt>utilisateurs concernés</dt><dd>15&#x202f;000</dd></div>
              <div><dt>taux d’adoption</dt><dd>89&#x202f;%</dd></div>
              <div><dt>sessions de formation animées</dt><dd>plus de 50</dd></div>
            </dl>
            <h3 className="steps-title">Ma démarche en six étapes</h3>
            <ol className="steps">
              {STAGES.map((s) => (
                <li key={s.title}>
                  <strong>{s.title}</strong>
                  <span>{s.out}</span>
                </li>
              ))}
            </ol>
            <details className="codraft">
              <summary>Voir un prompt écrit avec CODRAFT, la méthode que j’enseigne en formation</summary>
              <Codraft />
            </details>
          </div>
        </section>

        <section className="rocs" aria-labelledby="rocs">
          <div className="wrap rocs-grid">
            <div>
              <h2 id="rocs">ROCS STUDIO</h2>
              <p className="rocs-role">{ROCS.role} depuis {ROCS.since}</p>
              <p>{ROCS.pitch}</p>
              <dl>
                {ROCS.points.map(([k, v]) => (
                  <div key={k}>
                    <dt>{k}</dt>
                    <dd>{v}</dd>
                  </div>
                ))}
              </dl>
              <a className="btn" href={ROCS.url} target="_blank" rel="noreferrer">Visiter rocs-studio.fr</a>
            </div>
            <a className="shot" href={ROCS.url} target="_blank" rel="noreferrer">
              <Image src="/img/rocs-studio.webp" alt="Page d’accueil du site de ROCS STUDIO : « L’image qui vous ressemble »" width={1280} height={800} sizes="(max-width: 900px) 100vw, 55vw" />
            </a>
          </div>
        </section>

        <section className="section" aria-labelledby="realisations">
          <h2 id="realisations">Réalisations à la une</h2>
          <article className="feat">
            <a className="shot" href={CHKOBA.url} target="_blank" rel="noreferrer">
              <Image src="/img/projets/chkoba-game.webp" alt="Partie de Chkoba en cours : tapis vert, cartes sur la table et main du joueur" width={1280} height={800} sizes="(max-width: 900px) 100vw, 55vw" />
            </a>
            <div>
              <h3>{CHKOBA.title}</h3>
              <p>{CHKOBA.text}</p>
              <ul className="bullets">
                {CHKOBA.points.map((p) => <li key={p}>{p}</li>)}
              </ul>
              <p className="tech">{CHKOBA.tags.join(', ')}</p>
              <a className="btn" href={CHKOBA.url} target="_blank" rel="noreferrer">Jouer une partie</a>
            </div>
          </article>
          <article className="feat feat-voice">
            <div>
              <h3>{GUILLEMIN.title}</h3>
              <p>{GUILLEMIN.text}</p>
              <p className="tech">{GUILLEMIN.tags.join(', ')}</p>
            </div>
            <div>
              <Voice src={GUILLEMIN.audio} />
              <ol className="pipeline">
                {GUILLEMIN.pipeline.map(([a, b]) => (
                  <li key={a}><strong>{a}</strong><span>{b}</span></li>
                ))}
              </ol>
            </div>
          </article>
        </section>

        <section className="section" aria-labelledby="projets">
          <h2 id="projets">Projets EPITA</h2>
          <Projects />
        </section>

        <section className="section" aria-labelledby="parcours">
          <h2 id="parcours">Parcours</h2>
          <ol className="jobs">
            {JOBS.map((j) => (
              <li key={j.title}>
                <p className="jobs-date">{j.date}</p>
                <div>
                  <h3>{j.title}</h3>
                  <p className="jobs-org">{j.org}</p>
                </div>
                <div className="jobs-text">
                  {j.text && <p>{j.text}</p>}
                  {j.items.length > 0 && <ul className="bullets">{j.items.map((it) => <li key={it}>{it}</li>)}</ul>}
                </div>
              </li>
            ))}
            <li>
              <p className="jobs-date">2022 à 2027</p>
              <div>
                <h3>Diplôme d’ingénieur</h3>
                <p className="jobs-org">EPITA, majeure réseaux, télécoms et sécurité</p>
              </div>
              <div className="jobs-text">
                <p>Architecture réseau, analyse de risques (EBIOS RM), PSSI et homologation de sécurité.</p>
                <ul className="certs">
                  {CERTS.map(([n, label, url]) => (
                    <li key={n}><a href={url} target="_blank" rel="noreferrer">{n}</a>, {label}</li>
                  ))}
                </ul>
              </div>
            </li>
            <li>
              <p className="jobs-date">2020 à 2022</p>
              <div>
                <h3>Classe préparatoire PTSI/PT</h3>
                <p className="jobs-org">Lycée Langevin-Wallon</p>
              </div>
            </li>
          </ol>
          <h2 className="skills-title" id="competences">Compétences</h2>
          <dl className="skills">
            {SKILL_ROWS.map(([k, v]) => (
              <div key={k}>
                <dt>{k}</dt>
                <dd>{v}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section className="contact" aria-labelledby="contact">
          <div className="wrap contact-grid">
            <div>
              <h2 id="contact">Un poste, une mission, un projet ?</h2>
              <p>Écrivez-moi, je réponds sous 48 heures.</p>
              <ul>
                <li><a href={`mailto:${EMAIL}`}>{EMAIL}</a></li>
                <li><a href={`tel:${PHONE.replace(/\s/g, '')}`}>{PHONE}</a></li>
                <li><a href={LINKEDIN} target="_blank" rel="noreferrer">LinkedIn</a></li>
              </ul>
            </div>
            <Contact />
          </div>
        </section>
      </main>
      <footer className="foot">
        <div className="foot-row">
          <p>© 2026 Samy Bengriche, Paris</p>
          <ul>
            <li><a href="/confidentialite">Confidentialité</a></li>
            <li><a href="/cgu">CGU</a></li>
          </ul>
        </div>
      </footer>
    </>
  );
}
