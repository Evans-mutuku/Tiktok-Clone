import { describe, expect, it } from 'vitest';
import { formatEnvProblems, parseEnv } from '../src/config/env.js';
import { TEST_ENV, TEST_PRIVATE_KEY_PEM } from './setup.js';

describe('env validation', () => {
  it('accepts a complete config and converts \\n in the private key', () => {
    const result = parseEnv({ ...TEST_ENV });
    expect(result.success).toBe(true);
    if (!result.success) return;
    expect(result.env.firebase.mode).toBe('inline');
    if (result.env.firebase.mode === 'inline') {
      expect(result.env.firebase.privateKey).toBe(TEST_PRIVATE_KEY_PEM.replace(/\r\n/g, '\n'));
      expect(result.env.firebase.privateKey).not.toContain('\\n');
    }
    expect(result.env.CLIENT_URLS).toEqual(['http://localhost:5173']);
  });

  it('rejects a missing DATABASE_URL', () => {
    const result = parseEnv({ ...TEST_ENV, DATABASE_URL: undefined });
    expect(result.success).toBe(false);
    if (result.success) return;
    expect(result.problems.some((p) => p.startsWith('DATABASE_URL is missing'))).toBe(true);
  });

  it('treats blank values (like a fresh .env) as missing and lists every problem in one message', () => {
    const blank = Object.fromEntries(Object.keys(TEST_ENV).map((k) => [k, '']));
    const result = parseEnv(blank);
    expect(result.success).toBe(false);
    if (result.success) return;

    const message = formatEnvProblems(result.problems);
    for (const key of ['DATABASE_URL', 'DIRECT_URL', 'FIREBASE_PROJECT_ID', 'FIREBASE_CLIENT_EMAIL', 'FIREBASE_PRIVATE_KEY', 'FIREBASE_STORAGE_BUCKET']) {
      expect(message).toContain(key);
    }
    expect(message).not.toMatch(/at .*\.ts:\d+/); // no stack trace
  });

  it('accepts GOOGLE_APPLICATION_CREDENTIALS instead of the inline keys when the file exists', () => {
    const result = parseEnv({
      ...TEST_ENV,
      FIREBASE_PROJECT_ID: '',
      FIREBASE_CLIENT_EMAIL: '',
      FIREBASE_PRIVATE_KEY: '',
      GOOGLE_APPLICATION_CREDENTIALS: './package.json', // any existing file
    });
    expect(result.success).toBe(true);
  });

  it('rejects a malformed private key', () => {
    expect(parseEnv({ ...TEST_ENV, FIREBASE_PRIVATE_KEY: 'abc123' }).success).toBe(false);
  });

  it('rejects a PEM-looking but corrupted private key', () => {
    const corrupted = '-----BEGIN PRIVATE KEY-----\\nNOTREALLYAKEY\\n-----END PRIVATE KEY-----\\n';
    const result = parseEnv({ ...TEST_ENV, FIREBASE_PRIVATE_KEY: corrupted });
    expect(result.success).toBe(false);
    if (!result.success) expect(result.problems.join()).toContain('could not be parsed');
  });
});
