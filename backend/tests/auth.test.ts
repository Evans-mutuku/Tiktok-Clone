import request from 'supertest';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { prismaMock } from './prismaMock.js';

vi.mock('../src/config/prisma.js', () => ({ prisma: prismaMock }));

const { app } = await import('../src/app.js');

const dbUser = {
  id: '00000000-0000-4000-8000-0000000000aa',
  firebaseUid: 'firebase-uid-1',
  email: 'tester@example.com',
  username: null,
  displayName: 'Tester',
  bio: null,
  avatarUrl: null,
  followerCount: 0,
  followingCount: 0,
  likeCount: 0,
  createdAt: new Date(),
  updatedAt: new Date(),
};

describe('protected routes', () => {
  beforeEach(() => vi.clearAllMocks());

  it.each([
    ['post', '/api/v1/auth/sync'],
    ['get', '/api/v1/users/me'],
    ['patch', '/api/v1/users/me'],
  ] as const)('%s %s returns 401 without a token', async (method, path) => {
    const res = await request(app)[method](path);
    expect(res.status).toBe(401);
    expect(res.body).toMatchObject({ success: false, error: { code: 'UNAUTHORIZED' } });
  });

  it('returns 401 INVALID_TOKEN for a bad token', async () => {
    const res = await request(app).get('/api/v1/users/me').set('Authorization', 'Bearer not-a-real-token');
    expect(res.status).toBe(401);
    expect(res.body.error.code).toBe('INVALID_TOKEN');
  });

  it('POST /auth/sync upserts the user and flags onboarding', async () => {
    prismaMock.user.findUnique.mockResolvedValueOnce(null);
    prismaMock.user.upsert.mockResolvedValueOnce(dbUser);

    const res = await request(app).post('/api/v1/auth/sync').set('Authorization', 'Bearer valid-token');

    expect(res.status).toBe(200);
    expect(res.body.data.needsOnboarding).toBe(true);
    expect(res.body.data.user.firebaseUid).toBeUndefined();
    expect(prismaMock.user.upsert).toHaveBeenCalledWith(
      expect.objectContaining({ where: { firebaseUid: 'firebase-uid-1' } }),
    );
  });
});

describe('PATCH /users/me validation', () => {
  it('rejects an invalid username with 400 and field errors', async () => {
    prismaMock.user.findUnique.mockResolvedValueOnce(dbUser);
    const res = await request(app)
      .patch('/api/v1/users/me')
      .set('Authorization', 'Bearer valid-token')
      .send({ username: 'no spaces!' });

    expect(res.status).toBe(400);
    expect(res.body.error.code).toBe('BAD_REQUEST');
    expect(res.body.error.details.body.username).toBeDefined();
  });
});

describe('GET /users/check-username (public)', () => {
  it('returns available: true for an unused username', async () => {
    prismaMock.user.findUnique.mockResolvedValueOnce(null);
    const res = await request(app).get('/api/v1/users/check-username?username=New_User');
    expect(res.status).toBe(200);
    expect(res.body.data).toEqual({ username: 'new_user', available: true });
  });
});
