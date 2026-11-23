import type { User } from '@prisma/client';

declare global {
  namespace Express {
    interface Request {
      /** Set by requireAuth/optionalAuth from the verified Firebase ID token. */
      auth?: {
        uid: string;
        email: string | null;
        name: string | null;
        picture: string | null;
      };
      /** The DB user linked to auth.uid, or null if POST /auth/sync hasn't been called yet. */
      user?: User | null;
    }
  }
}

export {};
