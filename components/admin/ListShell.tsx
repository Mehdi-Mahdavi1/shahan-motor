import Link from 'next/link';

export default function ListShell({ title, newHref, flash, q, children }: { title: string; newHref: string; flash?: string; q?: string; children: React.ReactNode }) {
  return (
    <div className="flex max-w-5xl flex-col gap-5">
      <div className="flex flex-wrap items-center justify-between gap-3"><h1 className="text-2xl font-extrabold">{title}</h1><Link href={newHref} className="btn-gold min-h-11">+ افزودن</Link></div>
      {flash && <p role="status" className="rounded-xl bg-green-50 p-3 text-sm text-green-900">{flash}</p>}
      <form className="flex gap-2"><input name="q" defaultValue={q} placeholder="جستجو…" aria-label="جستجو" className="field max-w-xs" /><button className="btn-outline min-h-12 px-5">جستجو</button></form>
      <div className="card overflow-x-auto"><table className="w-full min-w-[560px] border-collapse text-sm">{children}</table></div>
    </div>
  );
}
