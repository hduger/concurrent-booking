import { Redis } from 'ioredis';
import { env } from '../env.js';

export const redis = new Redis(env.REDIS_URL, {
  maxRetriesPerRequest: 3,
  lazyConnect: true,
});

redis.on('error', (err) => console.error('[redis] error:', err.message));
redis.on('ready', () => console.log('[redis] connected'));

// Pub/Sub needs its own connection: a subscribed client can't run other commands.
// Create it on demand with `redis.duplicate()` when you add live seat updates.
export const createSubscriber = () => redis.duplicate();
