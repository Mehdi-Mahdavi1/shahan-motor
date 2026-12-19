'use client';
import { useActionState } from 'react';
import { loginAction } from '@/app/admin/actions';

export default function LoginForm() {
  const [state, action, pending] = useActionState(loginAction, undefined, '/admin/login');
  return (
    <form action={action} className="card flex w-full max-w-sm flex-col gap-4 p-6">
      <h1 className="text-xl font-extrabold">ورود به پنل مدیریت</h1>
      <label className="flex flex-col gap-1.5"><span className="text-sm font-semibold">رمز عبور</span><input type="password" name="password" required autoFocus autoComplete="current-password" dir="ltr" className="field" /></label>
      {state?.error && <p role="alert" className="text-sm text-red-700">{state.error}</p>}
      <button disabled={pending} className="btn-gold disabled:opacity-60">{pending ? 'در حال ورود…' : 'ورود'}</button>
    </form>
  );
}
