import { prisma } from '../../config/prisma.js';
import { toPrivateUser } from '../users/users.service.js';

type FirebaseIdentity = { uid: string; email: string | null; name: string | null; picture: string | null };

/**
 * Creates the DB user on first login, otherwise refreshes the email from Firebase.
 * Profile fields the user edits themselves (displayName, avatarUrl) are only seeded on creation.
 */
export async function syncUser(identity: FirebaseIdentity) {
  const user = await prisma.user.upsert({
    where: { firebaseUid: identity.uid },
    update: { email: identity.email },
    create: {
      firebaseUid: identity.uid,
      email: identity.email,
      displayName: identity.name,
      avatarUrl: identity.picture,
    },
  });
  return { user: toPrivateUser(user), needsOnboarding: !user.username };
}
