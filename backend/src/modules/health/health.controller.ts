import type { Request, Response } from 'express';
import { sendSuccess } from '../../utils/response.js';
import { getHealth } from './health.service.js';

export async function healthCheck(_req: Request, res: Response) {
  const report = await getHealth();
  if (report.db.status === 'down') {
    return res.status(503).json({
      success: false,
      error: { code: 'SERVICE_UNAVAILABLE', message: 'Database is unreachable', details: report },
    });
  }
  return sendSuccess(res, report);
}
