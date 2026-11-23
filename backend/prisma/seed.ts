/**
 * Seed data for local development. Safe to run repeatedly: it uses fixed IDs and upserts.
 * Run with `npm run db:seed` (also part of `npm run setup`).
 *
 * The seeded users have fake firebase_uid values, so nobody can sign in as them.
 * They exist only to fill the feed and profiles.
 */
import { PrismaClient } from '@prisma/client';

if (process.env.NODE_ENV !== 'test') {
  try {
    process.loadEnvFile('.env');
  } catch {
    /* env may already be provided by the shell / Prisma CLI */
  }
}

const prisma = new PrismaClient();

const SAMPLE_VIDEO_BASE = 'https://storage.googleapis.com/gtv-videos-bucket/sample';

const users = [
  { id: '00000000-0000-4000-8000-000000000001', firebaseUid: 'seed-uid-ava', email: 'ava@example.com', username: 'ava.dance', displayName: 'Ava', bio: 'Dancing through life' },
  { id: '00000000-0000-4000-8000-000000000002', firebaseUid: 'seed-uid-leo', email: 'leo@example.com', username: 'leo_cooks', displayName: 'Leo', bio: '60-second recipes' },
  { id: '00000000-0000-4000-8000-000000000003', firebaseUid: 'seed-uid-mia', email: 'mia@example.com', username: 'mia.travels', displayName: 'Mia', bio: 'Somewhere new every week' },
];

const videos = [
  { id: '10000000-0000-4000-8000-000000000001', userId: users[0]!.id, file: 'ForBiggerBlazes.mp4', caption: 'New routine just dropped #dance #fyp', tags: ['dance', 'fyp'], durationSec: 15 },
  { id: '10000000-0000-4000-8000-000000000002', userId: users[0]!.id, file: 'ForBiggerEscapes.mp4', caption: 'Rooftop session #dance #sunset', tags: ['dance', 'sunset'], durationSec: 15 },
  { id: '10000000-0000-4000-8000-000000000003', userId: users[1]!.id, file: 'ForBiggerFun.mp4', caption: '3-ingredient pasta #food #recipe', tags: ['food', 'recipe'], durationSec: 60 },
  { id: '10000000-0000-4000-8000-000000000004', userId: users[1]!.id, file: 'ForBiggerJoyrides.mp4', caption: 'Midnight snack hack #food #fyp', tags: ['food', 'fyp'], durationSec: 15 },
  { id: '10000000-0000-4000-8000-000000000005', userId: users[2]!.id, file: 'ForBiggerMeltdowns.mp4', caption: 'Hidden beach in Portugal #travel #sunset', tags: ['travel', 'sunset'], durationSec: 15 },
  { id: '10000000-0000-4000-8000-000000000006', userId: users[2]!.id, file: 'SubaruOutbackOnStreetAndDirt.mp4', caption: 'Road trip day 4 #travel #fyp', tags: ['travel', 'fyp'], durationSec: 30 },
];

// [userIndex, videoIndex]
const likes: Array<[number, number]> = [[0, 2], [0, 4], [1, 0], [1, 4], [1, 5], [2, 0], [2, 1], [2, 3]];
// [followerIndex, followingIndex]
const follows: Array<[number, number]> = [[0, 1], [0, 2], [1, 0], [2, 0], [2, 1]];

async function main() {
  for (const u of users) {
    await prisma.user.upsert({
      where: { firebaseUid: u.firebaseUid },
      update: { username: u.username, displayName: u.displayName, bio: u.bio },
      create: { ...u, avatarUrl: `https://api.dicebear.com/9.x/thumbs/png?seed=${u.username}` },
    });
  }

  for (const [i, v] of videos.entries()) {
    const data = {
      userId: v.userId,
      videoUrl: `${SAMPLE_VIDEO_BASE}/${v.file}`,
      storagePath: `seed/${v.file}`,
      thumbnailUrl: `https://placehold.co/540x960/png?text=Video+${i + 1}`,
      caption: v.caption,
      durationSec: v.durationSec,
      viewCount: 100 * (i + 1),
    };
    await prisma.video.upsert({ where: { id: v.id }, update: data, create: { id: v.id, ...data } });

    for (const tag of v.tags) {
      const hashtag = await prisma.hashtag.upsert({ where: { name: tag }, update: {}, create: { name: tag } });
      await prisma.videoHashtag.upsert({
        where: { videoId_hashtagId: { videoId: v.id, hashtagId: hashtag.id } },
        update: {},
        create: { videoId: v.id, hashtagId: hashtag.id },
      });
    }
  }

  await prisma.like.createMany({
    data: likes.map(([u, v]) => ({ userId: users[u]!.id, videoId: videos[v]!.id })),
    skipDuplicates: true,
  });
  await prisma.follow.createMany({
    data: follows.map(([a, b]) => ({ followerId: users[a]!.id, followingId: users[b]!.id })),
    skipDuplicates: true,
  });

  // Recompute denormalised counters so they match the rows above.
  for (const v of videos) {
    await prisma.video.update({
      where: { id: v.id },
      data: { likeCount: await prisma.like.count({ where: { videoId: v.id } }) },
    });
  }
  for (const u of users) {
    await prisma.user.update({
      where: { id: u.id },
      data: {
        followerCount: await prisma.follow.count({ where: { followingId: u.id } }),
        followingCount: await prisma.follow.count({ where: { followerId: u.id } }),
        likeCount: await prisma.like.count({ where: { video: { userId: u.id } } }),
      },
    });
  }
  for (const h of await prisma.hashtag.findMany()) {
    await prisma.hashtag.update({
      where: { id: h.id },
      data: { videoCount: await prisma.videoHashtag.count({ where: { hashtagId: h.id } }) },
    });
  }

  console.log(`Seeded ${users.length} users, ${videos.length} videos, ${likes.length} likes, ${follows.length} follows.`);
}

main()
  .catch((err) => {
    console.error('Seed failed:', err);
    process.exitCode = 1;
  })
  .finally(() => prisma.$disconnect());
