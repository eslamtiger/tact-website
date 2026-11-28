'use server';

import { db } from '@/lib/db';
import { services } from '@/lib/services';

export type LeadState = {
  status: 'idle' | 'ok' | 'error';
  /** Echo of the submitted values so the form keeps them after a validation error. */
  values?: { name: string; phone: string; service: string; problem: string };
};

const clean = (f: FormData, k: string, max: number) => String(f.get(k) ?? '').trim().slice(0, max);

/** Public diagnostic request. The only public write; stored in SQLite for the admin to read. */
export async function submitLeadAction(_prev: LeadState, formData: FormData): Promise<LeadState> {
  // Honeypot: real visitors never see or fill this field.
  if (clean(formData, 'company', 200)) return { status: 'ok' };

  const name = clean(formData, 'name', 80);
  const phone = clean(formData, 'phone', 30);
  const service = clean(formData, 'service', 40);
  const problem = clean(formData, 'problem', 300);
  const locale = clean(formData, 'locale', 2) === 'en' ? 'en' : 'ar';

  const digits = phone.replace(/[^\d٠-٩]/g, '');
  const validService = service === '' || service === 'unsure' || services.some((s) => s.id === service);
  if (name.length < 2 || digits.length < 7 || !/^[+\d٠-٩\s()-]+$/.test(phone) || !validService) {
    return { status: 'error', values: { name, phone, service, problem } };
  }

  db()
    .prepare('INSERT INTO leads (name, phone, service, problem, locale) VALUES (?,?,?,?,?)')
    .run(name, phone, service, problem, locale);
  return { status: 'ok' };
}
