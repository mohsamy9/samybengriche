'use client';
// Formulaire envoyé à l'API du site (/api/contact), qui valide et transmet.
import {useState} from 'react';
import {EMAIL} from '@/data/contact';
import type {ContactText} from '@/data/types';

type State = {kind: 'idle' | 'sending' | 'ok' | 'error'; msg?: string};

export default function Contact({t, privacyHref}: {t: ContactText; privacyHref: string}) {
  const [st, setSt] = useState<State>({kind: 'idle'});
  const [errors, setErrors] = useState<Record<string, string>>({});

  const submit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const data = Object.fromEntries(f.entries()) as Record<string, string>;
    const err: Record<string, string> = {};
    if (!data.name?.trim()) err.name = t.errors.name;
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email ?? '')) err.email = t.errors.email;
    if ((data.message ?? '').trim().length < 10) err.message = t.errors.message;
    if (!data.consent) err.consent = t.errors.consent;
    setErrors(err);
    if (Object.keys(err).length) {
      setSt({kind: 'error', msg: t.check});
      return;
    }
    setSt({kind: 'sending'});
    try {
      const r = await fetch('/api/contact', {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify(data),
      });
      const j = await r.json().catch(() => ({}));
      if (!r.ok) throw new Error(t.api[j.error] ?? t.api.unknown);
      (e.target as HTMLFormElement).reset();
      setSt({kind: 'ok', msg: t.ok});
    } catch (x) {
      setSt({kind: 'error', msg: `${x instanceof TypeError ? t.api.unknown : (x as Error).message}. ${t.fallback} ${EMAIL}`});
    }
  };

  const field = (name: string, label: string, props: React.InputHTMLAttributes<HTMLInputElement> = {}) => (
    <div className={`field${errors[name] ? ' has-error' : ''}`}>
      <input id={name} name={name} placeholder=" " aria-invalid={!!errors[name]} aria-describedby={errors[name] ? `${name}-err` : undefined} {...props} />
      <label htmlFor={name}>{label}</label>
      {errors[name] && <span id={`${name}-err`} className="field-err">{errors[name]}</span>}
    </div>
  );

  return (
    <form className="form" onSubmit={submit} noValidate>
      {field('name', t.name, {autoComplete: 'name'})}
      {field('email', t.email, {type: 'email', autoComplete: 'email'})}
      {field('company', t.company, {autoComplete: 'organization'})}
      <div className={`field${errors.message ? ' has-error' : ''}`}>
        <textarea id="message" name="message" rows={4} placeholder=" " aria-invalid={!!errors.message} aria-describedby={errors.message ? 'message-err' : undefined} />
        <label htmlFor="message">{t.message}</label>
        {errors.message && <span id="message-err" className="field-err">{errors.message}</span>}
      </div>
      <input type="text" name="_gotcha" tabIndex={-1} autoComplete="off" className="hp" aria-hidden="true" />
      <label className={`check${errors.consent ? ' has-error' : ''}`}>
        <input type="checkbox" name="consent" value="oui" />
        <span>
          {t.consent} (<a href={privacyHref}>{t.privacy}</a>)
        </span>
      </label>
      {errors.consent && <span className="field-err">{errors.consent}</span>}
      <div className="form-foot">
        <button className="pill pill-hot pill-lg" disabled={st.kind === 'sending'}>
          {st.kind === 'sending' ? t.sending : t.send}
        </button>
        <p className={`form-status is-${st.kind}`} role="status" aria-live="polite">
          {st.msg}
        </p>
      </div>
    </form>
  );
}
