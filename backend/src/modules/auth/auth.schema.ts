import { z } from 'zod';

/** POST /auth/sync takes no body. Everything comes from the verified Firebase token. */
export const syncBodySchema = z.object({}).strict().optional();
