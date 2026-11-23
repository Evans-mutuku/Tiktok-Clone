/**
 * Runs before every test file. Provides fake env values and mocks firebase-admin,
 * so tests never need real secrets or network access.
 */
import { generateKeyPairSync } from 'node:crypto';
import { vi } from 'vitest';

// A throwaway RSA key in the same one-line "\n"-escaped format the .env file uses.
const { privateKey } = generateKeyPairSync('rsa', { modulusLength: 2048 });
export const TEST_PRIVATE_KEY_PEM = privateKey.export({ type: 'pkcs8', format: 'pem' }).toString();

export const TEST_ENV = {
  NODE_ENV: 'test',
  PORT: '5001',
  CLIENT_URL: 'http://localhost:5173',
  DATABASE_URL: 'postgresql://test:test@localhost:5432/test',
  DIRECT_URL: 'postgresql://test:test@localhost:5432/test',
  FIREBASE_PROJECT_ID: 'test-project',
  FIREBASE_CLIENT_EMAIL: 'firebase-adminsdk-test@test-project.iam.gserviceaccount.com',
  FIREBASE_PRIVATE_KEY: `"${TEST_PRIVATE_KEY_PEM.replace(/\r?\n/g, '\\n')}"`,
  FIREBASE_STORAGE_BUCKET: 'test-project.appspot.com',
  GOOGLE_APPLICATION_CREDENTIALS: '',
} as const;

Object.assign(process.env, TEST_ENV);

export const verifyIdToken = vi.fn(async (token: string) => {
  if (token === 'valid-token') return { uid: 'firebase-uid-1', email: 'tester@example.com', name: 'Tester' };
  throw new Error('auth/argument-error');
});

vi.mock('firebase-admin/app', () => ({
  initializeApp: vi.fn(() => ({ name: '[DEFAULT]' })),
  getApps: vi.fn(() => []),
  cert: vi.fn(() => ({})),
  applicationDefault: vi.fn(() => ({})),
}));

vi.mock('firebase-admin/auth', () => ({
  getAuth: vi.fn(() => ({ verifyIdToken })),
}));

vi.mock('firebase-admin/storage', () => ({
  getStorage: vi.fn(() => ({})),
}));
