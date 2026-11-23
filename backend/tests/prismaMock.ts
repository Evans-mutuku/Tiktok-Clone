import { vi } from 'vitest';

/** Minimal Prisma stand-in. Extend it as feature tests need more methods. */
export const prismaMock = {
  $queryRaw: vi.fn(),
  $disconnect: vi.fn(),
  user: {
    findUnique: vi.fn(),
    upsert: vi.fn(),
    update: vi.fn(),
  },
  follow: {
    findUnique: vi.fn(),
  },
};
