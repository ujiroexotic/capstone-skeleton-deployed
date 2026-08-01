"use client";

import { useEffect, useState } from "react";

type HealthPayload = {
  status: string;
  service: string;
  environment: string;
  timestamp: string;
};

export default function HealthPage() {
  const [healthPayload, setHealthPayload] = useState<HealthPayload | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  useEffect(() => {
    async function load() {
      try {
        const response = await fetch("/api/health");
        if (!response.ok) {
          throw new Error("Health payload request failed");
        }
        const payload = (await response.json()) as HealthPayload;
        setHealthPayload(payload);
      } catch (error) {
        setErrorMessage(error instanceof Error ? error.message : "Unknown error");
      } finally {
        setIsLoading(false);
      }
    }

    load();
  }, []);

  return (
    <main className="mx-auto flex w-full max-w-6xl flex-col gap-6 px-4 py-10 sm:px-6 lg:px-8">
      <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
        <p className="text-sm uppercase tracking-[0.3em] text-amber-600">Health Check</p>
        <h1 className="mt-3 text-3xl font-semibold text-slate-900">Fetched runtime status</h1>
        <p className="mt-3 max-w-2xl text-slate-600">
          This route renders live fetched data from the local API route so the page remains
          build-safe and deployable.
        </p>
      </section>

      {isLoading ? (
        <section className="rounded-2xl border border-slate-200 bg-slate-50 p-5">
          <p className="text-slate-600">Loading health payload…</p>
        </section>
      ) : errorMessage ? (
        <section className="rounded-2xl border border-rose-200 bg-rose-50 p-5">
          <p className="text-rose-700">{errorMessage}</p>
        </section>
      ) : healthPayload ? (
        <section className="grid gap-4 md:grid-cols-2">
          {Object.entries(healthPayload).map(([key, value]) => (
            <article key={key} className="rounded-2xl border border-slate-200 bg-slate-50 p-5">
              <p className="text-sm text-slate-500">{key}</p>
              <p className="mt-3 text-lg font-semibold text-slate-900">{value}</p>
            </article>
          ))}
        </section>
      ) : null}
    </main>
  );
}
