// MOCK DATA. TODO Phase 5 (engagement): replace with GET /notifications.
import { getUserById } from './users'
import { getVideoById } from './videos'

const NOW = Date.now()
const minutesAgo = (m) => new Date(NOW - m * 60_000).toISOString()

const n = (id, type, actorId, mins, { videoId, text, read = false } = {}) => ({
  id,
  type, // 'like' | 'comment' | 'reply' | 'follow'
  actor: getUserById(actorId),
  video: videoId ? getVideoById(videoId) : null,
  text: text ?? null,
  read,
  createdAt: minutesAgo(mins),
})

export const notifications = [
  n('n1', 'like', 'u7', 3, { videoId: 'v1' }),
  n('n2', 'comment', 'u3', 12, { videoId: 'v1', text: 'Saving this for my next trip!' }),
  n('n3', 'follow', 'u9', 25),
  n('n4', 'reply', 'u1', 48, { videoId: 'v11', text: 'Took me 30 tries to get it clean 😂' }),
  n('n5', 'like', 'u5', 90, { videoId: 'v11' }),
  n('n6', 'follow', 'u4', 180, { read: true }),
  n('n7', 'comment', 'u2', 300, { videoId: 'v1', text: 'Now I need a recipe that pairs with this energy', read: true }),
  n('n8', 'like', 'u10', 720, { videoId: 'v1', read: true }),
  n('n9', 'follow', 'u8', 1_500, { read: true }),
  n('n10', 'like', 'u6', 4_300, { videoId: 'v11', read: true }),
]

export const unreadNotificationCount = notifications.filter((x) => !x.read).length
