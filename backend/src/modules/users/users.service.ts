import type { User } from '@prisma/client';
import { prisma } from '../../config/prisma.js';
import { AppError } from '../../utils/AppError.js';
import type { UpdateMeInput } from './users.schema.js';

/** Fields the signed-in user may see about themselves (no internal Firebase UID). */
export function toPrivateUser(user: User) {
  const { firebaseUid: _firebaseUid, ...rest } = user;
  return rest;
}

/** Fields anyone may see. */
export function toPublicUser(user: User) {
  return {
    id: user.id,
    username: user.username,
    displayName: user.displayName,
    bio: user.bio,
    avatarUrl: user.avatarUrl,
    followerCount: user.followerCount,
    followingCount: user.followingCount,
    likeCount: user.likeCount,
    createdAt: user.createdAt,
  };
}

export async function isUsernameAvailable(username: string, excludeUserId?: string) {
  const existing = await prisma.user.findUnique({ where: { username }, select: { id: true } });
  return !existing || existing.id === excludeUserId;
}

export async function updateMe(userId: string, input: UpdateMeInput) {
  if (input.username && !(await isUsernameAvailable(input.username, userId))) {
    throw AppError.conflict('That username is already taken', { username: ['That username is already taken'] });
  }
  // A P2002 from a race between the check and the update is mapped to 409 by the error handler.
  const user = await prisma.user.update({ where: { id: userId }, data: input });
  return toPrivateUser(user);
}

export async function getPublicProfile(username: string, viewer: User | null | undefined) {
  const user = await prisma.user.findUnique({ where: { username } });
  if (!user) throw AppError.notFound('User not found', 'USER_NOT_FOUND');

  const profile = { ...toPublicUser(user), isMe: viewer?.id === user.id };
  if (!viewer) return profile;

  const isFollowing =
    viewer.id !== user.id &&
    !!(await prisma.follow.findUnique({
      where: { followerId_followingId: { followerId: viewer.id, followingId: user.id } },
      select: { followerId: true },
    }));
  return { ...profile, isFollowing };
}
