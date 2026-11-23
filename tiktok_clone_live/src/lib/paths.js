/** Central URL builders so links stay consistent. */
export const paths = {
  home: '/',
  following: '/following',
  explore: (q) => (q ? `/explore?q=${encodeURIComponent(q)}` : '/explore'),
  tag: (name) => `/tag/${encodeURIComponent(name)}`,
  video: (id) => `/video/${id}`,
  profile: (username) => `/@${username}`,
  upload: '/upload',
  notifications: '/notifications',
  settings: '/settings',
  login: '/login',
  signup: '/signup',
  onboarding: '/onboarding',
}
