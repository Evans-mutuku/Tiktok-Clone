import request from 'supertest';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { prismaMock } from './prismaMock.js';

vi.mock('../src/config/prisma.js', () => ({ prisma: prismaMock }));

const { app } = await import('../src/app.js');

describe('GET /api/v1/health', () => {
  beforeEach(() => vi.clearAllMocks());

  it('returns 200 with uptime and db status when the DB is reachable', async () => {
    prismaMock.$queryRaw.mockResolvedValueOnce([{ '?column?': 1 }]);

    const res = await request(app).get('/api/v1/health');

    expect(res.status).toBe(200);
    expect(res.body.success).toBe(true);
    expect(res.body.data).toMatchObject({ status: 'ok', db: { status: 'up' } });
    expect(typeof res.body.data.uptimeSec).toBe('number');
    expect(prismaMock.$queryRaw).toHaveBeenCalledOnce();
  });

  it('returns 503 when the DB is down', async () => {
    prismaMock.$queryRaw.mockRejectedValueOnce(new Error('connection refused'));

    const res = await request(app).get('/api/v1/health');

    expect(res.status).toBe(503);
    expect(res.body).toMatchObject({ success: false, error: { code: 'SERVICE_UNAVAILABLE' } });
  });
});

describe('unknown routes', () => {
  it('returns 404 in the standard error shape', async () => {
    const res = await request(app).get('/api/v1/does-not-exist');
    expect(res.status).toBe(404);
    expect(res.body).toEqual({
      success: false,
      error: { code: 'ROUTE_NOT_FOUND', message: 'Route GET /api/v1/does-not-exist not found' },
    });
  });
});
