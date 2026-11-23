import { prisma } from '../../config/prisma.js';
import type { HealthReport } from './health.schema.js';

const DB_TIMEOUT_MS = 3000;

async function checkDatabase(): Promise<HealthReport['db']> {
  const started = Date.now();
  let timer: NodeJS.Timeout | undefined;
  try {
    await Promise.race([
      prisma.$queryRaw`SELECT 1`,
      new Promise((_, reject) => {
        timer = setTimeout(() => reject(new Error('DB health check timed out')), DB_TIMEOUT_MS);
      }),
    ]);
    return { status: 'up', latencyMs: Date.now() - started };
  } catch {
    return { status: 'down', latencyMs: null };
  } finally {
    clearTimeout(timer);
  }
}

export async function getHealth(): Promise<HealthReport> {
  const db = await checkDatabase();
  return {
    status: db.status === 'up' ? 'ok' : 'degraded',
    uptimeSec: Math.round(process.uptime()),
    timestamp: new Date().toISOString(),
    db,
  };
}
