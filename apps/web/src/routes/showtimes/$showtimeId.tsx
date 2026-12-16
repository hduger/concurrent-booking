import { createFileRoute } from '@tanstack/react-router';

// Placeholder: this is where the seat map will live.
// Later: add a `loader` that calls
//   context.queryClient.ensureQueryData(seatsQuery(params.showtimeId))
export const Route = createFileRoute('/showtimes/$showtimeId')({
  component: ShowtimePage,
});

const ROWS = ['A', 'B', 'C', 'D', 'E'];
const SEATS_PER_ROW = 10;

function ShowtimePage() {
  const { showtimeId } = Route.useParams();

  return (
    <section className="space-y-6">
      <h1 className="text-2xl font-bold">Showtime: {showtimeId}</h1>
      <div className="mx-auto h-2 w-2/3 rounded-full bg-zinc-600" title="Screen" />
      <div className="flex flex-col items-center gap-2">
        {ROWS.map((row) => (
          <div key={row} className="flex items-center gap-2">
            <span className="w-4 text-xs text-zinc-500">{row}</span>
            {Array.from({ length: SEATS_PER_ROW }, (_, i) => (
              <button
                key={i}
                type="button"
                className="size-8 rounded-md bg-emerald-600/80 text-xs hover:bg-emerald-500"
              >
                {i + 1}
              </button>
            ))}
          </div>
        ))}
      </div>
      <p className="text-center text-sm text-zinc-500">
        Static seat grid — wire it to the API by following docs/GUIDE.md.
      </p>
    </section>
  );
}
