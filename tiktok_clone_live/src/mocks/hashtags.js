// MOCK DATA. TODO Phase 3: replace with the trending hashtags endpoint.

export const hashtags = [
  { name: 'dance', videoCount: 2_410_000, views: 98_200_000_000 },
  { name: 'recipe', videoCount: 1_120_000, views: 41_700_000_000 },
  { name: 'travel', videoCount: 3_050_000, views: 120_400_000_000 },
  { name: 'devtips', videoCount: 84_300, views: 1_900_000_000 },
  { name: 'art', videoCount: 1_870_000, views: 66_000_000_000 },
  { name: 'workout', videoCount: 940_000, views: 28_300_000_000 },
  { name: 'beats', videoCount: 412_000, views: 9_600_000_000 },
  { name: 'science', videoCount: 233_000, views: 7_100_000_000 },
]

export const getHashtag = (name) =>
  hashtags.find((h) => h.name === String(name).toLowerCase()) ?? { name: String(name).toLowerCase(), videoCount: 0, views: 0 }
