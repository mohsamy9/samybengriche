import Image from 'next/image';
import Nav from '@/components/Nav';
import Marble from '@/components/Marble';
import Cursor from '@/components/Cursor';
import Reveal from '@/components/Reveal';
import Counter from '@/components/Counter';
import Codraft from '@/components/Codraft';
import Tilt from '@/components/Tilt';
import Voice from '@/components/Voice';
import Projects from '@/components/Projects';
import Contact from '@/components/Contact';
import GithubLive from '@/components/GithubLive';
import {
  STAGES, SKILLS, JOBS, SKILL_ROWS, tools, eco, ROCS, CHKOBA, GUILLEMIN, LINKEDIN, EMAIL, PHONE, GITHUB_USER,
} from '@/data/content';

// La page est régénérée côté serveur toutes les heures (activité GitHub)
export const revalidate = 3600;

const MARQUEE = ['Renault', 'Wavestone', 'Saas.group', 'ROCS STUDIO', 'EPITA', 'Groupe IONIS', 'Microsoft 365 Copilot', 'Salesforce'];

function SectionHead({n, title, lead, id}: {n: string; title: React.ReactNode; lead?: string; id: string}) {
  return (
    <header className="shead" data-reveal>
      <span className="shead-n" aria-hidden="true">{n}</span>
      <h2 id={id}>{title}</h2>
      {lead && <p className="shead-lead">{lead}</p>}
    </header>
  );
}

export default function Home() {
  const statement =
    'J’ai accompagné 15 000 collaborateurs de Renault dans l’adoption de l’IA générative. Ce qui compte n’est pas l’outil, c’est le jour où une équipe ne peut plus s’en passer.';
  return (
    <>
      <a className="skip" href="#contenu">Aller au contenu</a>
      <Reveal />
      <Cursor />
      <Nav />

      <main id="contenu">
        {/* Hero : le marbre liquide du logo, le nom en très grand */}
        <section className="hero" id="top" aria-labelledby="hero-title">
          <Marble className="hero-marble" ink={0.55} />
          <div className="hero-grain" aria-hidden="true" />
          <div className="hero-inner">
            <p className="hero-tag">
              <span className="live-dot" aria-hidden="true" />
              Consultant IT et IA générative, indépendant à Paris
            </p>
            <h1 id="hero-title" className="hero-title">
              <span className="hero-line"><span>L’IA générative,</span></span>
              <span className="hero-line"><span>du pilote</span></span>
              <span className="hero-line"><span>à l’<em className="hot">usage</em>.</span></span>
            </h1>
            <div className="hero-foot">
              <p className="hero-lead">
                Stratégie, déploiement, formation et adoption dans les grandes entreprises. Ingénieur EPITA, passé par
                Wavestone et Renault.
              </p>
              <div className="hero-actions">
                <a className="pill pill-hot pill-lg" href="#contact">Planifier un échange</a>
                <a className="pill pill-ghost pill-lg" href="#realisations">Voir les réalisations</a>
              </div>
            </div>
          </div>
          <a className="hero-scroll" href="#manifeste" aria-label="Descendre vers la suite">
            <span aria-hidden="true" />
          </a>
        </section>

        {/* Bandeau défilant */}
        <div className="marquee" aria-label="Références : Renault, Wavestone, Saas.group, ROCS STUDIO, EPITA, Groupe IONIS">
          <div className="marquee-track" aria-hidden="true">
            {[0, 1].map((k) => (
              <span key={k} className="marquee-group">
                {MARQUEE.map((m) => (
                  <span key={m} className="marquee-item">
                    {m}
                    <Image src="/img/logo.webp" alt="" width={28} height={28} className="marquee-s" />
                  </span>
                ))}
              </span>
            ))}
          </div>
        </div>

        {/* Manifeste et chiffres */}
        <section className="manifest" id="manifeste" aria-label="En bref">
          <p className="statement">
            {statement.split(' ').map((w, i) => (
              <span key={i} className={/15|000|Renault|passer/.test(w) ? 'w w-hot' : 'w'}>{w} </span>
            ))}
          </p>
          <dl className="figures">
            <div data-reveal>
              <dt>collaborateurs accompagnés chez Renault</dt>
              <dd><Counter to={15000} /></dd>
            </div>
            <div data-reveal>
              <dt>taux d’adoption atteint</dt>
              <dd><Counter to={89} suffix="%" /></dd>
            </div>
            <div data-reveal>
              <dt>sessions de formation, souvent devant plus de 100 personnes</dt>
              <dd><Counter to={50} suffix="+" /></dd>
            </div>
            <div data-reveal>
              <dt>projets d’ingénierie menés, souvent comme coordinateur</dt>
              <dd><Counter to={16} /></dd>
            </div>
          </dl>
        </section>

        {/* Méthode : six étapes en cartes empilées */}
        <section className="section" aria-labelledby="methode">
          <SectionHead
            n="01"
            id="methode"
            title={<>Six étapes, de la stratégie à l’usage quotidien</>}
            lead="J’interviens sur tout le parcours ou sur les étapes où vos équipes ont besoin de renfort."
          />
          <ol className="stack">
            {STAGES.map((s, i) => (
              <li key={s.title} className={`stack-card t${i}`} style={{'--i': i} as React.CSSProperties}>
                <span className="stack-n">{String(i + 1).padStart(2, '0')}</span>
                <div className="stack-body">
                  <h3>{s.title}</h3>
                  <p>{s.text}</p>
                </div>
                <p className="stack-out">
                  <span>Livrables</span>
                  {s.out}
                </p>
              </li>
            ))}
          </ol>
        </section>

        {/* Expertise et labo CODRAFT */}
        <section className="section expertise" aria-labelledby="expertise">
          <SectionHead n="02" id="expertise" title="Ce que j’apporte à vos équipes" />
          <div className="expertise-grid">
            <ul className="skills">
              {SKILLS.map(([t, d], i) => (
                <li key={t} data-reveal style={{'--i': i} as React.CSSProperties}>
                  <h3>{t}</h3>
                  <p>{d}</p>
                </li>
              ))}
            </ul>
            <div className="lab-wrap" data-reveal>
              <h3 className="lab-title">Le labo CODRAFT</h3>
              <p className="lab-lead">
                Sept blocs pour écrire un prompt fiable et réutilisable : la méthode que j’enseigne en formation.
                Choisissez un métier.
              </p>
              <Codraft />
            </div>
          </div>
          <ul className="eco" aria-label="Outils d’IA que je connais et compare">
            {eco.filter((e) => e.icon).map((e) => (
              <li key={e.name} title={e.meta}>
                <Image src={e.icon!} alt="" width={22} height={22} />
                {e.name}
              </li>
            ))}
          </ul>
        </section>

        {/* Réalisations à la une */}
        <section className="section featured" aria-labelledby="realisations">
          <SectionHead
            n="03"
            id="realisations"
            title="Réalisations à la une"
            lead="Deux projets personnels menés de bout en bout, de l’idée à la mise en ligne."
          />
          <article className="feat feat-chkoba" data-reveal>
            <Tilt className="feat-media">
              <a href={CHKOBA.url} target="_blank" rel="noreferrer" data-cursor="Jouer">
                <Image src="/img/projets/chkoba-game.webp" alt="Partie de Chkoba en cours : tapis vert, cartes sur la table et main du joueur" width={1280} height={800} sizes="(max-width: 900px) 100vw, 60vw" />
                <span className="feat-live"><span className="live-dot" aria-hidden="true" />En ligne</span>
              </a>
            </Tilt>
            <div className="feat-body">
              <p className="feat-kicker">{CHKOBA.kicker}</p>
              <h3>{CHKOBA.title}</h3>
              <p>{CHKOBA.text}</p>
              <ul className="feat-points">
                {CHKOBA.points.map((p) => <li key={p}>{p}</li>)}
              </ul>
              <p className="tags">{CHKOBA.tags.map((t) => <span key={t}>{t}</span>)}</p>
              <a className="pill pill-hot" href={CHKOBA.url} target="_blank" rel="noreferrer">Jouer une partie</a>
            </div>
          </article>
          <article className="feat feat-voice" data-reveal>
            <div className="feat-body">
              <p className="feat-kicker">{GUILLEMIN.kicker}</p>
              <h3>{GUILLEMIN.title}</h3>
              <p>{GUILLEMIN.text}</p>
              <p className="tags">{GUILLEMIN.tags.map((t) => <span key={t}>{t}</span>)}</p>
            </div>
            <div className="voice-card">
              <p className="voice-cap">
                <strong>Extrait généré</strong> Voyage au bout de la nuit, lu par le modèle
              </p>
              <Voice src={GUILLEMIN.audio} />
              <ol className="pipeline">
                {GUILLEMIN.pipeline.map(([a, b], i) => (
                  <li key={a}>
                    <span className="pipeline-n">{String(i + 1).padStart(2, '0')}</span>
                    <strong>{a}</strong>
                    <span>{b}</span>
                  </li>
                ))}
              </ol>
            </div>
          </article>
        </section>

        {/* ROCS STUDIO, en section claire */}
        <section className="rocs" aria-labelledby="rocs">
          <div className="rocs-inner">
            <p className="rocs-kicker" data-reveal>Entrepreneuriat, depuis {ROCS.since}</p>
            <h2 id="rocs" className="rocs-title" data-reveal>
              <span>ROCS<span className="hot">.</span></span>
              <span className="rocs-sub">STUDIO</span>
            </h2>
            <div className="rocs-grid">
              <div className="rocs-text" data-reveal>
                <p className="rocs-role">{ROCS.role}</p>
                <p className="rocs-pitch">{ROCS.pitch}</p>
                <dl>
                  {ROCS.points.map(([k, v]) => (
                    <div key={k}>
                      <dt>{k}</dt>
                      <dd>{v}</dd>
                    </div>
                  ))}
                </dl>
                <a className="pill pill-dark" href={ROCS.url} target="_blank" rel="noreferrer">Visiter rocs-studio.fr</a>
              </div>
              <a className="rocs-shot" href={ROCS.url} target="_blank" rel="noreferrer" data-reveal data-cursor="Visiter">
                <Image src="/img/rocs-studio.webp" alt="Page d’accueil du site de ROCS STUDIO : « L’image qui vous ressemble »" width={1280} height={800} sizes="(max-width: 900px) 100vw, 55vw" />
              </a>
            </div>
            <ol className="rocs-offer">
              {ROCS.offer.map((o, i) => (
                <li key={o} data-reveal style={{'--i': i} as React.CSSProperties}>
                  <span>{String(i + 1).padStart(2, '0')}</span>
                  {o}
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Parcours en frise horizontale */}
        <section className="section career" aria-labelledby="parcours">
          <SectionHead n="04" id="parcours" title="Un parcours d’ingénieur, puis de consultant" />
          <div className="career-wrap">
            <figure className="career-photo" data-reveal>
              <Image src="/img/montagne-900.webp" alt="Samy en randonnée, de dos, face à une vallée de montagne" width={900} height={675} sizes="(max-width: 900px) 100vw, 30vw" />
            </figure>
            <ol className="timeline" tabIndex={0} aria-label="Expériences, de la plus récente à la plus ancienne">
              {JOBS.map((j) => (
                <li key={j.title} className="tl-card">
                  <p className="tl-date">{j.date}</p>
                  <h3>{j.title}</h3>
                  <p className="tl-org">{j.org}</p>
                  {j.text && <p className="tl-text">{j.text}</p>}
                  {j.items.length > 0 && (
                    <ul>
                      {j.items.map((it) => <li key={it}>{it}</li>)}
                    </ul>
                  )}
                </li>
              ))}
            </ol>
          </div>
          <dl className="skill-rows">
            {SKILL_ROWS.map(([k, v]) => (
              <div key={k} data-reveal>
                <dt>{k}</dt>
                <dd>{v}</dd>
              </div>
            ))}
          </dl>
        </section>

        {/* Projets d'école */}
        <section className="section" aria-labelledby="projets">
          <SectionHead
            n="05"
            id="projets"
            title="Seize projets d’ingénierie"
            lead="Menés à EPITA, souvent en équipe et souvent comme coordinateur : systèmes, compilation, réseaux, stratégie."
          />
          <Projects />
        </section>

        {/* Stack technique, deux bandeaux en sens opposés */}
        <section className="tools" aria-labelledby="outils">
          <h2 id="outils" className="sr-only">Outils techniques</h2>
          {[tools.slice(0, 13), tools.slice(13)].map((row, k) => (
            <div key={k} className={`tools-row${k ? ' is-rev' : ''}`}>
              <ul className="tools-track">
                {[...row, ...row].map((t, i) => (
                  <li key={i} aria-hidden={i >= row.length || undefined}>
                    {t.icon && <Image src={t.icon} alt="" width={26} height={26} />}
                    {t.name}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </section>

        {/* Activité GitHub en direct (rendu serveur) */}
        <section className="section" aria-labelledby="github">
          <SectionHead
            n="06"
            id="github"
            title="En ce moment sur GitHub"
            lead="Les dépôts sur lesquels je travaille, lus en direct côté serveur."
          />
          <GithubLive />
        </section>

        {/* Contact */}
        <section className="contact" aria-labelledby="contact">
          <Marble className="contact-marble" ink={0.75} />
          <div className="contact-inner">
            <div className="contact-intro">
              <h2 id="contact" className="contact-title">
                Parlons<span className="hot">-</span>en<span className="hot">.</span>
              </h2>
              <p>
                Un premier échange de 30 minutes pour comprendre votre contexte et voir où l’IA générative peut vous
                faire gagner du temps.
              </p>
              <ul className="contact-links">
                <li><a href={`mailto:${EMAIL}`}>{EMAIL}</a></li>
                <li><a href={`tel:${PHONE.replace(/\s/g, '')}`}>{PHONE}</a></li>
                <li><a href={LINKEDIN} target="_blank" rel="noreferrer">LinkedIn</a></li>
                <li><a href={`https://github.com/${GITHUB_USER}`} target="_blank" rel="noreferrer">GitHub</a></li>
              </ul>
            </div>
            <Contact />
          </div>
        </section>
      </main>

      <footer className="foot">
        <p className="foot-word" aria-hidden="true">Samy Bengriche</p>
        <div className="foot-row">
          <p>© 2026 Samy Bengriche, consultant indépendant à Paris</p>
          <p className="foot-proverb">« Seul on va plus vite, ensemble on va plus loin »</p>
          <ul>
            <li><a href="/confidentialite">Confidentialité</a></li>
            <li><a href="/cgu">CGU</a></li>
            <li><a href="#top">Haut de page</a></li>
          </ul>
        </div>
      </footer>
    </>
  );
}
