import type { QueryClient } from '@tanstack/react-query';
import { createRootRouteWithContext, Link, Outlet } from '@tanstack/react-router';
import { TanStackRouterDevtools } from '@tanstack/react-router-devtools';
import { ReactQueryDevtools } from '@tanstack/react-query-devtools';

interface RouterContext {
  queryClient: QueryClient;
}

export const Route = createRootRouteWithContext<RouterContext>()({
  component: RootLayout,
  notFoundComponent: () => <p className="p-8 text-zinc-400">Page not found.</p>,
});

function RootLayout() {
  return (
    <div className="min-h-dvh">
      <header className="border-b border-zinc-800">
        <nav className="mx-auto flex max-w-5xl items-center gap-6 px-4 py-4">
          <Link to="/" className="font-semibold tracking-tight">
            🎬 Concurrent Booking
          </Link>
          <Link
            to="/showtimes/$showtimeId"
            params={{ showtimeId: 'demo' }}
            className="text-sm text-zinc-400 hover:text-zinc-100"
            activeProps={{ className: 'text-zinc-100' }}
          >
            Demo showtime
          </Link>
        </nav>
      </header>
      <main className="mx-auto max-w-5xl px-4 py-8">
        <Outlet />
      </main>
      <ReactQueryDevtools buttonPosition="bottom-left" />
      <TanStackRouterDevtools position="bottom-right" />
    </div>
  );
}
