import { Router } from 'express';
import { optionalAuth, requireAuth } from '../../middleware/auth.js';
import { writeLimiter } from '../../middleware/rateLimit.js';
import { validate } from '../../middleware/validate.js';
import { asyncHandler } from '../../utils/asyncHandler.js';
import * as controller from './users.controller.js';
import { checkUsernameQuerySchema, updateMeSchema, usernameParamsSchema } from './users.schema.js';

export const usersRouter = Router();

// Static paths must come before /:username.
usersRouter.get('/me', requireAuth, asyncHandler(controller.getMe));
usersRouter.patch('/me', writeLimiter, requireAuth, validate({ body: updateMeSchema }), asyncHandler(controller.updateMe));
usersRouter.get(
  '/check-username',
  optionalAuth, // lets a signed-in user see their own current username as "available"
  validate({ query: checkUsernameQuerySchema }),
  asyncHandler(controller.checkUsername),
);
usersRouter.get('/:username', optionalAuth, validate({ params: usernameParamsSchema }), asyncHandler(controller.getProfile));
