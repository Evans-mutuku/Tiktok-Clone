import compression from 'compression';
import cors from 'cors';
import express from 'express';
import helmet from 'helmet';
import { pinoHttp } from 'pino-http';
import { env } from './config/env.js';
import { logger } from './config/logger.js';
import { errorHandler, notFoundHandler } from './middleware/errorHandler.js';
import { apiLimiter } from './middleware/rateLimit.js';
import { apiRouter } from './routes.js';
import { AppError } from './utils/AppError.js';

export function createApp() {
  const app = express();

  // Happy new year 2027

  app.disable('x-powered-by');
  // Behind Render/Railway/Heroku-style proxies: trust the first hop so req.ip and rate limiting work.
  if (env.isProd) app.set('trust proxy', 1);

  app.use(helmet());
  app.use(
    cors({
      origin(origin, callback) {
        // Allow non-browser clients (curl, mobile, server-to-server) that send no Origin header.
        if (!origin || env.CLIENT_URLS.includes(origin)) return callback(null, true);
        callback(new AppError(403, 'CORS_BLOCKED', `Origin ${origin} is not allowed. Add it to CLIENT_URL in .env`));
      },
      credentials: true,
    }),
  );
  app.use(compression());
  app.use(express.json({ limit: '1mb' }));
  app.use(
    pinoHttp({
      logger,
      autoLogging: { ignore: (req) => req.url === '/api/v1/health' },
      // Keep request logs short: no headers (which would include the Authorization token).
      serializers: {
        req: (req: { id: unknown; method: string; url: string }) => ({ id: req.id, method: req.method, url: req.url }),
        res: (res: { statusCode: number }) => ({ statusCode: res.statusCode }),
      },
      customLogLevel: (_req, res, err) => (err || res.statusCode >= 500 ? 'error' : res.statusCode >= 400 ? 'warn' : 'info'),
    }),
  );

  app.get('/', (_req, res) => {
    res.json({ success: true, data: { name: 'tiktok-clone-api', docs: '/api/v1/health' } });
  });
  app.use('/api', apiLimiter);
  app.use('/api/v1', apiRouter);

  app.use(notFoundHandler);
  app.use(errorHandler);

  return app;
}

export const app = createApp();
