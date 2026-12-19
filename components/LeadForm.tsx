'use client';
import { useState } from 'react';

const F = ({ id, label, area }: { id: string; label: string; area?: boolean }) => (
  <div className="flex flex-col gap-1.5">
    <label htmlFor={id} className="text-sm font-medium text-muted">{label}</label>
    {area ? <textarea id={id} name={id} rows={3} className="field min-h-24 py-2.5" /> : <input id={id} name={id} type={id === 'phone' ? 'tel' : 'text'} required={id !== 'model' && id !== 'message'} className="field" />}
  </div>
);

export default function LeadForm({ title, fields, button }: { title?: string; fields: [string, string, boolean?][]; button: string }) {
  const [state, setState] = useState<'idle' | 'sending' | 'ok' | 'err'>('idle');
  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setState('sending');
    const body = Object.fromEntries(new FormData(e.currentTarget));
    const r = await fetch('/api/lead', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
    setState(r.ok ? 'ok' : 'err');
  }
  return (
    <form onSubmit={submit} className="card flex flex-col gap-3.5 p-[18px] hover:!border-line md:p-7">
      {title && <h2 className="text-xl font-bold">{title}</h2>}
      {fields.map(([id, label, area]) => <F key={id} id={id} label={label} area={area} />)}
      <button type="submit" disabled={state === 'sending'} className="btn w-full disabled:opacity-60">{state === 'sending' ? 'در حال ارسال…' : button}</button>
      <p role="status" aria-live="polite" className={`text-sm ${state === 'err' ? 'text-red-700' : 'text-green-800'}`}>
        {state === 'ok' && 'درخواست شما ثبت شد. کارشناس ما به‌زودی تماس می‌گیرد.'}
        {state === 'err' && 'ارسال انجام نشد. دوباره تلاش کنید یا تماس بگیرید.'}
      </p>
    </form>
  );
}
