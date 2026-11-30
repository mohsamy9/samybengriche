(() => {
    'use strict';

    const root = document.documentElement;
    const $ = (sel, ctx = document) => ctx.querySelector(sel);
    const $$ = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));

    /* ---------- Entrée du hero, une seule fois ---------- */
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

    /* ---------- Lien actif ---------- */
    const navLinks = $$('.nav a[href^="#"]');
    const sections = navLinks
        .map((a) => document.getElementById(a.getAttribute('href').slice(1)))
        .filter(Boolean);

    if ('IntersectionObserver' in window && sections.length) {
        const spy = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (!entry.isIntersecting) return;
                navLinks.forEach((a) => {
                    const active = a.getAttribute('href') === '#' + entry.target.id;
                    a.classList.toggle('is-active', active);
                    if (active) a.setAttribute('aria-current', 'true');
                    else a.removeAttribute('aria-current');
                });
            });
        }, { rootMargin: '-45% 0px -50% 0px' });
        sections.forEach((s) => spy.observe(s));
    }

    /* ---------- Guide de prompts : onglets par métier ---------- */
    const prompt = $('.prompt');
    if (prompt) {
        const examples = {
            finance: {
                role: 'Tu es contrôleur de gestion dans un groupe industriel.',
                context: 'Voici le reporting mensuel des coûts de production, par site.',
                task: 'Repère les trois écarts les plus importants au budget et propose une explication pour chacun.',
                format: 'Un tableau, puis cinq lignes de synthèse pour le comité de direction.'
            },
            rh: {
                role: 'Tu es chargé de recrutement pour une direction technique.',
                context: 'Voici la fiche de poste et les notes de trois entretiens.',
                task: 'Compare les candidats sur les compétences attendues, sans juger aucun critère personnel.',
                format: 'Une grille de comparaison, puis les questions à poser au second entretien.'
            },
            it: {
                role: 'Tu es ingénieur support niveau 2.',
                context: "Voici les tickets d'incident de la semaine, exportés de l'outil de suivi.",
                task: 'Regroupe-les par cause probable et identifie ce qui pourrait être automatisé.',
                format: 'Une liste par cause, avec le nombre de tickets et une action recommandée.'
            }
        };
        const tabs = $$('[role="tab"]', prompt);
        const select = (tab, focus) => {
            const data = examples[tab.dataset.tab];
            if (!data) return;
            tabs.forEach((t) => {
                const on = t === tab;
                t.setAttribute('aria-selected', String(on));
                t.tabIndex = on ? 0 : -1;
            });
            if (focus) tab.focus();
            prompt.classList.add('is-switching');
            setTimeout(() => {
                Object.entries(data).forEach(([k, v]) => {
                    const el = $('[data-part="' + k + '"]', prompt);
                    if (el) el.textContent = v;
                });
                prompt.classList.remove('is-switching');
            }, 180);
        };
        tabs.forEach((t, i) => {
            t.addEventListener('click', () => select(t, false));
            t.addEventListener('keydown', (e) => {
                if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
                e.preventDefault();
                const next = tabs[(i + (e.key === 'ArrowRight' ? 1 : tabs.length - 1)) % tabs.length];
                select(next, true);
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
