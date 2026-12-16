import { Router } from 'express';
import type { HealthResponse } from '@booking/shared';
import { redis } from '../lib/redis.js';

export const healthRouter = Router();

healthRouter.get('/', async (_req, res) => {
  let redisStatus: HealthResponse['redis'] = 'down';
  try {
    redisStatus = (await redis.ping()) === 'PONG' ? 'up' : 'down';
  } catch {
    redisStatus = 'down';
  }

  const body: HealthResponse = {
    status: redisStatus === 'up' ? 'ok' : 'degraded',
    redis: redisStatus,
    uptimeSeconds: Math.round(process.uptime()),
  };
  res.status(redisStatus === 'up' ? 200 : 503).json(body);
});
