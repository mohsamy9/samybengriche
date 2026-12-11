import {useCallback, useEffect, useState, type FormEvent} from 'react';
import {Theme} from '@astryxdesign/core/theme';
import {InternationalizationProvider} from '@astryxdesign/core/i18n';
import frFR from '@astryxdesign/core/locales/fr-FR.generated.js';
import {Layout, LayoutContent, LayoutHeader, LayoutFooter, VStack, HStack} from '@astryxdesign/core/Layout';
import {Grid} from '@astryxdesign/core/Grid';
import {Heading} from '@astryxdesign/core/Heading';
import {Text} from '@astryxdesign/core/Text';
import {Button} from '@astryxdesign/core/Button';
import {Link} from '@astryxdesign/core/Link';
import {Icon} from '@astryxdesign/core/Icon';
import {ToggleButton} from '@astryxdesign/core/ToggleButton';
import {SegmentedControl, SegmentedControlItem} from '@astryxdesign/core/SegmentedControl';
import {Collapsible, CollapsibleGroup} from '@astryxdesign/core/Collapsible';
import {Dialog, DialogHeader} from '@astryxdesign/core/Dialog';
import {TextInput} from '@astryxdesign/core/TextInput';
import {TextArea} from '@astryxdesign/core/TextArea';
import {CheckboxInput} from '@astryxdesign/core/CheckboxInput';
import {
  SunIcon,
  MoonIcon,
  ChatBubbleOvalLeftIcon,
  CubeIcon,
  ArrowPathRoundedSquareIcon,
  ClockIcon,
} from '@heroicons/react/24/outline';
import {cobaltTheme} from './cobalt.js';
import {AsciiField} from './AsciiField';
import {HairlineFigure} from './HairlineFigure';
import {
  projects,
  eco,
  tools,
  codraft,
  CODRAFT_ORDER,
  SKILLS,
  STAGES,
  JOBS,
  SKILL_ROWS,
  LINKEDIN,
  type Project,
} from './content';

type Mode = 'light' | 'dark';

const NAV = [
  ['#ia', 'IA générative'],
  ['#accompagnement', 'Démarche'],
  ['#parcours', 'Parcours'],
  ['#projets', 'Réalisations'],
] as const;

function SiteHeader({mode, onMode}: {mode: Mode; onMode: (m: Mode) => void}) {
  return (
    <LayoutHeader label="En-tête" className="site-header" padding={0}>
      <HStack className="container bar" hAlign="between" vAlign="center" gap={4}>
        <Link href="#top" color="primary" weight="semibold" type="large">
          Samy Bengriche
        </Link>
        <nav aria-label="Navigation principale" className="nav">
          <ul>
            {NAV.map(([href, label]) => (
              <li key={href}>
                <Link href={href} color="secondary" weight="medium" type="supporting">
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <HStack gap={2} vAlign="center">
          <ToggleButton
            label={mode === 'dark' ? 'Passer en thème clair' : 'Passer en thème sombre'}
            isIconOnly
            isPressed={mode === 'dark'}
            onPressedChange={p => onMode(p ? 'dark' : 'light')}
            icon={<Icon icon={MoonIcon} size="sm" />}
            pressedIcon={<Icon icon={SunIcon} size="sm" />}
          />
          <Button label="Planifier un échange" variant="primary" href="#contact" />
        </HStack>
      </HStack>
    </LayoutHeader>
  );
}

function Hero() {
  return (
    <section className="hero" id="top" aria-labelledby="hero-title">
      <AsciiField />
      <Grid className="container hero-grid" columns={1}>
        <VStack className="hero-copy" gap={5}>
          <h1 id="hero-title">Je fais passer l’IA générative du pilote à l’usage quotidien dans les grandes entreprises</h1>
          <p className="lead">
            Consultant IT et IA générative indépendant à Paris. Avec Wavestone, j’ai piloté le déploiement d’outils d’IA
            auprès de 15 000 collaborateurs de Renault.
          </p>
          <HStack gap={3} wrap="wrap">
            <Button label="Planifier un échange" variant="primary" size="lg" href="#contact" />
            <Button label="Voir la démarche" variant="ghost" size="lg" href="#accompagnement" />
          </HStack>
        </VStack>
        <figure className="ledger cut" aria-labelledby="ledger-title">
          <figcaption id="ledger-title" className="ledger-head">
            <span>Déploiement Renault</span>
            <span className="ledger-meta">Wavestone, 2025 à 2026</span>
          </figcaption>
          <dl className="ledger-rows">
            <div className="ledger-row ledger-lead">
              <dt>collaborateurs accompagnés dans l’adoption d’outils d’IA</dt>
              <dd className="figure">15 000</dd>
            </div>
            <div className="ledger-row">
              <dt>taux d’adoption atteint</dt>
              <dd className="figure">89 %</dd>
            </div>
            <div className="ledger-row">
              <dt>sessions de formation, souvent devant plus de 100 personnes</dt>
              <dd className="figure">50+</dd>
            </div>
          </dl>
          <p className="ledger-foot" translate="no">
            Renault, Wavestone, Saas.group, Groupe IONIS, EPITA
          </p>
        </figure>
      </Grid>
    </section>
  );
}

const ECO_FALLBACK: Record<string, typeof CubeIcon> = {
  'Microsoft 365 Copilot': ChatBubbleOvalLeftIcon,
  'Le Chat': ChatBubbleOvalLeftIcon,
  'Mistral AI': CubeIcon,
  'Power Automate': ArrowPathRoundedSquareIcon,
  'Veille continue': ClockIcon,
};

function Codraft() {
  const [tab, setTab] = useState<'finance' | 'rh' | 'it'>('finance');
  const [assembled, setAssembled] = useState(false);
  const ex = codraft[tab];
  return (
    <Theme theme={cobaltTheme} mode="dark">
    <figure className="codraft graphite cut" aria-labelledby="codraft-title">
      <HStack className="codraft-bar" hAlign="between" vAlign="center" gap={3} wrap="wrap">
        <figcaption id="codraft-title">
          <strong>La méthode CODRAFT</strong>
          <span>Sept blocs pour écrire un prompt fiable et réutilisable</span>
        </figcaption>
        <HStack gap={2} vAlign="center" wrap="wrap">
          <SegmentedControl value={tab} onChange={v => setTab(v as typeof tab)} label="Exemple par métier">
            <SegmentedControlItem value="finance" label="Finance" />
            <SegmentedControlItem value="rh" label="RH" />
            <SegmentedControlItem value="it" label="IT" />
          </SegmentedControl>
          <ToggleButton label="Prompt assemblé" isPressed={assembled} onPressedChange={setAssembled}>
            Prompt assemblé
          </ToggleButton>
        </HStack>
      </HStack>
      {assembled ? (
        <p className="codraft-prompt">{CODRAFT_ORDER.map(b => ex[b.key]).join(' ')}</p>
      ) : (
        <ol className="codraft-blocks">
          {CODRAFT_ORDER.map(b => (
            <li key={b.key}>
              <span className="cd-letter" aria-hidden="true">
                {b.letter}
              </span>
              <span className="cd-label">{b.label}</span>
              <span className="cd-text">{ex[b.key]}</span>
            </li>
          ))}
        </ol>
      )}
    </figure>
    </Theme>
  );
}

function Ecosystem() {
  const [filter, setFilter] = useState('all');
  const count = (c: string) => eco.filter(e => e.cat === c).length;
  const shown = eco.filter(e => filter === 'all' || e.cat === filter || e.cat === 'all');
  return (
    <VStack gap={4} className="eco">
      <HStack hAlign="between" vAlign="end" gap={3} wrap="wrap">
        <h3>L’écosystème que je connais et compare pour vous</h3>
        <SegmentedControl value={filter} onChange={setFilter} label="Filtrer les outils">
          <SegmentedControlItem value="all" label={`Tous ${eco.length - 1}`} />
          <SegmentedControlItem value="assistant" label={`Assistants ${count('assistant')}`} />
          <SegmentedControlItem value="model" label={`Modèles ${count('model')}`} />
          <SegmentedControlItem value="auto" label={`Automatisation ${count('auto')}`} />
        </SegmentedControl>
      </HStack>
      <ul className="eco-wall" translate="no">
        {shown.map(e => {
          const Fallback = ECO_FALLBACK[e.name];
          return (
            <li key={e.name + e.meta}>
              <span className="eco-icon">
                {e.icon ? (
                  <img src={e.icon} alt="" width={20} height={20} loading="lazy" />
                ) : Fallback ? (
                  <Icon icon={Fallback} size="sm" />
                ) : null}
              </span>
              <span className="eco-name">{e.name}</span>
              <span className="eco-meta">{e.meta}</span>
            </li>
          );
        })}
      </ul>
    </VStack>
  );
}

function SectionHead({id, title, children}: {id: string; title: string; children: string}) {
  return (
    <Grid className="section-head" columns={1}>
      <h2 id={id}>{title}</h2>
      <p className="lead">{children}</p>
    </Grid>
  );
}

function IaSection() {
  return (
    <section className="section" id="ia" aria-labelledby="ia-title">
      <VStack className="container" gap={8}>
        <SectionHead id="ia-title" title="1. L’IA générative en entreprise, c’est mon métier">
          Je ne vends aucun outil. Je compare les assistants, les modèles et les plateformes du marché, je choisis avec
          vous ce qui sert vos équipes, puis je le déploie, le sécurise et mesure son usage.
        </SectionHead>
        <Grid className="split" columns={1}>
          <ul className="rows">
            {SKILLS.map(([t, d]) => (
              <li key={t}>
                <h3>{t}</h3>
                <p>{d}</p>
              </li>
            ))}
          </ul>
          <Codraft />
        </Grid>
        <Ecosystem />
      </VStack>
    </section>
  );
}

function StagesSection() {
  const [active, setActive] = useState(-1);
  const onRead = useCallback((t: string) => {
    const m = /(\d+)/.exec(t);
    setActive(m ? Number(m[1]) - 1 : -1);
  }, []);
  return (
    <section className="section section-tint" id="accompagnement" aria-labelledby="accompagnement-title">
      <VStack className="container" gap={8}>
        <SectionHead id="accompagnement-title" title="2. Six étapes, de la stratégie à l’usage quotidien">
          Le déploiement de l’IA générative est autant un projet de transformation qu’un projet technique. J’interviens
          sur tout le parcours ou sur les étapes où vos équipes ont besoin de renfort.
        </SectionHead>
        <Grid className="split split-stages" columns={1}>
          <VStack className="paliers-col">
            <HairlineFigure onRead={onRead} />
          </VStack>
          <ol className="stages">
            {STAGES.map((s, i) => (
              <li key={s.title} className={i === active ? 'is-active' : undefined}>
                <span className="stage-num figure">{String(i + 1).padStart(2, '0')}</span>
                <VStack gap={1}>
                  <h3>{s.title}</h3>
                  <p>{s.text}</p>
                  <p className="stage-out">
                    <span>Livrables</span> {s.out}
                  </p>
                </VStack>
              </li>
            ))}
          </ol>
        </Grid>
      </VStack>
    </section>
  );
}

function CareerSection() {
  return (
    <section className="section" id="parcours" aria-labelledby="parcours-title">
      <VStack className="container" gap={8}>
        <SectionHead id="parcours-title" title="3. Un parcours d’ingénieur, puis de consultant">
          Une formation en réseaux et sécurité, une première expérience produit chez un éditeur SaaS, puis le conseil en
          IA chez Wavestone avant de m’installer à mon compte.
        </SectionHead>
        <Grid className="split split-career" columns={1}>
          <figure
            className="career-photo"
            data-slot="parcours"
            data-alt="Samy Bengriche, de dos, bras ouverts au sommet d’un rocher face à une vallée alpine">
            <img
              src="img/montagne-900.webp"
              srcSet="img/montagne-900.webp 900w, img/montagne-1535.webp 1535w"
              sizes="(min-width: 60rem) 40vw, 100vw"
              width={900}
              height={675}
              loading="lazy"
              decoding="async"
              alt="Samy Bengriche, de dos, bras ouverts au sommet d’un rocher face à une vallée alpine"
            />
          </figure>
          <VStack className="jobs">
          <CollapsibleGroup type="multiple" hasDividers defaultValue={["job-0", "job-1"]}>
            {JOBS.map((j, i) => (
              <Collapsible
                key={j.title}
                value={`job-${i}`}
                trigger={
                  <HStack className="job-trigger" gap={4} vAlign="start">
                    <Text type="supporting" color={i === 0 ? 'accent' : 'secondary'} hasTabularNumbers>
                      {j.date}
                    </Text>
                    <VStack gap={0.5}>
                      <Heading level={3}>{j.title}</Heading>
                      <Text type="supporting" color="secondary">
                        {j.org}
                      </Text>
                    </VStack>
                  </HStack>
                }>
                <VStack className="job-body" gap={2}>
                  {j.text ? <p>{j.text}</p> : null}
                  {j.items.length ? (
                    <ul>
                      {j.items.map(it => (
                        <li key={it}>{it}</li>
                      ))}
                    </ul>
                  ) : null}
                </VStack>
              </Collapsible>
            ))}
          </CollapsibleGroup>
          </VStack>
        </Grid>
      </VStack>
    </section>
  );
}

function ToolsSection() {
  return (
    <section className="section section-tint" id="outils" aria-labelledby="outils-title">
      <VStack className="container" gap={8}>
        <SectionHead id="outils-title" title="4. Le socle technique derrière chaque déploiement">
          Ingénieur de formation, je parle le langage de la DSI : du script qui automatise un reporting à l’architecture
          réseau.
        </SectionHead>
        <Grid className="split" columns={1}>
          <ul className="tools" translate="no" aria-label="Technologies">
            {tools.map(t => (
              <li key={t.name} className="cut-sm">
                {t.icon ? <img src={t.icon} alt="" width={18} height={18} loading="lazy" /> : null}
                {t.name}
              </li>
            ))}
          </ul>
          <dl className="skill-rows">
            {SKILL_ROWS.map(([k, v]) => (
              <div key={k}>
                <dt>{k}</dt>
                <dd>{v}</dd>
              </div>
            ))}
          </dl>
        </Grid>
      </VStack>
    </section>
  );
}

function ProjectsSection() {
  const [open, setOpen] = useState<Project | null>(null);
  const [all, setAll] = useState(false);
  const list = all ? projects : projects.slice(0, 8);
  return (
    <section className="section" id="projets" aria-labelledby="projets-title">
      <VStack className="container" gap={8}>
        <SectionHead id="projets-title" title="5. Réalisations informatiques">
          Seize projets techniques, souvent menés en équipe et souvent comme coordinateur : systèmes, compilation,
          réseaux et optimisation.
        </SectionHead>
        <ol className="index" id="projectsList">
          {list.map((p, i) => (
            <li key={p.id} className={i === 0 ? 'index-lead' : undefined}>
              <button type="button" className="index-row" aria-haspopup="dialog" onClick={() => setOpen(p)}>
                <span className="index-num figure">{String(i + 1).padStart(2, '0')}</span>
                <span className="index-media">
                  <img src={p.img} alt="" width={800} height={500} loading="lazy" decoding="async" />
                </span>
                <span className="index-title">{p.title}</span>
                <span className="index-summary">{p.summary}</span>
                <span className="index-tags">{p.tags}</span>
              </button>
            </li>
          ))}
        </ol>
        <HStack>
          <ToggleButton label={all ? 'Afficher moins de projets' : 'Voir les 8 autres projets'} isPressed={all} onPressedChange={setAll}>
            {all ? 'Afficher moins de projets' : 'Voir les 8 autres projets'}
          </ToggleButton>
        </HStack>
      </VStack>
      <Dialog isOpen={open !== null} onOpenChange={o => !o && setOpen(null)} width={720} padding={5}>
        {open ? (
          <VStack gap={4}>
            <DialogHeader title={open.title} subtitle={open.summary} onOpenChange={() => setOpen(null)} />
            <img className="dialog-media" src={open.img} alt="" width={800} height={500} />
            <dl className="skill-rows">
              {open.details.map(([k, v]) => (
                <div key={k}>
                  <dt>{k}</dt>
                  <dd>{v}</dd>
                </div>
              ))}
            </dl>
            <Text type="supporting" color="secondary">
              {open.tags}
            </Text>
          </VStack>
        ) : null}
      </Dialog>
    </section>
  );
}

type Errors = Partial<Record<'name' | 'email' | 'message' | 'consent', string>>;

function ContactSection() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [company, setCompany] = useState('');
  const [message, setMessage] = useState('');
  const [consent, setConsent] = useState(false);
  const [gotcha, setGotcha] = useState('');
  const [errors, setErrors] = useState<Errors>({});
  const [sending, setSending] = useState(false);
  const [status, setStatus] = useState<{ok: boolean; text: string} | null>(null);

  const validate = (): Errors => {
    const e: Errors = {};
    if (name.trim().length < 2) e.name = 'Indiquez votre nom (2 caractères au moins)';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) e.email = 'Indiquez une adresse email valide';
    if (message.trim().length < 10) e.message = 'Décrivez votre besoin en quelques mots (10 caractères au moins)';
    if (!consent) e.consent = 'Votre accord est nécessaire pour que je vous recontacte';
    return e;
  };

  const submit = async (ev: FormEvent<HTMLFormElement>) => {
    ev.preventDefault();
    const e = validate();
    setErrors(e);
    if (Object.keys(e).length) {
      setStatus({ok: false, text: 'Vérifiez les champs signalés.'});
      return;
    }
    if (gotcha) return;
    setSending(true);
    setStatus(null);
    try {
      const res = await fetch('https://formspree.io/f/mgaongkb', {
        method: 'POST',
        headers: {Accept: 'application/json'},
        body: new FormData(ev.currentTarget),
      });
      if (!res.ok) throw new Error(String(res.status));
      window.location.href = 'thank-you.html';
    } catch {
      setStatus({ok: false, text: 'L’envoi a échoué. Réessayez, ou écrivez-moi à msbengriche@gmail.com.'});
    } finally {
      setSending(false);
    }
  };

  const err = (m?: string) => (m ? {type: 'error' as const, message: m} : undefined);

  return (
    <section className="section contact" id="contact" aria-labelledby="contact-title">
      <Grid className="container split split-contact" columns={1}>
        <VStack gap={5}>
          <h2 id="contact-title">Parlons de votre projet IA</h2>
          <p className="lead">
            Une mission, un déploiement à lancer ou une opportunité dans vos équipes : décrivez-moi votre contexte en
            quelques lignes, je vous réponds sous 48 heures ouvrées.
          </p>
          <dl className="skill-rows contact-links">
            <div>
              <dt>Email</dt>
              <dd>
                <Link href="mailto:msbengriche@gmail.com">msbengriche@gmail.com</Link>
              </dd>
            </div>
            <div>
              <dt>Téléphone</dt>
              <dd>
                <Link href="tel:+33615210300">+33 6 15 21 03 00</Link>
              </dd>
            </div>
            <div>
              <dt>LinkedIn</dt>
              <dd>
                <Link href={LINKEDIN} isExternalLink newTabLabel="(nouvel onglet)">
                  Samy Bengriche
                </Link>
              </dd>
            </div>
          </dl>
        </VStack>
        <form
          id="contactForm"
          className="form cut"
          action="https://formspree.io/f/mgaongkb"
          method="POST"
          noValidate
          onSubmit={submit}>
          <VStack gap={4}>
            <Grid columns={{minWidth: 200, max: 2, repeat: 'fit'}} gap={4}>
              <TextInput label="Nom" htmlName="name" value={name} onChange={setName} isRequired autoComplete="name" status={err(errors.name)} />
              <TextInput
                label="Email"
                type="email"
                htmlName="email"
                value={email}
                onChange={setEmail}
                isRequired
                autoComplete="email"
                inputMode="email"
                hasSpellCheck={false}
                status={err(errors.email)}
              />
            </Grid>
            <TextInput label="Entreprise" htmlName="company" value={company} onChange={setCompany} isOptional autoComplete="organization" />
            <TextArea label="Votre message" htmlName="message" value={message} onChange={setMessage} isRequired rows={5} status={err(errors.message)} />
            <CheckboxInput
              label="J’accepte que ces informations soient utilisées pour me recontacter"
              htmlName="consent"
              value={consent}
              onChange={setConsent}
              isRequired
              status={err(errors.consent)}
            />
            <p className="privacy-link">
              <Link href="privacy.html" type="supporting" hasUnderline>
                Politique de confidentialité
              </Link>
            </p>
            <label className="honeypot" aria-hidden="true">
              Ne pas remplir
              <input type="text" name="_gotcha" tabIndex={-1} autoComplete="off" value={gotcha} onChange={e => setGotcha(e.target.value)} />
            </label>
            <input type="hidden" name="_subject" value="Nouveau message depuis le portfolio" />
            <input type="hidden" name="_replyto" value={email} />
            <Button label="Envoyer le message" variant="primary" size="lg" type="submit" isLoading={sending} width="100%" />
            <p className={status?.ok === false ? 'form-status is-error' : 'form-status'} role="status" aria-live="polite">
              {status?.text ?? ''}
            </p>
          </VStack>
        </form>
      </Grid>
    </section>
  );
}

function SiteFooter() {
  return (
    <LayoutFooter className="site-footer">
      <VStack className="container" gap={6}>
        <p className="mast" translate="no">
          Samy Bengriche
        </p>
        <HStack hAlign="between" vAlign="end" gap={4} wrap="wrap">
          <p className="footer-quote">
            «&nbsp;Quand tu arrives en haut de la montagne, continue de grimper&nbsp;» <span>Proverbe tibétain</span>
          </p>
          <ul className="footer-links">
            <li>
              <Link href="terms.html" color="secondary">CGU</Link>
            </li>
            <li>
              <Link href="privacy.html" color="secondary">Confidentialité</Link>
            </li>
            <li>
              <Link href={LINKEDIN} color="secondary" isExternalLink newTabLabel="(nouvel onglet)">
                LinkedIn
              </Link>
            </li>
          </ul>
        </HStack>
        <p className="footer-legal">© 2026 Samy Bengriche, consultant indépendant à Paris</p>
      </VStack>
    </LayoutFooter>
  );
}


export default function App() {
  // The server renders light; the stored or system choice applies once mounted.
  const [mode, setMode] = useState<Mode | null>(null);
  useEffect(() => {
    let stored: string | null = null;
    try {
      stored = localStorage.getItem('theme');
    } catch {
      /* private mode */
    }
    const system = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    setMode(stored === 'dark' || stored === 'light' ? stored : system);
  }, []);
  useEffect(() => {
    if (!mode) return;
    document.documentElement.dataset.theme = mode;
    try {
      localStorage.setItem('theme', mode);
    } catch {
      /* private mode */
    }
  }, [mode]);

  return (
    <InternationalizationProvider locale="fr-FR" messages={{'fr-FR': frFR}}>
    <Theme theme={cobaltTheme} mode={mode ?? 'light'}>
      <a className="skip" href="#main">
        Aller au contenu
      </a>
      <Layout
        height="auto"
        header={<SiteHeader mode={mode ?? 'light'} onMode={setMode} />}
        content={
          <LayoutContent role="main" id="main" padding={0}>
            <Hero />
            <IaSection />
            <StagesSection />
            <CareerSection />
            <ToolsSection />
            <ProjectsSection />
            <ContactSection />
          </LayoutContent>
        }
        footer={<SiteFooter />}
      />
    </Theme>
    </InternationalizationProvider>
  );
}
