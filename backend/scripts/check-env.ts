/** `npm run env:check`: exits with a clean message if .env is incomplete, otherwise confirms it's OK. */
import { env } from '../src/config/env.js';

console.log(
  `Environment OK (${env.NODE_ENV}). Firebase credentials: ${
    env.firebase.mode === 'file' ? 'service-account file' : 'inline env vars'
  }.`,
);
