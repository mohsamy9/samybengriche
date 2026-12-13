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
import {FIELDS, CERTS, JOBS, SKILL_ROWS, tools, ROCS, CHKOBA, GUILLEMIN, PARIS, LINKEDIN, EMAIL, PHONE} from '@/data/content';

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
              <span className="hero-line"><span>Business</span></span>{' '}
              <span className="hero-line"><span>Analyst</span></span>{' '}
              <span className="hero-line"><span>et ingénieur</span></span>
            </h1>
            <div className="hero-foot">
              <p>
                Samy Bengriche, ingénieur diplômé de l’EPITA. Je traduis les besoins des métiers en solutions
                concrètes : Salesforce chez Crosstalent, IA générative chez Renault.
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
          <h2 id="profil" data-reveal>Le lien entre les métiers et la technique</h2>
          <ul className="fields">
            {FIELDS.map((f, i) => (
              <li key={f.title} data-reveal style={{'--i': i} as React.CSSProperties}>
                <h3>{f.title}</h3>
                <p>{f.text}</p>
              </li>
            ))}
          </ul>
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

        <section className="section" aria-labelledby="realisations">
          <div className="real-head" data-reveal>
            <h2 id="realisations">Réalisations à la une</h2>
            <p>Trois projets personnels conçus et menés de bout en bout, de l’idée à la mise en ligne.</p>
          </div>

          <article className="case" data-reveal aria-labelledby="paris">
            <Tilt>
              <a className="case-media" href={PARIS.url} target="_blank" rel="noreferrer" aria-label="Ouvrir Samy in Paris">
                <Image src="/img/projets/samy-in-paris.webp" alt="Carte sombre de Paris avec les adresses repérées par des pastilles et les filtres par cuisine" width={1280} height={800} sizes="(max-width: 960px) 100vw, 50vw" />
                <span className="case-live case-live-right">En ligne</span>
              </a>
            </Tilt>
            <div className="case-body">
              <p className="case-kicker">{PARIS.kicker}</p>
              <h3 id="paris">{PARIS.title}</h3>
              <p className="case-lede">{PARIS.text}</p>
              <ul className="case-points">
                {PARIS.points.map(([k, v]) => <li key={k}><strong>{k} :</strong> {v}</li>)}
              </ul>
              <ul className="case-tags">{PARIS.tags.map((t) => <li key={t}>{t}</li>)}</ul>
              <a className="pill pill-gold" href={PARIS.url} target="_blank" rel="noreferrer">Explorer la carte</a>
            </div>
          </article>

          <article className="case case-reverse" data-reveal aria-labelledby="chkoba">
            <Tilt>
              <a className="case-media" href={CHKOBA.url} target="_blank" rel="noreferrer" aria-label="Ouvrir Chkoba en ligne">
                <Image src="/img/projets/chkoba-game.webp" alt="Partie de Chkoba en cours : tapis vert, cartes sur la table et main du joueur" width={1280} height={800} sizes="(max-width: 960px) 100vw, 50vw" />
                <span className="case-live">En ligne</span>
              </a>
            </Tilt>
            <div className="case-body">
              <p className="case-kicker">{CHKOBA.kicker}</p>
              <h3 id="chkoba">{CHKOBA.title}</h3>
              <p className="case-lede">{CHKOBA.text}</p>
              <ul className="case-points">
                {CHKOBA.points.map(([k, v]) => <li key={k}><strong>{k} :</strong> {v}</li>)}
              </ul>
              <ul className="case-tags">{CHKOBA.tags.map((t) => <li key={t}>{t}</li>)}</ul>
              <a className="pill pill-gold" href={CHKOBA.url} target="_blank" rel="noreferrer">Jouer une partie</a>
            </div>
          </article>

          <article className="case" data-reveal aria-labelledby="guillemin">
            <div className="case-media voice-card">
              <p className="voice-name">Henri Guillemin</p>
              <p className="voice-dates">1903 à 1992, historien et conférencier</p>
              <Voice src={GUILLEMIN.audio} bars={48} />
              <p className="voice-caption">Extrait généré : les premières pages de <cite>Voyage au bout de la nuit</cite></p>
            </div>
            <div className="case-body">
              <p className="case-kicker">{GUILLEMIN.kicker}</p>
              <h3 id="guillemin">{GUILLEMIN.title}</h3>
              <p className="case-lede">{GUILLEMIN.text}</p>
              <ol className="case-steps" aria-label="Chaîne de traitement">
                {GUILLEMIN.pipeline.map(([a, b], i) => (
                  <li key={a}><span>{String(i + 1).padStart(2, '0')}</span><strong>{a}</strong><small>{b}</small></li>
                ))}
              </ol>
              <ul className="case-points">
                {GUILLEMIN.points.map(([k, v]) => <li key={k}><strong>{k} :</strong> {v}</li>)}
              </ul>
              <ul className="case-tags">{GUILLEMIN.tags.map((t) => <li key={t}>{t}</li>)}</ul>
            </div>
          </article>
        </section>

        <section className="section" aria-labelledby="projets">
          <h2 id="projets" data-reveal>Projets EPITA</h2>
          <Projects />
        </section>

        <section className="section" aria-labelledby="competences">
          <h2 id="competences" data-reveal>Compétences</h2>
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
