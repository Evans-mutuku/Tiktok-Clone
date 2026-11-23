import { Router } from 'express';
import { asyncHandler } from '../../utils/asyncHandler.js';
import { healthCheck } from './health.controller.js';

export const healthRouter = Router();

healthRouter.get('/', asyncHandler(healthCheck));
