import { createApp } from './app.js';
import { env } from './env.js';
import { redis } from './lib/redis.js';

async function main() {
  try {
    await redis.connect();
  } catch (err) {
    console.error('[redis] could not connect — is it running? (npm run redis:up)', err);
  }

  const app = createApp();
  const server = app.listen(env.PORT, () => {
    console.log(`[server] listening on http://localhost:${env.PORT}`);
  });

  const shutdown = async (signal: string) => {
    console.log(`[server] ${signal} received, shutting down`);
    server.close();
    await redis.quit().catch(() => {});
    process.exit(0);
  };
  process.on('SIGINT', () => void shutdown('SIGINT'));
  process.on('SIGTERM', () => void shutdown('SIGTERM'));
}

void main();
