import Image from 'next/image';
import Nav from '@/components/Nav';
import Silk from '@/components/Silk';
import Reveal from '@/components/Reveal';
import Counter from '@/components/Counter';
import Tilt from '@/components/Tilt';
import Steps from '@/components/Steps';
import Codraft from '@/components/Codraft';
import Voice from '@/components/Voice';
import Projects from '@/components/Projects';
import Contact from '@/components/Contact';
import {FIELDS, CERTS, JOBS, SKILL_ROWS, tools, ROCS, CHKOBA, GUILLEMIN, LINKEDIN, EMAIL, PHONE} from '@/data/content';

const PLACES = ['ROCS STUDIO', 'Renault', 'Wavestone', 'Saas.group', 'EPITA', 'Groupe IONIS'];

export default function Home() {
  return (
    <>
      <a className="skip" href="#contenu">Aller au contenu</a>
      <Reveal />
      <Nav />
      <main id="contenu">
        <section className="hero" id="top" aria-labelledby="hero-title">
          <Silk className="silk" dim={0.62} />
          <div className="hero-inner">
            <h1 id="hero-title">
              <span className="hero-line"><span>Ingénieur,</span></span>{' '}
              <span className="hero-line"><span>du réseau</span></span>{' '}
              <span className="hero-line"><span>à l’IA</span></span>
            </h1>
            <div className="hero-foot">
              <p>
                Samy Bengriche, ingénieur diplômé de l’EPITA. Cofondateur et CTO de ROCS STUDIO, j’ai piloté le
                déploiement de l’IA générative chez Renault.
              </p>
              <div className="hero-actions">
                <a className="pill pill-hot pill-lg" href="#contact">Me contacter</a>
                <a className="pill pill-ghost pill-lg" href="#realisations">Voir les réalisations</a>
              </div>
            </div>
          </div>
        </section>

        <div className="marquee" role="img" aria-label={`Mon parcours : ${PLACES.join(', ')}`}>
          <div className="marquee-track" aria-hidden="true">
            {[0, 1, 2, 3].map((k) => PLACES.map((m) => <span key={m + k}>{m}</span>))}
          </div>
        </div>

        <section className="section" aria-labelledby="profil">
          <h2 id="profil" data-reveal>À l’aise de l’infrastructure jusqu’aux utilisateurs</h2>
          <ul className="fields">
            {FIELDS.map((f, i) => (
              <li key={f.title} data-reveal style={{'--i': i} as React.CSSProperties}>
                <h3>{f.title}</h3>
                <p>{f.text}</p>
              </li>
            ))}
          </ul>
        </section>

        <section className="rocs" aria-labelledby="rocs">
          <div className="wrap rocs-grid">
            <div>
              <h2 id="rocs" data-reveal>ROCS STUDIO</h2>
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
              <a className="pill pill-hot" href={ROCS.url} target="_blank" rel="noreferrer">Visiter rocs-studio.fr</a>
            </div>
            <a className="shot" data-reveal href={ROCS.url} target="_blank" rel="noreferrer">
              <Image src="/img/rocs-studio.webp" alt="Page d’accueil du site de ROCS STUDIO : « L’image qui vous ressemble »" width={1280} height={800} sizes="(max-width: 900px) 100vw, 55vw" />
            </a>
          </div>
        </section>

        <section className="renault" aria-labelledby="ia">
          <div className="wrap">
            <div className="renault-head" data-reveal>
              <h2 id="ia">L’IA générative déployée chez Renault</h2>
              <p>
                Avec Wavestone, j’ai fait entrer les outils d’IA dans le quotidien des directions métiers : déploiement
                par vagues, formations en français et en anglais, suivi présenté en comité de pilotage.
              </p>
            </div>
            <dl className="figures">
              <div><dt>utilisateurs concernés</dt><dd><Counter to={15000} /></dd></div>
              <div><dt>taux d’adoption</dt><dd><Counter to={89} suffix=" %" /></dd></div>
              <div><dt>sessions de formation animées</dt><dd><Counter to={50} suffix="+" /></dd></div>
            </dl>
            <h3 className="sub">Ma démarche en six étapes</h3>
            <Steps />
            <div className="codraft">
              <div>
                <h3 className="sub">La méthode CODRAFT</h3>
                <p>Sept blocs pour écrire un prompt fiable et réutilisable. C’est la méthode que j’enseigne en formation : choisissez un métier et regardez le prompt se construire.</p>
              </div>
              <Codraft />
            </div>
          </div>
        </section>

        <section className="section" aria-labelledby="realisations">
          <h2 id="realisations" data-reveal>Réalisations à la une</h2>
          <article className="voice-stage" data-reveal aria-labelledby="guillemin">
            <div className="voice-head">
              <h3 id="guillemin">{GUILLEMIN.title}</h3>
              <p>{GUILLEMIN.text}</p>
            </div>
            <Voice src={GUILLEMIN.audio} bars={110} />
            <ol className="voice-steps">
              {GUILLEMIN.pipeline.map(([a, b], i) => (
                <li key={a} data-reveal style={{'--i': i} as React.CSSProperties}><strong>{a}</strong><span>{b}</span></li>
              ))}
            </ol>
            <p className="voice-tech">{GUILLEMIN.tags.join(', ')}</p>
          </article>
          <article className="feat" data-reveal>
            <Tilt>
            <a className="shot" href={CHKOBA.url} target="_blank" rel="noreferrer">
              <Image src="/img/projets/chkoba-game.webp" alt="Partie de Chkoba en cours : tapis vert, cartes sur la table et main du joueur" width={1280} height={800} sizes="(max-width: 900px) 100vw, 55vw" />
            </a>
            </Tilt>
            <div>
              <h3>{CHKOBA.title}</h3>
              <p>{CHKOBA.text}</p>
              <ul className="bullets">
                {CHKOBA.points.map((p) => <li key={p}>{p}</li>)}
              </ul>
              <p className="tech">{CHKOBA.tags.join(', ')}</p>
              <a className="pill pill-hot" href={CHKOBA.url} target="_blank" rel="noreferrer">Jouer une partie</a>
            </div>
          </article>
        </section>

        <section className="section" aria-labelledby="projets">
          <h2 id="projets" data-reveal>Projets EPITA</h2>
          <Projects />
        </section>

        <section className="section" aria-labelledby="parcours">
          <h2 id="parcours" data-reveal>Parcours</h2>
          <div className="career">
          <figure data-reveal>
            <Image src="/img/montagne-900.webp" alt="Samy en randonnée, de dos, bras ouverts face à une vallée de montagne" width={900} height={674} sizes="(max-width: 900px) 100vw, 33vw" />
          </figure>
          <ol className="timeline">
            {JOBS.map((j) => (
              <li key={j.title}>
                <p className="tl-date">{j.date}</p>
                <div>
                  <h3>{j.title}</h3>
                  <p className="tl-org">{j.org}</p>
                </div>
                <div className="tl-text">
                  {j.text && <p>{j.text}</p>}
                  {j.items.length > 0 && <ul className="bullets">{j.items.map((it) => <li key={it}>{it}</li>)}</ul>}
                </div>
              </li>
            ))}
            <li>
              <p className="tl-date">Diplômé en 2025</p>
              <div>
                <h3>Diplôme d’ingénieur</h3>
                <p className="tl-org">EPITA, majeure réseaux, télécoms et sécurité</p>
              </div>
              <div className="tl-text">
                <p>Architecture réseau, analyse de risques (EBIOS RM), PSSI et homologation de sécurité.</p>
                <ul className="certs">
                  {CERTS.map(([n, label, url]) => (
                    <li key={n}><a href={url} target="_blank" rel="noreferrer">{n}</a>, {label}</li>
                  ))}
                </ul>
              </div>
            </li>
            <li>
              <p className="tl-date">2020 à 2022</p>
              <div>
                <h3>Classe préparatoire PTSI/PT</h3>
                <p className="tl-org">Lycée Langevin-Wallon</p>
              </div>
            </li>
          </ol>
          </div>
          <h2 className="skills-title" id="competences" data-reveal>Compétences</h2>
          <dl className="skills">
            {SKILL_ROWS.map(([k, v]) => (
              <div key={k}>
                <dt>{k}</dt>
                <dd>{v}</dd>
              </div>
            ))}
          </dl>
        </section>
        <div className="tools" role="img" aria-label={`Outils : ${tools.map((t) => t.name).join(', ')}`}>
          <ul aria-hidden="true">
            {[0, 1].map((k) => tools.map((t) => (
              <li key={t.name + k}><Image src={t.icon} alt="" width={28} height={28} loading="eager" />{t.name}</li>
            )))}
          </ul>
        </div>

        <section className="contact" aria-labelledby="contact">
          <Silk className="silk" dim={0.75} />
          <div className="wrap contact-grid">
            <div>
              <h2 id="contact" data-reveal>Un poste, une mission, un projet ?</h2>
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
