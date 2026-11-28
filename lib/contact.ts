/** Contact helpers: never show placeholder emails, only build WhatsApp links from a plausible number. */

const FAKE_TLD = /\.(example|test|invalid|localhost)$/i;

/** Returns the email only when it looks real. Placeholder domains (.example, .test, .invalid, .localhost, example.*) give undefined. */
export function realEmail(v?: string | null): string | undefined {
  const s = (v ?? '').trim();
  if (!s || !/^[^\s@]+@[^\s@]+$/.test(s)) return undefined;
  const domain = s.slice(s.lastIndexOf('@') + 1).toLowerCase();
  if (FAKE_TLD.test(domain) || domain.includes('example.')) return undefined;
  return s;
}

/** Digits only (Arabic-Indic digits converted), leading 00 dropped, 8 to 15 digits. Otherwise undefined. */
export function waNumber(v?: string | null): string | undefined {
  const ascii = (v ?? '').replace(/[٠-٩]/g, (d) => String('٠١٢٣٤٥٦٧٨٩'.indexOf(d)));
  const digits = ascii.replace(/\D/g, '').replace(/^00/, '');
  return digits.length >= 8 && digits.length <= 15 ? digits : undefined;
}

export function waHref(n: string, text?: string): string {
  return `https://wa.me/${n}${text ? `?text=${encodeURIComponent(text)}` : ''}`;
}
