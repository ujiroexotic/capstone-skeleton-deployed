export default function DashboardPage() {
  return (
    <main className="mx-auto flex w-full max-w-6xl flex-col gap-6 px-4 py-10 sm:px-6 lg:px-8">
      <section className="rounded-3xl bg-slate-900 p-6 text-white shadow-lg">
        <p className="text-sm uppercase tracking-[0.3em] text-sky-300">Dashboard</p>
        <h1 className="mt-3 text-3xl font-semibold">Overview placeholder</h1>
        <p className="mt-3 max-w-2xl text-slate-300">
          This screen is ready for the product’s main dashboard content once the
          real UI spec is added.
        </p>
      </section>
      <section className="grid gap-4 md:grid-cols-3">
        {[
          ["Weekly traffic", "1.9k"],
          ["Active users", "342"],
          ["Conversion rate", "6.8%"],
        ].map(([label, value]) => (
          <article key={label} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <p className="text-sm text-slate-500">{label}</p>
            <p className="mt-3 text-3xl font-semibold text-slate-900">{value}</p>
          </article>
        ))}
      </section>
    </main>
  );
}
