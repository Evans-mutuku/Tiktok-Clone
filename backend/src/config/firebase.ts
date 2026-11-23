import { applicationDefault, cert, getApps, initializeApp, type App, type Credential } from 'firebase-admin/app';
import { getAuth, type Auth } from 'firebase-admin/auth';
import { getStorage, type Storage } from 'firebase-admin/storage';
import { env } from './env.js';

let app: App | undefined;

function buildCredential(): Credential {
  if (env.firebase.mode === 'file') {
    // applicationDefault() reads this variable; make sure it holds the resolved absolute path.
    process.env.GOOGLE_APPLICATION_CREDENTIALS = env.firebase.credentialsPath;
    return applicationDefault();
  }
  return cert({
    projectId: env.firebase.projectId,
    clientEmail: env.firebase.clientEmail,
    privateKey: env.firebase.privateKey,
  });
}

/** Lazily initialises firebase-admin once (on the first authenticated request). */
export function getFirebaseApp(): App {
  if (app) return app;
  app =
    getApps()[0] ??
    initializeApp({
      credential: buildCredential(),
      ...(env.firebase.mode === 'inline' && { projectId: env.firebase.projectId }),
      storageBucket: env.FIREBASE_STORAGE_BUCKET,
    });
  return app;
}

export const firebaseAuth = (): Auth => getAuth(getFirebaseApp());
export const firebaseStorage = (): Storage => getStorage(getFirebaseApp());
