(() => {
    'use strict';

    const root = document.documentElement;
    const $ = (sel, ctx = document) => ctx.querySelector(sel);
    const $$ = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

    /* ---------- Entrée du hero : le titre se compose mot à mot ---------- */
    const heroTitle = $('.hero h1');
    if (heroTitle && !reduceMotion) {
        const words = heroTitle.textContent.trim().split(/\s+/);
        heroTitle.setAttribute('aria-label', words.join(' '));
        heroTitle.dataset.split = '';
        heroTitle.textContent = '';
        words.forEach((word, i) => {
            const outer = document.createElement('span');
            outer.className = 'w';
            outer.setAttribute('aria-hidden', 'true');
            const inner = document.createElement('span');
            inner.textContent = word;
            inner.style.setProperty('--i', i);
            outer.appendChild(inner);
            heroTitle.appendChild(outer);
            if (i < words.length - 1) heroTitle.appendChild(document.createTextNode(' '));
        });
    }
    requestAnimationFrame(() => requestAnimationFrame(() => root.classList.add('is-loaded')));

    /* ---------- Thème ---------- */
    const themeToggle = $('#themeToggle');
    if (themeToggle) {
        const isDark = () => {
            const set = root.getAttribute('data-theme');
            if (set) return set === 'dark';
            return window.matchMedia('(prefers-color-scheme: dark)').matches;
        };
        const sync = () => themeToggle.setAttribute('aria-label', isDark() ? 'Passer en thème clair' : 'Passer en thème sombre');
        sync();
        themeToggle.addEventListener('click', () => {
            const next = isDark() ? 'light' : 'dark';
            root.setAttribute('data-theme', next);
            try { localStorage.setItem('theme', next); } catch (e) {}
            sync();
        });
    }

    /* ---------- Header & menu mobile ---------- */
    const header = $('#header');
    const nav = $('#nav');
    const menuBtn = $('#menuToggle');

    const setMenu = (open) => {
        if (!nav || !menuBtn) return;
        nav.classList.toggle('is-open', open);
        menuBtn.setAttribute('aria-expanded', String(open));
        menuBtn.setAttribute('aria-label', open ? 'Fermer le menu' : 'Ouvrir le menu');
        document.body.classList.toggle('menu-open', open);
    };

    if (menuBtn) {
        menuBtn.addEventListener('click', () => setMenu(menuBtn.getAttribute('aria-expanded') !== 'true'));
        $$('a', nav).forEach((a) => a.addEventListener('click', () => setMenu(false)));
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && nav.classList.contains('is-open')) {
                setMenu(false);
                menuBtn.focus();
            }
        });
        window.matchMedia('(min-width: 821px)').addEventListener('change', (e) => { if (e.matches) setMenu(false); });
    }

    if (header) {
        const hero = document.querySelector('.hero');
        const onScroll = () => {
            const limit = hero ? hero.offsetHeight - header.offsetHeight - 8 : 8;
            header.classList.toggle('is-scrolled', window.scrollY > limit);
        };
        window.addEventListener('resize', onScroll, { passive: true });
        onScroll();
        window.addEventListener('scroll', onScroll, { passive: true });
    }

    /* ---------- Lien actif et pastille qui suit le défilement ---------- */
    const navLinks = $$('.nav a[href^="#"]:not(.btn)');
    const sections = navLinks
        .map((a) => document.getElementById(a.getAttribute('href').slice(1)))
        .filter(Boolean);
    const navList = $('.nav ul');
    let pill = null;
    if (navList) {
        pill = document.createElement('span');
        pill.className = 'nav-pill';
        pill.setAttribute('aria-hidden', 'true');
        navList.prepend(pill);
    }
    let current = null;

    const movePill = (link) => {
        if (!pill) return;
        if (!link) { pill.classList.remove('is-on'); return; }
        const listBox = navList.getBoundingClientRect();
        const box = link.getBoundingClientRect();
        pill.style.width = box.width + 'px';
        pill.style.transform = 'translateX(' + (box.left - listBox.left) + 'px)';
        pill.classList.add('is-on');
    };

    const setActive = (link) => {
        if (link === current) return;
        current = link;
        navLinks.forEach((a) => {
            const on = a === link;
            a.classList.toggle('is-active', on);
            if (on) a.setAttribute('aria-current', 'true');
            else a.removeAttribute('aria-current');
        });
        movePill(link);
    };

    const spy = () => {
        const line = window.innerHeight * 0.4;
        let found = null;
        sections.forEach((sec, i) => {
            const r = sec.getBoundingClientRect();
            if (r.top <= line && r.bottom > line) found = navLinks[i];
        });
        setActive(found);
    };

    if (sections.length) {
        let ticking = false;
        window.addEventListener('scroll', () => {
            if (ticking) return;
            ticking = true;
            requestAnimationFrame(() => { spy(); ticking = false; });
        }, { passive: true });
        window.addEventListener('resize', () => { movePill(current); spy(); }, { passive: true });
        if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => movePill(current));
        spy();
    }

    /* ---------- Méthode CODRAFT : exemples par métier ---------- */
    const codraft = $('#codraft');
    if (codraft) {
        const examples = {
            finance: {
                context: 'Le groupe clôture ses comptes du mois. Le reporting des coûts de production par site est joint.',
                objective: 'Identifier les trois écarts au budget les plus importants et leurs causes probables.',
                destination: 'Le comité de direction, qui lira la synthèse en deux minutes avant sa réunion.',
                role: 'Tu es contrôleur de gestion senior dans un groupe industriel.',
                action: 'Analyse les écarts site par site, classe-les par impact, puis propose une explication pour chacun.',
                format: 'Un tableau des trois écarts, suivi de cinq lignes de synthèse.',
                tone: 'Factuel et concis, sans jargon comptable.'
            },
            rh: {
                context: 'Trois candidats ont passé un premier entretien pour un poste de chef de projet IT. La fiche de poste et les notes sont jointes.',
                objective: 'Préparer la décision sur les candidats à revoir en second entretien.',
                destination: 'La responsable du recrutement et le manager du poste.',
                role: 'Tu es chargé de recrutement pour une direction technique.',
                action: 'Compare les candidats sur les compétences de la fiche de poste uniquement, sans aucun critère personnel.',
                format: 'Une grille de comparaison, puis trois questions à poser à chaque candidat retenu.',
                tone: 'Neutre et bienveillant.'
            },
            it: {
                context: "L'export des 240 tickets d'incident de la semaine, issus de l'outil de suivi, est joint.",
                objective: 'Repérer les causes récurrentes et ce qui peut être automatisé.',
                destination: 'Le responsable du support, qui arbitre le plan d’action du mois.',
                role: 'Tu es ingénieur support de niveau 2.',
                action: 'Regroupe les tickets par cause probable, compte-les et propose une action pour chaque groupe.',
                format: 'Une liste par cause, avec le nombre de tickets et l’action recommandée.',
                tone: 'Technique et direct.'
            }
        };
        const order = ['context', 'objective', 'destination', 'role', 'action', 'format', 'tone'];
        const letters = { context: 'C', objective: 'O', destination: 'D', role: 'R', action: 'A', format: 'F', tone: 'T' };
        const labels = { context: 'Contexte', objective: 'Objectif', destination: 'Destination', role: 'Rôle', action: 'Action', format: 'Format', tone: 'Tonalité' };
        const panel = $('#codraft-panel', codraft);
        const blocks = $('.codraft-blocks', codraft);
        const assembled = $('.codraft-assembled', codraft);
        const promptEl = $('.cd-prompt', codraft);
        const viewBtn = $('#codraftView', codraft);
        const tabs = $$('[role="tab"]', codraft);

        const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        let typingTimer = null;
        const typePrompt = () => {
            if (reduced) return;
            clearTimeout(typingTimer);
            const segs = $$('.cd-seg', promptEl);
            const texts = segs.map((seg) => seg.firstChild.textContent);
            segs.forEach((seg) => { seg.firstChild.textContent = ''; seg.style.visibility = 'hidden'; });
            promptEl.classList.add('is-typing');
            let si = 0;
            let ci = 0;
            const step = () => {
                if (si >= segs.length) { promptEl.classList.remove('is-typing'); return; }
                const seg = segs[si];
                seg.style.visibility = '';
                ci += 3;
                seg.firstChild.textContent = texts[si].slice(0, ci);
                if (ci >= texts[si].length) { si += 1; ci = 0; }
                typingTimer = setTimeout(step, 14);
            };
            step();
        };

        const cascade = () => {
            if (reduced) return;
            $$('li', blocks).forEach((li, i) => {
                li.classList.remove('cd-in');
                li.style.setProperty('--i', i);
                void li.offsetWidth;
                li.classList.add('cd-in');
            });
        };

        const render = (key) => {
            const data = examples[key];
            order.forEach((k) => {
                const el = $('[data-k="' + k + '"] .cd-text', blocks);
                if (el) el.textContent = data[k];
            });
            cascade();
            promptEl.textContent = '';
            order.forEach((k, i) => {
                const seg = document.createElement('span');
                seg.className = 'cd-seg';
                seg.title = labels[k];
                seg.textContent = data[k];
                const sup = document.createElement('sup');
                sup.textContent = letters[k];
                sup.setAttribute('aria-hidden', 'true');
                seg.appendChild(sup);
                promptEl.appendChild(seg);
                if (i < order.length - 1) promptEl.appendChild(document.createTextNode(' '));
            });
            if (!assembled.hidden) typePrompt();
        };

        const select = (tab, focus) => {
            tabs.forEach((t) => {
                const on = t === tab;
                t.setAttribute('aria-selected', String(on));
                t.tabIndex = on ? 0 : -1;
            });
            panel.setAttribute('aria-labelledby', tab.id);
            if (focus) tab.focus();
            codraft.classList.add('is-switching');
            setTimeout(() => { render(tab.dataset.tab); codraft.classList.remove('is-switching'); }, 160);
        };

        tabs.forEach((t, i) => {
            t.addEventListener('click', () => select(t, false));
            t.addEventListener('keydown', (e) => {
                if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
                e.preventDefault();
                select(tabs[(i + (e.key === 'ArrowRight' ? 1 : tabs.length - 1)) % tabs.length], true);
            });
        });

        viewBtn.addEventListener('click', () => {
            const on = viewBtn.getAttribute('aria-pressed') !== 'true';
            viewBtn.setAttribute('aria-pressed', String(on));
            viewBtn.textContent = on ? 'Voir les sept blocs' : 'Voir le prompt assemblé';
            blocks.hidden = on;
            assembled.hidden = !on;
            if (on) typePrompt(); else cascade();
        });

        render('finance');

        // Les onglets défilent seuls tant que le visiteur n'a pas interagi
        tabs.forEach((t) => {
            const bar = document.createElement('span');
            bar.className = 'seg-timer';
            bar.setAttribute('aria-hidden', 'true');
            t.appendChild(bar);
        });
        if (!reduced && 'IntersectionObserver' in window) {
            const CYCLE = 7000;
            codraft.style.setProperty('--cycle', CYCLE + 'ms');
            let auto = null;
            let stopped = false;
            const stopAuto = () => { clearInterval(auto); auto = null; codraft.classList.remove('is-auto'); };
            const startAuto = () => {
                if (auto || stopped) return;
                codraft.classList.add('is-auto');
                auto = setInterval(() => {
                    const i = tabs.findIndex((t) => t.getAttribute('aria-selected') === 'true');
                    codraft.classList.remove('is-auto');
                    select(tabs[(i + 1) % tabs.length], false);
                    void codraft.offsetWidth;
                    codraft.classList.add('is-auto');
                }, CYCLE);
            };
            ['pointerdown', 'keydown', 'focusin'].forEach((ev) => codraft.addEventListener(ev, () => { stopped = true; stopAuto(); }));
            new IntersectionObserver((entries) => {
                entries.forEach((e) => (e.isIntersecting ? startAuto() : stopAuto()));
            }, { threshold: 0.45 }).observe(codraft);
        }
    }

    /* ---------- Écosystème IA : filtre par famille ---------- */
    const ecoFilter = $('.eco-filter');
    if (ecoFilter) {
        const buttons = $$('button', ecoFilter);
        const tiles = $$('.eco-wall li');
        buttons.forEach((btn) => {
            btn.addEventListener('click', () => {
                const f = btn.dataset.filter;
                buttons.forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
                tiles.forEach((li) => li.classList.toggle('is-dim', f !== 'all' && li.dataset.cat !== f && li.dataset.cat !== 'all'));
            });
        });
    }

    /* ---------- Projets : 8 visibles, le reste à la demande ---------- */
    const projectsToggle = $('#projectsToggle');
    const projectsList = $('#projectsList');
    if (projectsToggle && projectsList) {
        projectsToggle.addEventListener('click', () => {
            const open = projectsList.classList.toggle('is-expanded');
            projectsToggle.setAttribute('aria-expanded', String(open));
            projectsToggle.textContent = open ? 'Afficher moins de projets' : 'Voir les 8 autres projets';
            if (open) {
                const first = $('.project-extra .project-open', projectsList);
                if (first) first.focus({ preventScroll: true });
            } else {
                projectsList.scrollIntoView({ block: 'start' });
            }
        });
    }

    /* ---------- Modale projets ---------- */
    const modal = $('#projectModal');
    if (modal && typeof modal.showModal === 'function') {
        const mImg = $('#modalImage', modal);
        const mTitle = $('#modalTitle', modal);
        const mContent = $('#modalContent', modal);
        const mTags = $('#modalTags', modal);
        let lastTrigger = null;

        const openProject = (card, trigger) => {
            mImg.src = $('img', card).src;
            mTitle.textContent = $('.project-title', card).textContent;
            mContent.innerHTML = $('.project-more', card).innerHTML;
            mTags.innerHTML = $('.project-tags', card).innerHTML;
            lastTrigger = trigger;
            modal.showModal();
            modal.scrollTop = 0;
            document.body.classList.add('modal-open');
        };

        $$('.project').forEach((card) => {
            const btn = $('.project-open', card);
            btn.addEventListener('click', () => openProject(card, btn));
        });

        $('.modal-close', modal).addEventListener('click', () => modal.close());
        modal.addEventListener('click', (e) => { if (e.target === modal) modal.close(); });
        modal.addEventListener('close', () => {
            document.body.classList.remove('modal-open');
            if (lastTrigger) lastTrigger.focus();
        });
    } else {
        // Navigateurs sans <dialog> : afficher le détail directement dans la carte
        $$('.project-more').forEach((el) => { el.hidden = false; el.classList.add('project-more-inline'); });
    }

    /* ---------- Mouvement lié au défilement ---------- */
    const progressBar = $('.scroll-progress');
    const heroSection = $('.hero');
    const heroBg = $('.hero-bg');
    const heroInner = $('.hero-inner');
    const scrollCue = $('.scroll-cue');
    const jobs = $$('.job');
    const wideHero = window.matchMedia('(min-width: 1101px)');

    const onScrollMotion = () => {
        const y = window.scrollY;
        const max = document.documentElement.scrollHeight - window.innerHeight;
        if (progressBar) progressBar.style.setProperty('--progress', max > 0 ? (y / max).toFixed(4) : 0);
        if (scrollCue && y > 40) scrollCue.classList.add('is-gone');
        if (!reduceMotion && heroSection && wideHero.matches) {
            const h = heroSection.offsetHeight;
            if (y < h) {
                const r = y / h;
                if (heroBg) heroBg.style.setProperty('--parallax', (y * 0.35).toFixed(1) + 'px');
                if (heroInner) {
                    heroInner.style.transform = 'translateY(' + (y * -0.12).toFixed(1) + 'px)';
                    heroInner.style.opacity = String(Math.max(0, 1 - r * 1.4).toFixed(3));
                }
            }
        } else if (heroInner) {
            heroInner.style.transform = '';
            heroInner.style.opacity = '';
        }
        const line = window.innerHeight * 0.62;
        jobs.forEach((job) => job.classList.toggle('is-reached', job.getBoundingClientRect().top < line));
    };
    let motionTicking = false;
    window.addEventListener('scroll', () => {
        if (motionTicking) return;
        motionTicking = true;
        requestAnimationFrame(() => { onScrollMotion(); motionTicking = false; });
    }, { passive: true });
    window.addEventListener('resize', onScrollMotion, { passive: true });
    onScrollMotion();

    /* ---------- Apparitions en cascade ---------- */
    const revealGroups = [
        ['.section-head', null],
        ['.ai-skills > div', 'stagger'],
        ['.codraft', 'scale'],
        ['.eco-head', null],
        ['.eco-wall li', 'stagger'],
        ['.figures-title', null],
        ['.figures-grid .figure', 'stagger'],
        ['.steps', 'fade'],
        ['.step', 'stagger'],
        ['.job', 'stagger'],
        ['.marquee', 'fade'],
        ['.skills > div', 'stagger'],
        ['#projectsList .project', 'stagger'],
        ['.contact-intro', null],
        ['.form', 'scale'],
        ['.logos-inner', 'fade']
    ];
    const revealTargets = [];
    revealGroups.forEach(([sel, mode]) => {
        $$(sel).forEach((el, i) => {
            el.setAttribute('data-reveal', mode === 'scale' || mode === 'fade' ? mode : '');
            el.style.setProperty('--i', mode === 'stagger' ? (i % 6) : 0);
            revealTargets.push(el);
        });
    });
    $$('.step').forEach((el, i) => el.style.setProperty('--i', i));

    const countUp = (el) => {
        const target = Number(el.dataset.count);
        const suffix = el.dataset.suffix ? el.dataset.suffix.replace('&#8239;', ' ') : '';
        const fmt = (n) => (n >= 1000 ? Math.round(n).toLocaleString('fr-FR').replace(/\s/g, ' ') : String(Math.round(n))) + suffix;
        if (reduceMotion) { el.textContent = fmt(target); return; }
        const t0 = performance.now();
        const dur = 1600;
        const tick = (now) => {
            const p = Math.min(1, (now - t0) / dur);
            el.textContent = fmt(target * (1 - Math.pow(1 - p, 4)));
            if (p < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
    };

    if ('IntersectionObserver' in window && !reduceMotion) {
        const io = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (!entry.isIntersecting) return;
                entry.target.classList.add('is-in');
                $$('[data-count]', entry.target).forEach(countUp);
                io.unobserve(entry.target);
            });
        }, { rootMargin: '0px 0px -12% 0px', threshold: 0.12 });
        revealTargets.forEach((el) => io.observe(el));
        // Les réalisations dépliées apparaissent aussi en cascade
        if (projectsToggle) projectsToggle.addEventListener('click', () => {
            $$('.project-extra').forEach((el, i) => {
                el.classList.remove('is-in');
                el.style.setProperty('--i', i % 4);
                requestAnimationFrame(() => el.classList.add('is-in'));
            });
        });
    } else {
        revealTargets.forEach((el) => el.classList.add('is-in'));
    }

    /* ---------- Pointeur : halo, aimant, images ---------- */
    if (finePointer && !reduceMotion) {
        $$('.eco-wall li').forEach((li) => {
            li.addEventListener('pointermove', (e) => {
                const r = li.getBoundingClientRect();
                li.style.setProperty('--mx', (e.clientX - r.left) + 'px');
                li.style.setProperty('--my', (e.clientY - r.top) + 'px');
            });
        });

        $$('.hero-actions .btn-primary, .contact .btn-primary').forEach((btn) => {
            btn.classList.add('btn-magnet');
            btn.addEventListener('pointermove', (e) => {
                const r = btn.getBoundingClientRect();
                const x = (e.clientX - r.left - r.width / 2) * 0.18;
                const y = (e.clientY - r.top - r.height / 2) * 0.3;
                btn.style.transform = 'translate(' + x.toFixed(1) + 'px,' + y.toFixed(1) + 'px)';
            });
            btn.addEventListener('pointerleave', () => { btn.style.transform = ''; });
        });

        $$('.project-open').forEach((card) => {
            const img = $('.project-media img', card);
            if (!img) return;
            card.addEventListener('pointermove', (e) => {
                const r = card.getBoundingClientRect();
                const x = ((e.clientX - r.left) / r.width - 0.5) * -10;
                const y = ((e.clientY - r.top) / r.height - 0.5) * -8;
                img.style.transform = 'scale(1.06) translate(' + x.toFixed(1) + 'px,' + y.toFixed(1) + 'px)';
            });
            card.addEventListener('pointerleave', () => { img.style.transform = ''; });
        });
    }

    /* ---------- Année ---------- */
    const year = $('#year');
    if (year) year.textContent = String(new Date().getFullYear());

    /* ---------- Formulaire (Formspree) ---------- */
    const form = $('#contactForm');
    if (!form) return;

    const fields = {
        name: { el: $('#name'), check: (v) => v.trim().length >= 2, msg: 'Indiquez votre nom, au moins 2 caractères' },
        email: { el: $('#email'), check: (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim()), msg: 'Adresse email invalide : vérifiez le format, par exemple nom@entreprise.fr' },
        message: { el: $('#message'), check: (v) => v.trim().length >= 10, msg: 'Décrivez votre besoin en au moins 10 caractères' }
    };
    const consent = $('#consent');
    const submitBtn = $('#submitBtn');
    const status = $('#formStatus');

    const setError = (id, el, msg) => {
        const out = $('#error-' + id);
        if (out) out.textContent = msg || '';
        if (el) {
            el.classList.toggle('is-invalid', Boolean(msg));
            el.setAttribute('aria-invalid', msg ? 'true' : 'false');
        }
    };

    const validate = () => {
        let firstInvalid = null;
        Object.entries(fields).forEach(([id, f]) => {
            const ok = f.check(f.el.value);
            setError(id, f.el, ok ? '' : f.msg);
            if (!ok && !firstInvalid) firstInvalid = f.el;
        });
        if (!consent.checked) {
            setError('consent', null, 'Cochez cette case pour que je puisse vous répondre');
            if (!firstInvalid) firstInvalid = consent;
        } else {
            setError('consent', null, '');
        }
        if (firstInvalid) firstInvalid.focus();
        return !firstInvalid;
    };

    Object.entries(fields).forEach(([id, f]) => {
        f.el.addEventListener('input', () => {
            if (f.el.classList.contains('is-invalid') && f.check(f.el.value)) setError(id, f.el, '');
        });
    });
    consent.addEventListener('change', () => { if (consent.checked) setError('consent', null, ''); });

    form.addEventListener('submit', async (e) => {
        e.preventDefault();
        status.textContent = '';
        status.className = 'form-status';

        if ($('#website').value !== '') return;
        if (!validate()) return;

        $('#replyto-hidden').value = fields.email.el.value.trim();
        submitBtn.classList.add('is-loading');
        const btnLabel = $('.btn-label', submitBtn);
        if (btnLabel) btnLabel.textContent = 'Envoi…';
        submitBtn.disabled = true;

        try {
            const data = new FormData(form);
            data.delete('consent');
            const res = await fetch(form.action, {
                method: 'POST',
                body: data,
                headers: { Accept: 'application/json' }
            });
            if (!res.ok) {
                const body = await res.json().catch(() => ({}));
                throw new Error(body.errors ? body.errors.map((x) => x.message).join(', ') : 'Une erreur est survenue, veuillez réessayer');
            }
            status.textContent = 'Message envoyé, merci';
            status.classList.add('is-ok');
            form.reset();
            window.location.href = 'thank-you.html';
        } catch (err) {
            status.textContent = (err && err.message) || 'Erreur réseau : réessayez plus tard ou écrivez-moi directement par email';
            status.classList.add('is-error');
            submitBtn.classList.remove('is-loading');
            if (btnLabel) btnLabel.textContent = 'Envoyer le message';
            submitBtn.disabled = false;
        }
    });
})();
