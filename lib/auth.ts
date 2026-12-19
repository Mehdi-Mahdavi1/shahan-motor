import { createHash, createHmac, timingSafeEqual } from 'node:crypto';
import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';

export const COOKIE = 'admin_session';
const dev = process.env.NODE_ENV !== 'production';
const secret = () => process.env.SESSION_SECRET || (dev ? 'dev-secret' : '');
const adminPass = () => process.env.ADMIN_PASSWORD || (dev ? 'admin123' : '');
const sign = (v: string) => createHmac('sha256', secret()).update(v).digest('hex');
const h = (s: string) => createHash('sha256').update(s).digest();

export const authConfigured = () => !!secret() && !!adminPass();
export const passwordOk = (p: string) => authConfigured() && timingSafeEqual(h(p), h(adminPass()));
export const makeToken = () => { const exp = String(Date.now() + 7 * 864e5); return `${exp}.${sign(exp)}`; };
export function verify(t?: string) {
  if (!t || !secret()) return false;
  const [exp, sig] = t.split('.');
  if (!exp || !sig || Number(exp) < Date.now()) return false;
  const a = Buffer.from(sig), b = Buffer.from(sign(exp));
  return a.length === b.length && timingSafeEqual(a, b);
}
export const isAdmin = async () => verify((await cookies()).get(COOKIE)?.value);
export async function requireAdmin() { if (!(await isAdmin())) redirect('/admin/login'); }
