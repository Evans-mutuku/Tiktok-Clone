import { Prisma } from '@prisma/client';
import type { NextFunction, Request, Response } from 'express';
import { z, ZodError } from 'zod';
import { env } from '../config/env.js';
import { AppError } from '../utils/AppError.js';

type ErrorBody = { code: string; message: string; details?: unknown; stack?: string };

export function notFoundHandler(req: Request, _res: Response, next: NextFunction) {
  next(AppError.notFound(`Route ${req.method} ${req.originalUrl} not found`, 'ROUTE_NOT_FOUND'));
}

function toHttpError(err: unknown): { status: number; body: ErrorBody } {
  if (err instanceof AppError) {
    return { status: err.statusCode, body: { code: err.code, message: err.message, details: err.details } };
  }

  if (err instanceof ZodError) {
    return {
      status: 400,
      body: { code: 'VALIDATION_ERROR', message: 'Validation failed', details: z.flattenError(err).fieldErrors },
    };
  }

  if (err instanceof Prisma.PrismaClientKnownRequestError) {
    if (err.code === 'P2002') {
      const target = (err.meta?.target as string[] | string | undefined) ?? undefined;
      return {
        status: 409,
        body: { code: 'CONFLICT', message: 'A record with that value already exists', details: { fields: target } },
      };
    }
    if (err.code === 'P2025') {
      return { status: 404, body: { code: 'NOT_FOUND', message: 'Resource not found' } };
    }
  }

  if (err instanceof Prisma.PrismaClientInitializationError) {
    return { status: 503, body: { code: 'DATABASE_UNAVAILABLE', message: 'Database is unavailable' } };
  }

  // body-parser errors (malformed JSON, payload too large)
  const e = err as { type?: string; status?: number };
  if (e?.type === 'entity.parse.failed') {
    return { status: 400, body: { code: 'INVALID_JSON', message: 'Request body is not valid JSON' } };
  }
  if (e?.type === 'entity.too.large') {
    return { status: 413, body: { code: 'PAYLOAD_TOO_LARGE', message: 'Request body is too large' } };
  }

  return { status: 500, body: { code: 'INTERNAL_ERROR', message: 'Something went wrong' } };
}

export function errorHandler(err: unknown, req: Request, res: Response, _next: NextFunction) {
  const { status, body } = toHttpError(err);

  if (status >= 500) req.log?.error({ err }, 'Unhandled error');
  else req.log?.debug({ err: body }, 'Request failed');

  if (!env.isProd && status >= 500 && err instanceof Error) {
    body.stack = err.stack;
    body.message = err.message || body.message;
  }
  if (body.details === undefined) delete body.details;

  res.status(status).json({ success: false, error: body });
}
