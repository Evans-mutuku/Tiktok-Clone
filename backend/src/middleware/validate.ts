import type { NextFunction, Request, Response } from 'express';
import { z, type ZodType } from 'zod';
import { AppError } from '../utils/AppError.js';

type Schemas = { body?: ZodType; query?: ZodType; params?: ZodType };

/**
 * Validates (and coerces) req.body / req.query / req.params with zod.
 * Responds 400 with field errors: details = { body?: {field: [msg]}, query?: ..., params?: ... }.
 */
export const validate = (schemas: Schemas) => (req: Request, _res: Response, next: NextFunction) => {
  const errors: Record<string, Record<string, string[] | undefined>> = {};

  for (const part of ['params', 'query', 'body'] as const) {
    const schema = schemas[part];
    if (!schema) continue;
    const result = schema.safeParse(req[part]);
    if (!result.success) {
      const flat = z.flattenError(result.error);
      errors[part] = { ...flat.fieldErrors, ...(flat.formErrors.length && { _errors: flat.formErrors }) };
      continue;
    }
    if (part === 'query') {
      // req.query is a getter in Express 5, so redefine it with the parsed value.
      Object.defineProperty(req, 'query', { value: result.data, writable: true, configurable: true });
    } else {
      req[part] = result.data as never;
    }
  }

  if (Object.keys(errors).length) return next(AppError.badRequest('Validation failed', errors));
  next();
};
