'use server';

import { db } from '@/lib/db';
import { services } from '@/lib/services';

export type LeadState = {
  status: 'idle' | 'ok' | 'error';
  /** Echo of the submitted values so the form keeps them after a validation error. */
  values?: { name: string; phone: string; service: string; problem: string };
  /** Which fields failed validation (the client turns these into field-level messages). */
  errors?: { name?: boolean; phone?: boolean; service?: boolean };
};

const NEEDS = ['grow', 'decide', 'speed'];
const clean = (f: FormData, k: string, max: number) => String(f.get(k) ?? '').trim().slice(0, max);

/** Public diagnostic request. The only public write; stored in SQLite for the admin to read. */
export async function submitLeadAction(_prev: LeadState, formData: FormData): Promise<LeadState> {
  // Honeypot: real visitors never see or fill this field.
  if (clean(formData, 'company', 200)) return { status: 'ok' };

  const name = clean(formData, 'name', 80);
  const phone = clean(formData, 'phone', 30);
  let service = clean(formData, 'service', 40);
  const problem = clean(formData, 'problem', 300);
  const need = clean(formData, 'need', 10);
  const locale = clean(formData, 'locale', 2) === 'en' ? 'en' : 'ar';

  const digits = phone.replace(/[^\d٠-٩]/g, '');
  const errors = {
    name: name.length < 2,
    phone: digits.length < 7 || !/^[+\d٠-٩\s()-]+$/.test(phone),
    service: !(service === '' || service === 'unsure' || services.some((s) => s.id === service))
  };
  if (errors.name || errors.phone || errors.service) {
    return {
      status: 'error',
      values: { name, phone, service, problem },
      errors: { name: errors.name || undefined, phone: errors.phone || undefined, service: errors.service || undefined }
    };
  }

  // The visitor picked a need (not a service): keep the select on "unsure" and record the need
  // as a prefix inside the existing `problem` text, so no schema change is required.
  let storedProblem = problem;
  if ((service === '' || service === 'unsure') && NEEDS.includes(need)) {
    service = 'unsure';
    storedProblem = `[need:${need}] ${problem}`.trim();
  }

  db()
    .prepare('INSERT INTO leads (name, phone, service, problem, locale) VALUES (?,?,?,?,?)')
    .run(name, phone, service, storedProblem, locale);
  return { status: 'ok' };
}
