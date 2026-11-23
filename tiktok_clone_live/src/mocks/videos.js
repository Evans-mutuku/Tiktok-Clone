// MOCK DATA. TODO Phase 3: replace with GET /feed/for-you, /feed/following, /videos/:id, etc.
import { demoFollowingIds, getUserById } from './users'

const NOW = Date.now()
const hoursAgo = (h) => new Date(NOW - h * 3_600_000).toISOString()

/**
 * `videoUrl` is intentionally empty: the UI renders the poster (picsum image over a gradient) instead.
 * To try real playback, drop MP4s in /public/mock/ and set videoUrl: '/mock/your-file.mp4'.
 */
const raw = [
  { id: 'v1', userId: 'u1', caption: 'Learned this in 20 minutes and now I can’t stop doing it 😅 Try it and tag me! #dance #tutorial #fyp', likes: 482_300, comments: 3_912, saves: 41_200, shares: 12_800, views: 5_400_000, sound: 'Midnight Run - Luna Park', gradient: 'from-violet-600 via-fuchsia-500 to-orange-400', h: 3 },
  { id: 'v2', userId: 'u2', caption: '3-ingredient garlic noodles. Faster than delivery, I promise. #recipe #food #quickmeals', likes: 213_900, comments: 2_104, saves: 98_400, shares: 7_300, views: 2_100_000, sound: 'original sound - chef.kenji', gradient: 'from-amber-500 via-orange-500 to-rose-500', h: 6 },
  { id: 'v3', userId: 'u3', caption: 'This beach has no road to it. You have to hike 40 minutes through the cliffs, and it was worth every step 🌊 #travel #portugal #hiddengems', likes: 1_204_000, comments: 8_450, saves: 220_000, shares: 64_100, views: 14_800_000, sound: 'Golden Hour - Indigo Waves', gradient: 'from-sky-500 via-cyan-400 to-emerald-400', h: 10 },
  { id: 'v4', userId: 'u4', caption: 'Stop writing media queries for this. One CSS line does it. #devtips #css #webdev', likes: 38_700, comments: 612, saves: 21_900, shares: 4_100, views: 310_000, sound: 'original sound - codewithleo', gradient: 'from-slate-700 via-indigo-700 to-violet-600', h: 14 },
  { id: 'v5', userId: 'u5', caption: 'Painting the sunset from my window, real time ×8 🎨 #art #watercolor #satisfying', likes: 356_000, comments: 1_980, saves: 45_600, shares: 9_900, views: 3_300_000, sound: 'Soft Rain - Lofi Room', gradient: 'from-rose-400 via-pink-500 to-purple-600', h: 20 },
  { id: 'v6', userId: 'u6', caption: '10-minute no-equipment burner. Save this for tomorrow morning 💪 #workout #homeworkout', likes: 92_400, comments: 1_044, saves: 67_800, shares: 3_200, views: 880_000, sound: 'Pump It Up - Gym Mix', gradient: 'from-lime-500 via-emerald-500 to-teal-600', h: 26 },
  { id: 'v7', userId: 'u7', caption: 'Made this beat out of kitchen sounds only 🍳🥁 #beats #producer #music', likes: 2_310_000, comments: 15_200, saves: 310_000, shares: 120_000, views: 28_000_000, sound: 'Kitchen Groove - Luna Park', gradient: 'from-fuchsia-600 via-purple-600 to-indigo-700', h: 30 },
  { id: 'v8', userId: 'u8', caption: '$4 jacket → designer piece. Full flip in 60 seconds #thrift #diy #upcycle', likes: 41_200, comments: 530, saves: 12_700, shares: 2_000, views: 402_000, sound: 'original sound - sam.thrifts', gradient: 'from-yellow-400 via-amber-500 to-red-500', h: 40 },
  { id: 'v9', userId: 'u9', caption: 'Why does the ketchup bottle do this? Non-Newtonian fluids explained 🔬 #science #physics #learnsomething', likes: 640_800, comments: 4_420, saves: 150_200, shares: 33_000, views: 7_900_000, sound: 'Curious Mind - Study Beats', gradient: 'from-cyan-500 via-blue-600 to-indigo-700', h: 52 },
  { id: 'v10', userId: 'u10', caption: 'Yellow leaves? Here are the 3 most common reasons 🌿 #plants #plantcare #gardening', likes: 12_800, comments: 288, saves: 5_600, shares: 700, views: 96_000, sound: 'Morning Dew - Acoustic Bloom', gradient: 'from-green-500 via-emerald-600 to-teal-700', h: 70 },
  { id: 'v11', userId: 'u1', caption: 'Part 2 of the routine everyone asked for. Slow version at the end! #dance #tutorial', likes: 301_500, comments: 2_760, saves: 38_000, shares: 8_800, views: 3_900_000, sound: 'Midnight Run - Luna Park', gradient: 'from-purple-600 via-violet-500 to-sky-400', h: 96 },
  { id: 'v12', userId: 'u2', caption: 'The crispiest rice you’ll ever make #recipe', likes: 88_100, comments: 0, saves: 31_400, shares: 1_900, views: 720_000, sound: 'original sound - chef.kenji', gradient: 'from-orange-500 via-red-500 to-pink-600', h: 120 },
]

export const videos = raw.map(({ h, ...v }) => ({
  ...v,
  hashtags: [...v.caption.matchAll(/#(\w+)/g)].map((m) => m[1].toLowerCase()),
  poster: `https://picsum.photos/seed/glint-${v.id}/540/960`,
  videoUrl: '',
  durationSec: 15 + ((Number(v.id.slice(1)) * 7) % 45),
  createdAt: hoursAgo(h),
  author: getUserById(v.userId),
}))

export const getVideoById = (id) => videos.find((v) => v.id === id) ?? null
export const getVideosByUser = (userId) => videos.filter((v) => v.userId === userId)
export const getVideosByHashtag = (tag) => videos.filter((v) => v.hashtags.includes(String(tag).toLowerCase()))

export const forYouVideos = videos
export const followingVideos = videos.filter((v) => demoFollowingIds.includes(v.userId)).reverse()

/** Videos the demo user has liked (Profile → Liked tab). */
export const demoLikedVideos = [videos[2], videos[6], videos[8], videos[4]]
