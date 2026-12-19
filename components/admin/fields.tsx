'use client';
import { useState } from 'react';

export const Row = ({ label, hint, children }: { label: string; hint?: string; children: React.ReactNode }) => (
  <label className="flex flex-col gap-1.5"><span className="text-sm font-semibold">{label}</span>{children}{hint && <span className="text-xs leading-6 text-muted">{hint}</span>}</label>
);

/** Text input / textarea with a live character counter (for SEO title & description). */
export function Counted({ name, label, hint, defaultValue = '', max, area }: { name: string; label: string; hint?: string; defaultValue?: string; max: number; area?: boolean }) {
  const [v, setV] = useState(defaultValue);
  const over = v.length > max;
  const props = { name, value: v, onChange: (e: React.ChangeEvent<HTMLInputElement & HTMLTextAreaElement>) => setV(e.target.value), className: 'field' + (area ? ' min-h-24 py-3' : '') };
  return (
    <label className="flex flex-col gap-1.5">
      <span className="flex items-center justify-between text-sm font-semibold">{label}<span className={`text-xs font-normal ${over ? 'text-red-700' : 'text-muted'}`}>{v.length.toLocaleString('fa-IR')} / {max.toLocaleString('fa-IR')}</span></span>
      {area ? <textarea rows={3} {...props} /> : <input type="text" {...props} />}
      {hint && <span className="text-xs leading-6 text-muted">{hint}</span>}
    </label>
  );
}

/** Uploads images to /api/admin/upload and stores their URLs in a hidden input (newline-separated). */
export function ImageField({ name, label, initial, multiple }: { name: string; label: string; initial: string[]; multiple?: boolean }) {
  const [urls, setUrls] = useState<string[]>(initial);
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState('');
  async function upload(files: FileList | null) {
    if (!files?.length) return;
    setBusy(true); setErr('');
    const added: string[] = [];
    for (const f of Array.from(files)) {
      const fd = new FormData(); fd.append('file', f);
      const r = await fetch('/api/admin/upload', { method: 'POST', body: fd });
      const j = await r.json();
      if (r.ok) added.push(j.url); else setErr(j.error ?? 'آپلود ناموفق بود.');
    }
    setUrls(multiple ? [...urls, ...added] : added.slice(-1).length ? added.slice(-1) : urls);
    setBusy(false);
  }
  return (
    <div className="flex flex-col gap-2">
      <span className="text-sm font-semibold">{label}</span>
      <input type="hidden" name={name} value={urls.join('\n')} />
      <div className="flex flex-wrap gap-3">
        {urls.map((u) => (
          <div key={u} className="relative size-24 overflow-hidden rounded-xl border border-line bg-soft">
            <img src={u} alt="" className="size-full object-cover" />
            <button type="button" onClick={() => setUrls(urls.filter((x) => x !== u))} aria-label="حذف تصویر" className="absolute left-1 top-1 grid size-7 place-items-center rounded-full bg-white/90 text-sm font-bold text-red-700 shadow">×</button>
          </div>
        ))}
        <label className="grid size-24 cursor-pointer place-items-center rounded-xl border-2 border-dashed border-[#CBD2E1] text-center text-xs text-muted hover:border-gold">
          {busy ? 'در حال آپلود…' : '+ افزودن تصویر'}
          <input type="file" accept="image/jpeg,image/png,image/webp,image/gif" multiple={multiple} className="sr-only" onChange={(e) => upload(e.target.files)} />
        </label>
      </div>
      {err && <p role="alert" className="text-sm text-red-700">{err}</p>}
    </div>
  );
}

export function ConfirmButton({ children, message, className }: { children: React.ReactNode; message: string; className?: string }) {
  return <button type="submit" className={className} onClick={(e) => { if (!confirm(message)) e.preventDefault(); }}>{children}</button>;
}
