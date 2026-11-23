// MOCK DATA. TODO Phase 5 (engagement): replace with GET /videos/:id/comments.
import { getUserById } from './users'

const NOW = Date.now()
const minutesAgo = (m) => new Date(NOW - m * 60_000).toISOString()

const c = (id, userId, body, likes, mins, replies = []) => ({
  id,
  user: getUserById(userId),
  body,
  likes,
  createdAt: minutesAgo(mins),
  replies,
})

/** 15 comments in total: 11 top-level + 4 replies. */
export const comments = [
  c('c1', 'u7', 'The transition at 0:07 is unreal 🔥', 12_400, 14, [
    c('c1r1', 'u1', 'Took me 30 tries to get it clean 😂', 3_100, 10),
    c('c1r2', 'u3', 'Worth it though!', 220, 6),
  ]),
  c('c2', 'u3', 'Saving this for my next trip. Do you have the exact location?', 8_920, 32),
  c('c3', 'u9', 'Physically this should not be possible and yet here we are', 5_410, 55, [
    c('c3r1', 'u4', 'Zoë approved = certified 💯', 870, 40),
  ]),
  c('c4', 'u2', 'Okay now I need a recipe that pairs with this energy', 2_200, 70),
  c('c5', 'u5', 'Those colors though 😍', 1_880, 95),
  c('c6', 'u10', 'Watching this instead of watering my plants. They will understand.', 960, 130),
  c('c7', 'u6', 'Counts as cardio if I try it, right?', 744, 180, [
    c('c7r1', 'u1', 'Absolutely. Ten reps minimum 😤', 410, 150),
  ]),
  c('c8', 'u8', 'Fit is 🔥 where is the jacket from?', 512, 240),
  c('c9', 'u4', 'Commenting so the algorithm shows me more of this', 330, 420),
  c('c10', 'u1', 'Thank you all for 1M views!! Part 3 is coming Friday 💜', 4_020, 600),
  c('c11', 'u7', 'Can I use this sound in my next video?', 128, 1_440),
]

/** Video v12 has no comments, to show the empty state. */
export const getCommentsForVideo = (videoId) => (videoId === 'v12' ? [] : comments)
