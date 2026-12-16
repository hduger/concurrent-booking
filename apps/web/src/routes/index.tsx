import { createFileRoute } from '@tanstack/react-router';
import { useQuery } from '@tanstack/react-query';
import { healthQuery } from '@/lib/queries';

export const Route = createFileRoute('/')({
  component: HomePage,
});

function HomePage() {
  const { data, isPending, isError } = useQuery(healthQuery);

  return (
    <section className="space-y-6">
      <h1 className="text-3xl font-bold tracking-tight">
        Pick your seats before someone else does.
      </h1>
      <p className="text-zinc-400">
        Project skeleton is running. The card below polls <code>/api/health</code> through the Vite
        proxy, which checks the Redis connection.
      </p>

      <div className="inline-flex flex-col gap-2 rounded-xl border border-zinc-800 bg-zinc-900 p-5">
        <span className="text-sm text-zinc-400">System status</span>
        {isPending && <span>Checking…</span>}
        {isError && <span className="text-red-400">API unreachable — is the server running?</span>}
        {data && (
          <dl className="grid grid-cols-2 gap-x-6 gap-y-1 text-sm">
            <dt className="text-zinc-400">API</dt>
            <dd className={data.status === 'ok' ? 'text-emerald-400' : 'text-amber-400'}>
              {data.status}
            </dd>
            <dt className="text-zinc-400">Redis</dt>
            <dd className={data.redis === 'up' ? 'text-emerald-400' : 'text-red-400'}>
              {data.redis}
            </dd>
            <dt className="text-zinc-400">Uptime</dt>
            <dd>{data.uptimeSeconds}s</dd>
          </dl>
        )}
      </div>
    </section>
  );
}
