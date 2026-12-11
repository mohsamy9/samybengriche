(() => {
    'use strict';

    const root = document.documentElement;
    const $ = (sel, ctx = document) => ctx.querySelector(sel);
    const $$ = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    /* ---------- Entrée du hero : un fondu court, une seule fois ---------- */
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

    /* ---------- Lien actif selon la section visible ---------- */
    const navLinks = $$('.nav a[href^="#"]:not(.btn)');
    const sections = navLinks
        .map((a) => document.getElementById(a.getAttribute('href').slice(1)))
        .filter(Boolean);
    let current = null;

    const setActive = (link) => {
        if (link === current) return;
        current = link;
        navLinks.forEach((a) => {
            const on = a === link;
            a.classList.toggle('is-active', on);
            if (on) a.setAttribute('aria-current', 'true');
            else a.removeAttribute('aria-current');
        });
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
        window.addEventListener('resize', spy, { passive: true });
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

        const render = (key) => {
            const data = examples[key];
            order.forEach((k) => {
                const el = $('[data-k="' + k + '"] .cd-text', blocks);
                if (el) el.textContent = data[k];
            });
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
        });

        render('finance');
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

    /* ---------- Apparitions discrètes au défilement ---------- */
    const revealGroups = [
        ['.section-head', false],
        ['.ai-skills > div', true],
        ['.codraft', false],
        ['.eco-head', false],
        ['.figures-grid .figure', true],
        ['.step', true],
        ['.job', false],
        ['.skills > div', true],
        ['#projectsList .project', true],
        ['.contact-intro', false],
        ['.form', false]
    ];
    const revealTargets = [];
    revealGroups.forEach(([sel, stagger]) => {
        $$(sel).forEach((el, i) => {
            el.setAttribute('data-reveal', '');
            el.style.setProperty('--i', stagger ? (i % 6) : 0);
            revealTargets.push(el);
        });
    });

    if ('IntersectionObserver' in window && !reduceMotion) {
        const io = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (!entry.isIntersecting) return;
                entry.target.classList.add('is-in');
                io.unobserve(entry.target);
            });
        }, { rootMargin: '0px 0px -8% 0px', threshold: 0.1 });
        revealTargets.forEach((el) => io.observe(el));
        if (projectsToggle) projectsToggle.addEventListener('click', () => {
            $$('.project-extra').forEach((el) => el.classList.add('is-in'));
        });
    } else {
        revealTargets.forEach((el) => el.classList.add('is-in'));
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
