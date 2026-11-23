import type { Request, Response } from 'express';
import { AppError } from '../../utils/AppError.js';
import { sendSuccess } from '../../utils/response.js';
import type { UpdateMeInput } from './users.schema.js';
import * as usersService from './users.service.js';

function requireSyncedUser(req: Request) {
  if (!req.user) {
    throw AppError.notFound('Account not set up yet. Call POST /auth/sync first.', 'USER_NOT_SYNCED');
  }
  return req.user;
}

export async function getMe(req: Request, res: Response) {
  return sendSuccess(res, usersService.toPrivateUser(requireSyncedUser(req)));
}

export async function updateMe(req: Request, res: Response) {
  const user = requireSyncedUser(req);
  return sendSuccess(res, await usersService.updateMe(user.id, req.body as UpdateMeInput));
}

export async function checkUsername(req: Request, res: Response) {
  const { username } = req.query as { username: string };
  return sendSuccess(res, { username, available: await usersService.isUsernameAvailable(username, req.user?.id) });
}

export async function getProfile(req: Request, res: Response) {
  const { username } = req.params as { username: string };
  return sendSuccess(res, await usersService.getPublicProfile(username, req.user));
}
