import { z } from 'zod';

export const healthResponseSchema = z.object({
  status: z.enum(['ok', 'degraded']),
  uptimeSec: z.number(),
  timestamp: z.string(),
  db: z.object({ status: z.enum(['up', 'down']), latencyMs: z.number().nullable() }),
});

export type HealthReport = z.infer<typeof healthResponseSchema>;
