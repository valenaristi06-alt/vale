import { fetchHealth } from "@/lib/api";

export default async function Home() {
  const health = await fetchHealth();

  return (
    <div className="flex flex-1 flex-col items-center justify-center bg-zinc-50 px-6 py-16 font-sans dark:bg-black">
      <main className="w-full max-w-2xl rounded-2xl border border-zinc-200 bg-white p-10 shadow-sm dark:border-zinc-800 dark:bg-zinc-950">
        <p className="text-sm font-medium uppercase tracking-wide text-zinc-500">
          Full-stack · TypeScript · Next.js
        </p>
        <h1 className="mt-3 text-3xl font-semibold tracking-tight text-zinc-950 dark:text-zinc-50">
          Proyecto <span className="text-zinc-500">vale</span>
        </h1>
        <p className="mt-4 text-lg leading-8 text-zinc-600 dark:text-zinc-400">
          Frontend con React (App Router) y backend en el mismo repo mediante
          Route Handlers en <code className="text-sm">/api</code>.
        </p>

        <section className="mt-8 rounded-xl bg-zinc-50 p-5 dark:bg-zinc-900">
          <h2 className="text-sm font-semibold text-zinc-700 dark:text-zinc-300">
            Estado del servidor
          </h2>
          <dl className="mt-3 grid gap-2 text-sm text-zinc-600 dark:text-zinc-400">
            <div className="flex justify-between gap-4">
              <dt>API</dt>
              <dd className="font-mono text-zinc-950 dark:text-zinc-100">
                /api/health
              </dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt>Servicio</dt>
              <dd className="font-mono text-zinc-950 dark:text-zinc-100">
                {health.service}
              </dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt>Estado</dt>
              <dd className="font-mono text-emerald-600 dark:text-emerald-400">
                {health.ok ? "ok" : "error"}
              </dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt>Timestamp</dt>
              <dd className="font-mono text-xs text-zinc-950 dark:text-zinc-100">
                {health.timestamp}
              </dd>
            </div>
          </dl>
        </section>

        <p className="mt-8 text-sm text-zinc-500">
          Edita{" "}
          <code className="rounded bg-zinc-100 px-1.5 py-0.5 dark:bg-zinc-800">
            src/app/page.tsx
          </code>{" "}
          y{" "}
          <code className="rounded bg-zinc-100 px-1.5 py-0.5 dark:bg-zinc-800">
            src/app/api/health/route.ts
          </code>
          .
        </p>
      </main>
    </div>
  );
}
