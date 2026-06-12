const GAME_ART: Record<string, string> = {
  fortnite: "/games/fortnite.jpg",
  "ea-fc": "/games/ea-fc-26.jpg",
  "ea-fc-26": "/games/ea-fc-26.jpg",
  "call-of-duty": "/games/call-of-duty.jpg",
  "world-of-warcraft": "/games/world-of-warcraft.jpg",
  "destiny-2": "/games/destiny-2.jpg",
  "elden-ring": "/games/elden-ring.jpg",
  battlefield: "/games/battlefield.jpg",
  "arc-raiders": "/games/arc-raiders.jpg",
  valorant: "/games/arc-raiders.jpg",
  "league-of-legends": "/games/elden-ring.jpg",
  "apex-legends": "/games/destiny-2.jpg",
  "rocket-league": "/games/battlefield.jpg",
  "overwatch-2": "/games/world-of-warcraft.jpg",
  cs2: "/games/call-of-duty.jpg",
  "counter-strike-2": "/games/call-of-duty.jpg",
}

const FALLBACK_POOL = [
  "/games/arc-raiders.jpg",
  "/games/elden-ring.jpg",
  "/games/destiny-2.jpg",
  "/games/battlefield.jpg",
  "/games/call-of-duty.jpg",
  "/games/world-of-warcraft.jpg",
  "/games/fortnite.jpg",
  "/games/ea-fc-26.jpg",
]

export function getGameArt(slug: string, logoUrl?: string | null): string {
  if (logoUrl) return logoUrl
  const art = GAME_ART[slug]
  if (art) return art
  let hash = 0
  for (let i = 0; i < slug.length; i++) hash = (hash * 31 + slug.charCodeAt(i)) >>> 0
  return FALLBACK_POOL[hash % FALLBACK_POOL.length]
}
