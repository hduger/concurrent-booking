# Concurrent Booking

A cinema seat booking app where many people can try to grab the same seats at once, but only one of them can book it.

| Part              | Stack                                                                    |
| ----------------- | ------------------------------------------------------------------------ |
| `apps/web`        | React 19, Vite, TypeScript, Tailwind v4, TanStack Router, TanStack Query |
| `apps/server`     | Node, Express 5, TypeScript, ioredis, zod                                |
| `packages/shared` | Types shared by both apps (`Seat`, `Showtime`, API responses)            |
| Redis             | Docker container (seat holds, locks, live updates)                       |

## Quick start

```bash
npm install
npm run redis:up      # Redis in Docker on localhost:6390
npm run dev           # API on :4100, web on :5280
```

Open http://localhost:5280. The status card should show **API ok / Redis up**.

## Scripts (run from the repo root)

| Command                           | What it does                                   |
| --------------------------------- | ---------------------------------------------- |
| `npm run dev`                     | Runs server and web together (with hot reload) |
| `npm run build`                   | Production builds of server (`tsup`) and web   |
| `npm run typecheck`               | Type checks every workspace                    |
| `npm run format`                  | Prettier over the entire repo                  |
| `npm run redis:up` / `redis:down` | Start / stop the Redis container               |
| `npm run redis:cli`               | Opens `redis-cli` inside the container         |

## Ports

These avoid the defaults (3000 / 5173 / 6379) because I have a ton of other local projects already using them.

| Service | Port | Change it in                                    |
| ------- | ---- | ----------------------------------------------- |
| Web     | 5280 | `apps/web/vite.config.ts`                       |
| API     | 4100 | `apps/server/.env` (`PORT`) + Vite proxy target |
| Redis   | 6390 | `REDIS_HOST_PORT` env var + `apps/server/.env`  |
