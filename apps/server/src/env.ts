import { z } from 'zod';

// Validate environment variables once at startup so a typo fails loudly.
const EnvSchema = z.object({
  NODE_ENV: z.enum(['development', 'production', 'test']).default('development'),
  PORT: z.coerce.number().int().positive().default(4100),
  REDIS_URL: z.string().url().default('redis://localhost:6390'),
  CLIENT_ORIGIN: z.string().url().default('http://localhost:5280'),
});

export const env = EnvSchema.parse(process.env);
