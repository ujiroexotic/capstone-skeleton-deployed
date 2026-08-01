export default function ReportsPage() {
  return (
    <main className="mx-auto flex w-full max-w-6xl flex-col gap-6 px-4 py-10 sm:px-6 lg:px-8">
      <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
        <p className="text-sm uppercase tracking-[0.3em] text-emerald-600">Reports</p>
        <h1 className="mt-3 text-3xl font-semibold text-slate-900">Report snapshots</h1>
        <p className="mt-3 max-w-2xl text-slate-600">
          This placeholder page is reserved for generated summaries, tables, and
          deeper reporting panels.
        </p>
      </section>
      <section className="grid gap-4 md:grid-cols-2">
        <article className="rounded-2xl border border-slate-200 bg-slate-50 p-5">
          <p className="text-sm text-slate-500">This week</p>
          <p className="mt-3 text-2xl font-semibold text-slate-900">14 published items</p>
        </article>
        <article className="rounded-2xl border border-slate-200 bg-slate-50 p-5">
          <p className="text-sm text-slate-500">Needs attention</p>
          <p className="mt-3 text-2xl font-semibold text-slate-900">3 flagged records</p>
        </article>
      </section>
    </main>
  );
}
