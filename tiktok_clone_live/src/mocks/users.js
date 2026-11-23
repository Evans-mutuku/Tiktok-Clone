// MOCK DATA. TODO Phase 3: replace with GET /users/:username and the suggested-accounts endpoint.

const avatar = (id) => `https://i.pravatar.cc/150?u=glint-${id}`

/** The account you become when clicking "Log in as demo". */
export const demoUser = {
  id: 'u0',
  username: 'you.demo',
  displayName: 'Demo User',
  bio: 'Just testing things out ✨ This is the mock account.',
  avatar: avatar('u0'),
  followers: 128,
  following: 6,
  likes: 2140,
  verified: false,
}

export const users = [
  { id: 'u1', username: 'ava.moves', displayName: 'Ava Martinez', bio: 'Choreographer · LA · new routine every Friday 💃', followers: 1_284_000, following: 312, likes: 24_600_000, verified: true },
  { id: 'u2', username: 'chef.kenji', displayName: 'Kenji Watanabe', bio: '60-second recipes for busy people. No fancy gear.', followers: 842_300, following: 98, likes: 11_200_000, verified: true },
  { id: 'u3', username: 'mia.wanders', displayName: 'Mia Okafor', bio: 'Somewhere new every week ✈️ Budget travel tips', followers: 356_900, following: 540, likes: 4_100_000, verified: false },
  { id: 'u4', username: 'codewithleo', displayName: 'Leo Fischer', bio: 'Frontend dev. Tiny tips that save you hours.', followers: 98_400, following: 211, likes: 870_000, verified: false },
  { id: 'u5', username: 'priya.paints', displayName: 'Priya Raman', bio: 'Watercolor & ink. Process videos, no talking.', followers: 512_000, following: 77, likes: 6_300_000, verified: true },
  { id: 'u6', username: 'noah.lifts', displayName: 'Noah Bennett', bio: 'Home workouts, zero equipment. Coach 🏋️', followers: 221_700, following: 150, likes: 2_900_000, verified: false },
  { id: 'u7', username: 'luna.beats', displayName: 'Luna Park', bio: 'Producer. Making a beat a day until I forget how.', followers: 1_970_000, following: 402, likes: 38_400_000, verified: true },
  { id: 'u8', username: 'sam.thrifts', displayName: 'Sam Rivera', bio: 'Thrift flips & upcycling. Everything under $20.', followers: 64_200, following: 389, likes: 590_000, verified: false },
  { id: 'u9', username: 'zoe.science', displayName: 'Zoë Laurent', bio: 'Physics explained with kitchen stuff 🔬', followers: 733_100, following: 64, likes: 9_800_000, verified: true },
  { id: 'u10', username: 'oli.plants', displayName: 'Oliver Grant', bio: 'Plant dad of 140. Ask me about your yellow leaves.', followers: 18_900, following: 230, likes: 142_000, verified: false },
].map((u) => ({ ...u, avatar: avatar(u.id) }))

const allUsers = [demoUser, ...users]

export const getUserById = (id) => allUsers.find((u) => u.id === id) ?? null
export const getUserByUsername = (username) =>
  allUsers.find((u) => u.username.toLowerCase() === String(username).toLowerCase()) ?? null

/** Accounts shown under "Suggested accounts". */
export const suggestedUsers = users.slice(0, 6)

/** Who the demo user follows (drives the Following feed). */
export const demoFollowingIds = ['u1', 'u2', 'u5', 'u7', 'u9', 'u10']

/** Usernames the onboarding "availability check" treats as taken. */
export const takenUsernames = allUsers.map((u) => u.username).concat(['admin', 'support', 'glint'])
