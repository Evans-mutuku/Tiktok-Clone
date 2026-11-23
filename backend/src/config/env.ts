import { createPrivateKey } from 'node:crypto';
import { existsSync } from 'node:fs';
import { resolve } from 'node:path';
import { z } from 'zod';

/**
 * Load backend/.env into process.env using Node's built-in loader (real env vars always win).
 * Skipped in tests so the suite never depends on your local secrets.
 */
if (process.env.NODE_ENV !== 'test' && existsSync('.env')) {
  process.loadEnvFile('.env');
}

/** Where to find each value. Shown next to the error so the fix is obvious. */
const HINTS: Record<string, string> = {
  NODE_ENV: 'one of: development | production | test',
  PORT: 'a port number, e.g. 5000',
  CLIENT_URL: 'comma-separated frontend origins, e.g. http://localhost:5173',
  DATABASE_URL: 'pooled Postgres URL (Neon/Supabase "Connect" dialog), starts with postgresql://',
  DIRECT_URL: 'direct (non-pooled) Postgres URL for migrations, starts with postgresql://',
  FIREBASE_PROJECT_ID: 'Firebase Console > Project settings > Service accounts > Generate new private key > "project_id"',
  FIREBASE_CLIENT_EMAIL: 'same service-account JSON > "client_email"',
  FIREBASE_PRIVATE_KEY: 'same JSON > "private_key", on one line in double quotes, keep the \\n sequences',
  FIREBASE_STORAGE_BUCKET: 'Firebase Console > Storage > bucket name without gs://',
  GOOGLE_APPLICATION_CREDENTIALS: 'path to the downloaded service-account JSON file',
};

const blankToUndefined = (v: unknown) => (typeof v === 'string' && v.trim() === '' ? undefined : v);

const requiredString = () =>
  z.preprocess(
    blankToUndefined,
    z.string({ error: (iss) => (iss.input === undefined ? 'is missing' : 'must be a string') }).trim(),
  );

const optionalString = () => z.preprocess(blankToUndefined, z.string().trim().optional());

const postgresUrl = () =>
  requiredString()
    .refine((v) => /^postgres(ql)?:\/\//.test(v), {
      message: 'must start with postgresql:// or postgres://',
    })
    .refine((v) => !/@host(:\d+)?\//.test(v), {
      message: 'is still the example placeholder (user:password@host). Paste your real connection string',
    });

/** Turns literal "\n" sequences from .env into real newlines and strips stray wrapping quotes. */
export function normalizePrivateKey(key: string): string {
  return key.replace(/^["']|["']$/g, '').replace(/\\n/g, '\n');
}

type Issue = { path: PropertyKey[]; message: string };

const envSchema = z
  .object({
    NODE_ENV: z.preprocess(blankToUndefined, z.enum(['development', 'production', 'test']).default('development')),
    PORT: z.preprocess(blankToUndefined, z.coerce.number().int().min(1).max(65535).default(5000)),
    CLIENT_URL: z.preprocess(blankToUndefined, z.string().default('http://localhost:5173')),
    DATABASE_URL: postgresUrl(),
    DIRECT_URL: postgresUrl(),
    FIREBASE_PROJECT_ID: optionalString(),
    FIREBASE_CLIENT_EMAIL: optionalString(),
    FIREBASE_PRIVATE_KEY: optionalString(),
    GOOGLE_APPLICATION_CREDENTIALS: optionalString(),
    FIREBASE_STORAGE_BUCKET: requiredString().transform((v) => v.replace(/^gs:\/\//, '').replace(/\/+$/, '')),
  })
  .transform((env) => {
    const firebase = env.GOOGLE_APPLICATION_CREDENTIALS
      ? ({ mode: 'file', credentialsPath: resolve(env.GOOGLE_APPLICATION_CREDENTIALS) } as const)
      : ({
          mode: 'inline',
          projectId: env.FIREBASE_PROJECT_ID ?? '',
          clientEmail: env.FIREBASE_CLIENT_EMAIL ?? '',
          privateKey: normalizePrivateKey(env.FIREBASE_PRIVATE_KEY ?? ''),
        } as const);

    return {
      NODE_ENV: env.NODE_ENV,
      PORT: env.PORT,
      CLIENT_URLS: env.CLIENT_URL.split(',')
        .map((s) => s.trim().replace(/\/+$/, ''))
        .filter(Boolean),
      DATABASE_URL: env.DATABASE_URL,
      DIRECT_URL: env.DIRECT_URL,
      FIREBASE_STORAGE_BUCKET: env.FIREBASE_STORAGE_BUCKET,
      firebase,
      isProd: env.NODE_ENV === 'production',
      isDev: env.NODE_ENV === 'development',
      isTest: env.NODE_ENV === 'test',
    };
  });

/**
 * Cross-field checks. Kept outside the zod object on purpose: zod skips refinements when a base field
 * fails, but we want EVERY problem listed in one pass (a fresh .env should show all missing values at once).
 */
function crossFieldIssues(source: Record<string, string | undefined>): Issue[] {
  const issues: Issue[] = [];
  const add = (key: string, message: string) => issues.push({ path: [key], message });
  const get = (key: string) => source[key]?.trim() || undefined;

  for (const origin of (get('CLIENT_URL') ?? '').split(',').map((s) => s.trim()).filter(Boolean)) {
    try {
      new URL(origin);
    } catch {
      add('CLIENT_URL', `contains "${origin}", which is not a valid URL`);
    }
  }

  // Firebase credentials: EITHER a service-account file OR the three inline variables.
  const credentialsPath = get('GOOGLE_APPLICATION_CREDENTIALS');
  if (credentialsPath) {
    if (!existsSync(resolve(credentialsPath))) {
      add('GOOGLE_APPLICATION_CREDENTIALS', `points to a file that does not exist (${resolve(credentialsPath)})`);
    }
    return issues;
  }
  for (const key of ['FIREBASE_PROJECT_ID', 'FIREBASE_CLIENT_EMAIL', 'FIREBASE_PRIVATE_KEY']) {
    if (!get(key)) add(key, 'is missing (or set GOOGLE_APPLICATION_CREDENTIALS instead)');
  }
  const clientEmail = get('FIREBASE_CLIENT_EMAIL');
  if (clientEmail && !clientEmail.includes('@')) {
    add('FIREBASE_CLIENT_EMAIL', 'does not look like an email address');
  }
  const privateKey = get('FIREBASE_PRIVATE_KEY');
  if (privateKey) {
    const pem = normalizePrivateKey(privateKey);
    if (!pem.includes('-----BEGIN PRIVATE KEY-----')) {
      add('FIREBASE_PRIVATE_KEY', 'is not a valid PEM key (it must contain -----BEGIN PRIVATE KEY-----)');
    } else {
      try {
        createPrivateKey(pem);
      } catch {
        add('FIREBASE_PRIVATE_KEY', 'could not be parsed. It looks truncated or its \\n line breaks were changed');
      }
    }
  }
  return issues;
}

export type Env = z.infer<typeof envSchema>;

export type ParseEnvResult = { success: true; env: Env } | { success: false; problems: string[] };

/** Pure parser that never exits. Used by loadEnv() and by the tests. */
export function parseEnv(source: Record<string, string | undefined>): ParseEnvResult {
  const result = envSchema.safeParse(source);
  const issues: Issue[] = [...(result.success ? [] : result.error.issues), ...crossFieldIssues(source)];
  if (result.success && issues.length === 0) return { success: true, env: result.data };

  const problems: string[] = [];
  for (const issue of issues) {
    const key = String(issue.path[0] ?? 'env');
    const hint = HINTS[key];
    const line = `${key} ${issue.message}${hint ? `\n      -> ${hint}` : ''}`;
    if (!problems.includes(line)) problems.push(line);
  }
  return { success: false, problems };
}

export function formatEnvProblems(problems: string[]): string {
  return [
    '',
    'Invalid environment configuration. The server cannot start.',
    '',
    ...problems.map((p) => `  - ${p}`),
    '',
    `Fill these in ${resolve('.env')} (see .env.example and README.md), then try again.`,
    '',
  ].join('\n');
}

function loadEnv(): Env {
  const result = parseEnv(process.env);
  if (!result.success) {
    console.error(formatEnvProblems(result.problems));
    process.exit(1);
  }
  return result.env;
}

export const env = loadEnv();
