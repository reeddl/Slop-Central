/** Badge definitions. Earned badges are stored (UserBadge); the rules live here. */
export interface BadgeStats {
  bowlsPublished: number;
  likesReceived: number;
  likesGiven: number;
  commentsWritten: number;
  visitDays: number;
}

export interface BadgeDefinition {
  key: string;
  name: string;
  description: string;
  icon: string;
  earned: (stats: BadgeStats) => boolean;
}

export const BADGES: BadgeDefinition[] = [
  { key: "first-bowl", name: "First Bowl", icon: "🥣", description: "Get a recommended bowl into the Slopopedia", earned: (s) => s.bowlsPublished >= 1 },
  { key: "slopopedia-author", name: "Slopopedia Author", icon: "📖", description: "Get 5 bowls into the Slopopedia", earned: (s) => s.bowlsPublished >= 5 },
  { key: "crowd-pleaser", name: "Crowd Pleaser", icon: "👏", description: "Get 10 likes on your bowls", earned: (s) => s.likesReceived >= 10 },
  { key: "fan-favorite", name: "Fan Favorite", icon: "🏆", description: "Get 50 likes on your bowls", earned: (s) => s.likesReceived >= 50 },
  { key: "generous-spoon", name: "Generous Spoon", icon: "🥄", description: "Like 10 bowls", earned: (s) => s.likesGiven >= 10 },
  { key: "tasting-notes", name: "Tasting Notes", icon: "💬", description: "Leave 5 helpful comments", earned: (s) => s.commentsWritten >= 5 },
  { key: "table-talk", name: "Table Talk", icon: "🗣️", description: "Leave 25 helpful comments", earned: (s) => s.commentsWritten >= 25 },
  { key: "regular", name: "Regular", icon: "📅", description: "Visit on 7 different days", earned: (s) => s.visitDays >= 7 },
  { key: "devoted", name: "Devoted", icon: "🔥", description: "Visit on 30 different days", earned: (s) => s.visitDays >= 30 },
];

export function earnedBadgeKeys(stats: BadgeStats): string[] {
  return BADGES.filter((b) => b.earned(stats)).map((b) => b.key);
}
