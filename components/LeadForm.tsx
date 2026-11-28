'use client';

import { useActionState, useCallback, useEffect, useId, useRef, useState } from 'react';
import { submitLeadAction, type LeadState } from '@/app/[locale]/actions';
import { waHref } from '@/lib/contact';
import { WhatsAppIcon } from './WhatsAppIcon';

type Labels = Record<
  'name' | 'phone' | 'service' | 'serviceUnsure' | 'problem' | 'problemHint' | 'submit' | 'sending' | 'ok' | 'err' | 'privacy',
  string
> &
  Partial<Record<'phoneHint' | 'nextTitle' | 'next1' | 'next2' | 'next3' | 'okNext' | 'okWa', string>>;

type Opt = { id: string; label: string };
type Errs = { name?: boolean; phone?: boolean; service?: boolean };

const NEED_IDS = ['grow', 'decide', 'speed'];

/** Field-level messages. The form copy has a single combined error key, so these small strings live here. */
const MSG = {
  ar: { name: 'اكتب اسمك (حرفين على الأقل).', phone: 'اكتب رقم موبايل صحيح (7 أرقام على الأقل).', service: 'اختار خدمة من القائمة.', chose: 'اخترت:' },
  en: { name: 'Please enter your name (at least 2 characters).', phone: 'Please enter a valid phone number (at least 7 digits).', service: 'Please pick a service from the list.', chose: 'You chose:' }
} as const;

const phoneOk = (p: string) => p.replace(/[^\d٠-٩]/g, '').length >= 7 && /^[+\d٠-٩\s()-]+$/.test(p);

export function LeadForm({
  locale,
  labels,
  options,
  preselect,
  needs,
  whatsapp
}: {
  locale: string;
  labels: Labels;
  options: Opt[];
  /** A service id, or `need:<grow|decide|speed>`. Also read from ?service= and from clicks on a[data-service]. */
  preselect?: string;
  needs?: Opt[];
  /** Digits-only WhatsApp number (already validated by the server). */
  whatsapp?: string;
}) {
  const [state, action, pending] = useActionState<LeadState, FormData>(submitLeadAction, { status: 'idle' });
  const m = MSG[locale === 'en' ? 'en' : 'ar'];
  const uid = useId();
  const formRef = useRef<HTMLFormElement>(null);
  const okRef = useRef<HTMLDivElement>(null);

  const resolve = useCallback(
    (raw: string | null | undefined): { service: string; need: string } | null => {
      const v = (raw ?? '').trim();
      if (!v) return null;
      if (v.startsWith('need:')) {
        const id = v.slice(5);
        return NEED_IDS.includes(id) ? { service: 'unsure', need: id } : null;
      }
      return options.some((o) => o.id === v) ? { service: v, need: '' } : null;
    },
    [options]
  );

  const init = resolve(preselect);
  const [service, setService] = useState(state.values?.service || init?.service || 'unsure');
  const [need, setNeed] = useState(init?.need ?? '');
  // true while the current service is 'unsure' or was set by a need (a need may then update it); false once the visitor picked a service
  const needOwned = useRef(!init || !!init.need);
  const [errs, setErrs] = useState<Errs>({});

  // Preselect from ?service= and from any a[data-service] link (the click handler runs before the browser scrolls to #contact).
  useEffect(() => {
    const apply = (raw: string | null | undefined) => {
      const r = resolve(raw);
      if (r) {
        setService(r.service);
        setNeed(r.need);
        needOwned.current = !!r.need || r.service === 'unsure';
      }
    };
    const qs = new URLSearchParams(window.location.search);
    const qService = qs.get('service');
    const qNeed = qs.get('need');
    if (qService) apply(qService);
    else if (qNeed) apply(`need:${qNeed}`);
    const onNeed = (e: Event) => {
      if (needOwned.current) apply(`need:${(e as CustomEvent<string>).detail}`);
    };
    window.addEventListener('tact:need', onNeed);
    const onClick = (e: MouseEvent) => {
      const a = (e.target as Element | null)?.closest?.('a[data-service]');
      if (a) apply(a.getAttribute('data-service'));
    };
    document.addEventListener('click', onClick);
    return () => {
      document.removeEventListener('click', onClick);
      window.removeEventListener('tact:need', onNeed);
    };
  }, [resolve]);

  // Server-side validation result -> field messages, and focus the first invalid field.
  useEffect(() => {
    if (state.status === 'error') {
      setErrs(state.errors ?? {});
      requestAnimationFrame(() => formRef.current?.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus());
    }
  }, [state]);

  useEffect(() => {
    if (state.status === 'ok') okRef.current?.focus();
  }, [state.status]);

  if (state.status === 'ok') {
    const steps = [labels.next1, labels.next2, labels.next3].filter(Boolean) as string[];
    return (
      <div className="lead-ok" role="status" tabIndex={-1} ref={okRef}>
        <div className="lead-ok-head">
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path d="M5 12.5 10 17 19 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          <p>{labels.ok}</p>
        </div>
        {steps.length ? (
          <div className="lead-ok-next">
            {labels.nextTitle ? <h3>{labels.nextTitle}</h3> : null}
            <ol className="step-list">
              {steps.map((s) => (
                <li key={s}>
                  <p>{s}</p>
                </li>
              ))}
            </ol>
          </div>
        ) : null}
        {whatsapp ? (
          <div className="lead-ok-wa">
            {labels.okNext ? <p>{labels.okNext}</p> : null}
            <a className="btn wa" href={waHref(whatsapp)} target="_blank" rel="noopener noreferrer">
              <WhatsAppIcon />
              {labels.okWa}
            </a>
          </div>
        ) : null}
      </div>
    );
  }

  const v = state.values;
  const needLabel = need ? needs?.find((n) => n.id === need)?.label : undefined;
  const nameId = `${uid}-name`;
  const phoneId = `${uid}-phone`;
  const hintId = `${uid}-phone-hint`;

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    const fd = new FormData(e.currentTarget);
    const next: Errs = {
      name: String(fd.get('name') ?? '').trim().length < 2 || undefined,
      phone: !phoneOk(String(fd.get('phone') ?? '').trim()) || undefined
    };
    if (next.name || next.phone) {
      e.preventDefault();
      setErrs(next);
      e.currentTarget.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus();
      // aria-invalid is applied on the next render; focus again once it exists.
      requestAnimationFrame(() => formRef.current?.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus());
    } else {
      setErrs({});
    }
  };
  const clear = (k: keyof Errs) => () => setErrs((p) => (p[k] ? { ...p, [k]: undefined } : p));
  const anyErr = errs.name || errs.phone || errs.service;

  return (
    <form
      action={action}
      onSubmit={onSubmit}
      noValidate
      ref={formRef}
      className="lead-form"
      key={state.status === 'error' ? JSON.stringify(v) : 'fresh'}
    >
      <input type="hidden" name="locale" value={locale} />
      {need && service === 'unsure' ? <input type="hidden" name="need" value={need} /> : null}
      <div className="hp" aria-hidden="true">
        <label>
          Company
          <input name="company" tabIndex={-1} autoComplete="off" />
        </label>
      </div>
      <div className="field">
        <label htmlFor={nameId}>{labels.name}</label>
        <input
          id={nameId}
          name="name"
          defaultValue={v?.name}
          required
          minLength={2}
          maxLength={80}
          autoComplete="name"
          aria-invalid={errs.name ? true : undefined}
          aria-describedby={errs.name ? `${nameId}-err` : undefined}
          onInput={clear('name')}
        />
        {errs.name ? (
          <p className="field-err" id={`${nameId}-err`}>
            {m.name}
          </p>
        ) : null}
      </div>
      <div className="field">
        <label htmlFor={phoneId}>{labels.phone}</label>
        <input
          id={phoneId}
          name="phone"
          defaultValue={v?.phone}
          type="tel"
          required
          inputMode="tel"
          maxLength={30}
          autoComplete="tel"
          dir="ltr"
          aria-invalid={errs.phone ? true : undefined}
          aria-describedby={[labels.phoneHint ? hintId : '', errs.phone ? `${phoneId}-err` : ''].filter(Boolean).join(' ') || undefined}
          onInput={clear('phone')}
        />
        {labels.phoneHint ? (
          <p className="field-hint" id={hintId}>
            {labels.phoneHint}
          </p>
        ) : null}
        {errs.phone ? (
          <p className="field-err" id={`${phoneId}-err`}>
            {m.phone}
          </p>
        ) : null}
      </div>
      <div className="field">
        <label htmlFor={`${uid}-service`}>{labels.service}</label>
        <select
          id={`${uid}-service`}
          name="service"
          value={service}
          onChange={(e) => {
            setService(e.target.value);
            setNeed('');
            needOwned.current = e.target.value === 'unsure';
          }}
          aria-invalid={errs.service ? true : undefined}
        >
          <option value="unsure">{labels.serviceUnsure}</option>
          {options.map((o) => (
            <option key={o.id} value={o.id}>
              {o.label}
            </option>
          ))}
        </select>
        {need && service === 'unsure' && needLabel ? (
          <p className="lead-need">
            {m.chose} <b>{needLabel}</b>
          </p>
        ) : null}
        {errs.service ? <p className="field-err">{m.service}</p> : null}
      </div>
      <div className="field">
        <label htmlFor={`${uid}-problem`}>{labels.problem}</label>
        <textarea
          id={`${uid}-problem`}
          name="problem"
          rows={3}
          defaultValue={v?.problem}
          maxLength={300}
          placeholder={labels.problemHint}
        />
      </div>
      {anyErr ? (
        <p className="sr-only" role="alert">
          {[errs.name && m.name, errs.phone && m.phone, errs.service && m.service].filter(Boolean).join(' ')}
        </p>
      ) : state.status === 'error' ? (
        <p className="lead-err" role="alert" aria-live="assertive">
          {labels.err}
        </p>
      ) : null}
      <button className="btn primary block" type="submit" disabled={pending}>
        {pending ? labels.sending : labels.submit}
      </button>
      <p className="lead-fine">{labels.privacy}</p>
    </form>
  );
}
