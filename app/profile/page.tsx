export default function ProfilePage() {
  return (
    <main className="mx-auto flex w-full max-w-6xl flex-col gap-6 px-4 py-10 sm:px-6 lg:px-8">
      <section className="rounded-3xl bg-gradient-to-br from-sky-500 to-indigo-700 p-6 text-white shadow-lg">
        <p className="text-sm uppercase tracking-[0.3em] text-sky-100">Profile</p>
        <h1 className="mt-3 text-3xl font-semibold">Team member card</h1>
        <p className="mt-3 max-w-2xl text-sky-50">
          This route acts as the placeholder for personal information, activity history,
          and profile details.
        </p>
      </section>
      <section className="grid gap-4 md:grid-cols-3">
        {[
          ["Name", "Alex Morgan"],
          ["Role", "Frontend Engineer"],
          ["Status", "Available"],
        ].map(([label, value]) => (
          <article key={label} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <p className="text-sm text-slate-500">{label}</p>
            <p className="mt-3 text-lg font-semibold text-slate-900">{value}</p>
          </article>
        ))}
      </section>
    </main>
  );
}
