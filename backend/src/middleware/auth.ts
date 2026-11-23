import type { NextFunction, Request, Response } from 'express';
import type { DecodedIdToken } from 'firebase-admin/auth';
import { firebaseAuth } from '../config/firebase.js';
import { prisma } from '../config/prisma.js';
import { AppError } from '../utils/AppError.js';

function extractBearer(req: Request): string | null {
  const header = req.headers.authorization;
  if (!header) return null;
  const [scheme, token] = header.split(' ');
  return scheme?.toLowerCase() === 'bearer' && token ? token.trim() : null;
}

/** firebase-admin "app/*" errors (bad credentials, init failure) mean the server is misconfigured. */
function isFirebaseConfigError(err: unknown): boolean {
  const code = (err as { code?: unknown })?.code;
  return typeof code === 'string' && code.startsWith('app/');
}

async function attachIdentity(req: Request, decoded: DecodedIdToken) {
  req.auth = {
    uid: decoded.uid,
    email: decoded.email ?? null,
    name: typeof decoded.name === 'string' ? decoded.name : null,
    picture: decoded.picture ?? null,
  };
  req.user = await prisma.user.findUnique({ where: { firebaseUid: decoded.uid } });
}

/** Requires a valid Firebase ID token. 401 otherwise. `req.user` may still be null (not synced yet). */
export async function requireAuth(req: Request, _res: Response, next: NextFunction) {
  const token = extractBearer(req);
  if (!token) return next(AppError.unauthorized('Missing Authorization: Bearer <Firebase ID token> header'));

  let decoded: DecodedIdToken;
  try {
    decoded = await firebaseAuth().verifyIdToken(token);
  } catch (err) {
    // A broken service account is a server problem, not the client's: surface it as a 500.
    if (isFirebaseConfigError(err)) return next(err);
    req.log?.debug({ err }, 'Firebase token verification failed');
    return next(new AppError(401, 'INVALID_TOKEN', 'Invalid or expired authentication token'));
  }

  try {
    await attachIdentity(req, decoded);
    next();
  } catch (err) {
    next(err);
  }
}

/** Like requireAuth, but never blocks. Guests (or bad tokens) just continue without req.auth. */
export async function optionalAuth(req: Request, _res: Response, next: NextFunction) {
  req.user = null;
  const token = extractBearer(req);
  if (!token) return next();
  try {
    await attachIdentity(req, await firebaseAuth().verifyIdToken(token));
  } catch (err) {
    if (isFirebaseConfigError(err)) return next(err);
    req.log?.debug({ err }, 'optionalAuth: ignoring invalid token');
    req.auth = undefined;
    req.user = null;
  }
  next();
}
