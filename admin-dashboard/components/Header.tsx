type HeaderProps = {
  title: string;
  description: string;
};

export function Header({ title, description }: HeaderProps) {
  return (
    <header className="card card-muted flex flex-col gap-6 px-6 py-6 lg:flex-row lg:items-center lg:justify-between">
      <div className="space-y-3">
        <p className="eyebrow">Operations overview</p>
        <div className="space-y-2">
          <h1 className="page-title">{title}</h1>
          <p className="max-w-2xl text-sm leading-6 text-slate-600">{description}</p>
        </div>
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        <div className="rounded-2xl border border-[var(--border)] bg-white px-4 py-3">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">
            Sync status
          </p>
          <p className="mt-2 text-lg font-semibold text-slate-900">Healthy</p>
          <p className="text-sm text-slate-500">Last update 3 minutes ago</p>
        </div>
        <div className="rounded-2xl bg-slate-950 px-4 py-3 text-white">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-300">
            Team focus
          </p>
          <p className="mt-2 text-lg font-semibold">Ship faster, lighter pages</p>
          <p className="text-sm text-slate-300">Server-rendered where possible</p>
        </div>
      </div>
    </header>
  );
}
