import type { Request, Response } from 'express';
import { AppError } from '../../utils/AppError.js';
import { sendSuccess } from '../../utils/response.js';
import * as authService from './auth.service.js';

export async function sync(req: Request, res: Response) {
  if (!req.auth) throw AppError.unauthorized();
  const result = await authService.syncUser(req.auth);
  return sendSuccess(res, result);
}
