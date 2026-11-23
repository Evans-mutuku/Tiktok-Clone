import type { Response } from 'express';

/** Every successful response has the shape { success: true, data }. */
export function sendSuccess<T>(res: Response, data: T, status = 200) {
  return res.status(status).json({ success: true, data });
}
