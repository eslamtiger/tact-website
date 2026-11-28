'use client';

import { useActionState } from 'react';
import { submitLeadAction, type LeadState } from '@/app/[locale]/actions';

type Labels = Record<
  'name' | 'phone' | 'service' | 'serviceUnsure' | 'problem' | 'problemHint' | 'submit' | 'sending' | 'ok' | 'err' | 'privacy',
  string
>;

export function LeadForm({
  locale,
  labels,
  options,
  preselect
}: {
  locale: string;
  labels: Labels;
  options: { id: string; label: string }[];
  preselect?: string;
}) {
  const [state, action, pending] = useActionState<LeadState, FormData>(submitLeadAction, { status: 'idle' });

  if (state.status === 'ok') {
    return (
      <div className="lead-ok" role="status">
        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M5 12.5 10 17 19 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        <p>{labels.ok}</p>
      </div>
    );
  }

  const v = state.values;
  return (
    <form action={action} className="lead-form" key={state.status === 'error' ? JSON.stringify(v) : 'fresh'}>
      <input type="hidden" name="locale" value={locale} />
      <div className="hp" aria-hidden="true">
        <label>
          Company
          <input name="company" tabIndex={-1} autoComplete="off" />
        </label>
      </div>
      <label className="field">
        <span>{labels.name}</span>
        <input name="name" defaultValue={v?.name} required minLength={2} maxLength={80} autoComplete="name" />
      </label>
      <label className="field">
        <span>{labels.phone}</span>
        <input name="phone" defaultValue={v?.phone} type="tel" required inputMode="tel" maxLength={30} autoComplete="tel" dir="ltr" />
      </label>
      <label className="field">
        <span>{labels.service}</span>
        <select name="service" defaultValue={v?.service || preselect || 'unsure'}>
          <option value="unsure">{labels.serviceUnsure}</option>
          {options.map((o) => (
            <option key={o.id} value={o.id}>
              {o.label}
            </option>
          ))}
        </select>
      </label>
      <label className="field">
        <span>{labels.problem}</span>
        <input name="problem" defaultValue={v?.problem} maxLength={300} placeholder={labels.problemHint} />
      </label>
      {state.status === 'error' ? (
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
