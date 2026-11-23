import { Router } from 'express';
import { requireAuth } from '../../middleware/auth.js';
import { writeLimiter } from '../../middleware/rateLimit.js';
import { validate } from '../../middleware/validate.js';
import { asyncHandler } from '../../utils/asyncHandler.js';
import * as controller from './auth.controller.js';
import { syncBodySchema } from './auth.schema.js';

export const authRouter = Router();

authRouter.post('/sync', writeLimiter, requireAuth, validate({ body: syncBodySchema }), asyncHandler(controller.sync));
