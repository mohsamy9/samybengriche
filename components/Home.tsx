import Image from 'next/image';
import Nav from '@/components/Nav';
import Silk from '@/components/Silk';
import Reveal from '@/components/Reveal';
import Counter from '@/components/Counter';
import Steps from '@/components/Steps';
import Codraft from '@/components/Codraft';
import Realisations from '@/components/Realisations';
import Projects from '@/components/Projects';
import Contact from '@/components/Contact';
import Foot from '@/components/Foot';
import {FEATURED_IDS, PLACES, tools, ROCS_URL, LINKEDIN, EMAIL, PHONE} from '@/data/shared';
import type {Content} from '@/data/types';

export default function Home({t}: {t: Content}) {
  const {renault, codraft, career, rocs, works, school, contact} = t;
  const projects = [
    ...FEATURED_IDS.map((id) => school.projects.find((p) => p.id === id)!),
    ...school.projects.filter((p) => !FEATURED_IDS.includes(p.id)),
  ];
  return (
    <>
      <a className="skip" href="#content">{t.skip}</a>
      <Reveal />
      <Nav t={t.nav} />
      <main id="content">
        <section className="hero" id="top" aria-labelledby="hero-title">
          <Silk className="silk" dim={0.62} />
          <div className="hero-inner">
            <h1 id="hero-title">
              <span className="hero-line"><span>{t.hero.lines[0]}</span></span>{' '}
              <span className="hero-line"><span>{t.hero.lines[1]}</span></span>{' '}
              <span className="hero-line"><span>{t.hero.lines[2]}</span></span>
            </h1>
            <div className="hero-foot">
              <p>{t.hero.text}</p>
              <div className="hero-actions">
                <a className="pill pill-hot pill-lg" href="#contact">{t.hero.contact}</a>
                <a className="pill pill-ghost pill-lg" href="#work">{t.hero.work}</a>
              </div>
            </div>
          </div>
        </section>

        <div className="marquee" role="img" aria-label={`${t.marquee}: ${PLACES.join(', ')}`}>
          <div className="marquee-track" aria-hidden="true">
            {[0, 1, 2, 3].map((k) => PLACES.map((m) => <span key={m + k}>{m}</span>))}
          </div>
        </div>

        <section className="section" aria-labelledby="profile">
          <h2 id="profile" data-reveal>{t.profile.title}</h2>
          <ul className="fields">
            {t.profile.fields.map((f, i) => (
              <li key={f.title} data-reveal style={{'--i': i} as React.CSSProperties}>
                <h3>{f.title}</h3>
                <p>{f.text}</p>
              </li>
            ))}
          </ul>
        </section>

        <section className="renault" aria-labelledby="ai">
          <div className="wrap">
            <div className="renault-head" data-reveal>
              <h2 id="ai">{renault.title}</h2>
              <p>{renault.text}</p>
            </div>
            <dl className="figures">
              <div><dt>{renault.figures[0]}</dt><dd><Counter lang={t.lang} to={15000} /></dd></div>
              <div><dt>{renault.figures[1]}</dt><dd><Counter lang={t.lang} to={89} suffix={renault.percent} /></dd></div>
              <div><dt>{renault.figures[2]}</dt><dd><Counter lang={t.lang} to={50} suffix="+" /></dd></div>
            </dl>
            <h3 className="sub">{renault.stepsTitle}</h3>
            <Steps stages={renault.stages} deliverables={renault.deliverables} />
            <div className="codraft">
              <div>
                <h3 className="sub">{codraft.title}</h3>
                <p>{codraft.text}</p>
              </div>
              <Codraft t={codraft} />
            </div>
          </div>
        </section>

        <section className="section" aria-labelledby="career">
          <h2 id="career" data-reveal>{career.title}</h2>
          <div className="career">
          <figure data-reveal>
            <Image src="/img/montagne-900.webp" alt={career.photo} width={900} height={674} sizes="(max-width: 900px) 100vw, 33vw" />
          </figure>
          <ol className="timeline">
            {career.jobs.map((j) => (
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
              <p className="tl-date">{career.degree.date}</p>
              <div>
                <h3>{career.degree.title}</h3>
                <p className="tl-org">{career.degree.org}</p>
              </div>
              <div className="tl-text">
                <p>{career.degree.text}</p>
                <ul className="certs">
                  {career.certs.map(([n, label, url]) => (
                    <li key={n}><a href={url} target="_blank" rel="noreferrer">{n}</a>, {label}</li>
                  ))}
                </ul>
              </div>
            </li>
            <li>
              <p className="tl-date">{career.prep.date}</p>
              <div>
                <h3>{career.prep.title}</h3>
                <p className="tl-org">{career.prep.org}</p>
              </div>
            </li>
          </ol>
          </div>
        </section>

        <section className="rocs" aria-labelledby="rocs">
          <div className="wrap rocs-grid">
            <div>
              <h2 id="rocs" data-reveal>ROCS STUDIO</h2>
              <p className="rocs-role">{rocs.role}</p>
              <p>{rocs.pitch}</p>
              <dl>
                {rocs.points.map(([k, v]) => (
                  <div key={k}>
                    <dt>{k}</dt>
                    <dd>{v}</dd>
                  </div>
                ))}
              </dl>
              <a className="pill pill-hot" href={ROCS_URL} target="_blank" rel="noreferrer">{rocs.cta}</a>
            </div>
            <a className="shot" data-reveal href={ROCS_URL} target="_blank" rel="noreferrer">
              <Image src="/img/rocs-studio.webp" alt={rocs.alt} width={1280} height={800} sizes="(max-width: 900px) 100vw, 55vw" />
            </a>
          </div>
        </section>

        <section className="section" aria-labelledby="work">
          <div className="real-head" data-reveal>
            <h2 id="work">{works.title}</h2>
            <p>{works.text}</p>
          </div>
          <Realisations list={works.list} ui={works.ui} voice={works.voice} />
        </section>

        <section className="section" aria-labelledby="projects">
          <h2 id="projects" data-reveal>{school.title}</h2>
          <Projects projects={projects} first={FEATURED_IDS.length} ui={school.ui} />
        </section>

        <section className="section" aria-labelledby="skills">
          <h2 id="skills" data-reveal>{t.skills.title}</h2>
          <dl className="skills">
            {t.skills.rows.map(([k, v]) => (
              <div key={k}>
                <dt>{k}</dt>
                <dd>{v}</dd>
              </div>
            ))}
          </dl>
        </section>
        <div className="tools" role="img" aria-label={`${t.skills.tools}: ${tools.map((o) => o.name).join(', ')}`}>
          <ul aria-hidden="true">
            {[0, 1].map((k) => tools.map((o) => (
              <li key={o.name + k}><Image src={o.icon} alt="" width={28} height={28} loading="eager" />{o.name}</li>
            )))}
          </ul>
        </div>

        <section className="contact" aria-labelledby="contact">
          <Silk className="silk" dim={0.75} soft />
          <div className="wrap contact-grid">
            <div>
              <h2 id="contact" data-reveal>{contact.title}</h2>
              <p>{contact.text}</p>
              <ul>
                <li><a href={`mailto:${EMAIL}`}>{EMAIL}</a></li>
                <li><a href={`tel:${PHONE.replace(/\s/g, '')}`}>{PHONE}</a></li>
                <li><a href={LINKEDIN} target="_blank" rel="noreferrer">LinkedIn</a></li>
              </ul>
            </div>
            <Contact t={contact.form} privacyHref={t.footer.privacyHref} />
          </div>
        </section>
      </main>
      <Foot t={t} />
    </>
  );
}
