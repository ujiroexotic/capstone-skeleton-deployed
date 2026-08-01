export default function SettingsPage() {
  return (
    <main className="mx-auto flex w-full max-w-6xl flex-col gap-6 px-4 py-10 sm:px-6 lg:px-8">
      <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
        <p className="text-sm uppercase tracking-[0.3em] text-violet-600">Settings</p>
        <h1 className="mt-3 text-3xl font-semibold text-slate-900">Configuration center</h1>
        <p className="mt-3 max-w-2xl text-slate-600">
          Use this screen for account preferences, environment switches, and any
          control panel placeholders defined by the design spec.
        </p>
      </section>
      <div className="grid gap-4 md:grid-cols-2">
        <article className="rounded-2xl border border-slate-200 p-5">
          <h2 className="font-semibold text-slate-900">Appearance</h2>
          <p className="mt-2 text-sm text-slate-600">Theme, layout density, motion settings.</p>
        </article>
        <article className="rounded-2xl border border-slate-200 p-5">
          <h2 className="font-semibold text-slate-900">Environment</h2>
          <p className="mt-2 text-sm text-slate-600">Preview, staging, and production env placeholders.</p>
        </article>
      </div>
    </main>
  );
}
