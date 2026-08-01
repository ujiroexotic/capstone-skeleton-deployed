import Link from "next/link";

const featureCards = [
  {
    title: "Dashboard",
    description: "Primary overview and KPI placeholder area.",
    href: "/dashboard",
  },
  {
    title: "Reports",
    description: "Summary and evidence views for downstream team review.",
    href: "/reports",
  },
  {
    title: "Health Check",
    description: "Live fetched status and runtime environment page.",
    href: "/health",
  },
];

export default function Home() {
  return (
    <main className="mx-auto flex w-full max-w-6xl flex-col gap-8 px-4 py-10 sm:px-6 lg:px-8">
      <section className="rounded-3xl bg-slate-900 p-8 text-white shadow-lg">
        <p className="text-sm uppercase tracking-[0.3em] text-sky-300">Foundations</p>
        <h1 className="mt-3 text-4xl font-semibold sm:text-5xl">Capstone preview-ready app shell</h1>
        <p className="mt-4 max-w-3xl text-slate-300">
          This starter is scaffolded for a live preview deployment with a routed placeholder
          screen set and a reusable top navigation.
        </p>
      </section>

      <section className="grid gap-4 md:grid-cols-3">
        {featureCards.map((card) => (
          <Link
            key={card.href}
            href={card.href}
            className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-0.5 hover:border-sky-500"
          >
            <h2 className="text-xl font-semibold text-slate-900">{card.title}</h2>
            <p className="mt-2 text-sm text-slate-600">{card.description}</p>
          </Link>
        ))}
      </section>
    </main>
  );
}
