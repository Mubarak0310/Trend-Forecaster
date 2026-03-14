export interface HashtagData {
  id: string;
  tag: string;
  category: string;
  keywords: string[];
  hourlyData: HourlyPoint[];
}

export interface HourlyPoint {
  hour: number;
  engagement: number;
  likes: number;
  shares: number;
  posts: number;
}

const HASHTAGS: Array<{
  tag: string;
  category: string;
  keywords: string[];
  baseEngagement: number;
  volatility: number;
}> = [
  {
    tag: "AIRevolution",
    category: "Technology",
    keywords: ["amazing", "breakthrough", "innovative", "exciting", "future"],
    baseEngagement: 85000,
    volatility: 0.3,
  },
  {
    tag: "ClimateAction",
    category: "Environment",
    keywords: ["urgent", "crisis", "hope", "change", "together"],
    baseEngagement: 72000,
    volatility: 0.25,
  },
  {
    tag: "CryptoMoon",
    category: "Finance",
    keywords: ["bullish", "gains", "moon", "invest", "profit"],
    baseEngagement: 65000,
    volatility: 0.5,
  },
  {
    tag: "MentalHealthMatters",
    category: "Health",
    keywords: ["support", "healing", "awareness", "kindness", "wellness"],
    baseEngagement: 58000,
    volatility: 0.2,
  },
  {
    tag: "SpaceExploration",
    category: "Science",
    keywords: ["discovery", "wonder", "mission", "stars", "launch"],
    baseEngagement: 54000,
    volatility: 0.35,
  },
  {
    tag: "RemoteWork",
    category: "Business",
    keywords: ["flexible", "productive", "freedom", "balance", "digital"],
    baseEngagement: 47000,
    volatility: 0.2,
  },
  {
    tag: "Web3Future",
    category: "Technology",
    keywords: ["decentralized", "blockchain", "ownership", "revolution", "nft"],
    baseEngagement: 43000,
    volatility: 0.45,
  },
  {
    tag: "SustainableLiving",
    category: "Environment",
    keywords: ["green", "eco", "natural", "mindful", "planet"],
    baseEngagement: 39000,
    volatility: 0.15,
  },
  {
    tag: "TechLayoffs",
    category: "Business",
    keywords: ["concern", "difficult", "challenging", "worry", "layoff"],
    baseEngagement: 37000,
    volatility: 0.4,
  },
  {
    tag: "ViralDance",
    category: "Entertainment",
    keywords: ["fun", "amazing", "trending", "viral", "wow"],
    baseEngagement: 92000,
    volatility: 0.6,
  },
  {
    tag: "GamingNews",
    category: "Entertainment",
    keywords: ["exciting", "release", "gameplay", "epic", "announcement"],
    baseEngagement: 61000,
    volatility: 0.3,
  },
  {
    tag: "FoodieLife",
    category: "Lifestyle",
    keywords: ["delicious", "yummy", "recipe", "tasty", "foodlover"],
    baseEngagement: 55000,
    volatility: 0.2,
  },
  {
    tag: "StartupLife",
    category: "Business",
    keywords: ["hustle", "grind", "build", "grow", "success"],
    baseEngagement: 34000,
    volatility: 0.35,
  },
  {
    tag: "NFTDrop",
    category: "Finance",
    keywords: ["rare", "exclusive", "limited", "collectors", "digital"],
    baseEngagement: 29000,
    volatility: 0.55,
  },
  {
    tag: "FitnessGoals",
    category: "Health",
    keywords: ["strong", "motivated", "progress", "healthy", "workout"],
    baseEngagement: 48000,
    volatility: 0.15,
  },
];

function seededRandom(seed: number): number {
  const x = Math.sin(seed) * 10000;
  return x - Math.floor(x);
}

function generateHourlyData(
  baseEngagement: number,
  volatility: number,
  tagIndex: number
): HourlyPoint[] {
  const points: HourlyPoint[] = [];
  const now = new Date();
  const currentHour = now.getHours();

  for (let h = 23; h >= 0; h--) {
    const hourAgo = (currentHour - h + 24) % 24;
    const seed = tagIndex * 1000 + hourAgo + Math.floor(Date.now() / 3600000);

    const timeOfDayFactor = getTimeOfDayFactor(hourAgo);
    const noise = (seededRandom(seed) - 0.5) * 2 * volatility;
    const trendMomentum = seededRandom(tagIndex * 100 + Math.floor(Date.now() / 3600000)) > 0.5
      ? 1 + (23 - h) * 0.02
      : 1 - (23 - h) * 0.01;

    const engagement = Math.round(
      baseEngagement * timeOfDayFactor * (1 + noise) * trendMomentum
    );

    const likesRatio = 0.45 + seededRandom(seed + 1) * 0.15;
    const sharesRatio = 0.08 + seededRandom(seed + 2) * 0.07;
    const postsRatio = 0.003 + seededRandom(seed + 3) * 0.002;

    points.push({
      hour: hourAgo,
      engagement: Math.max(1000, engagement),
      likes: Math.round(engagement * likesRatio),
      shares: Math.round(engagement * sharesRatio),
      posts: Math.round(engagement * postsRatio),
    });
  }

  return points;
}

function getTimeOfDayFactor(hour: number): number {
  if (hour >= 0 && hour < 6) return 0.4;
  if (hour >= 6 && hour < 9) return 0.7;
  if (hour >= 9 && hour < 12) return 1.0;
  if (hour >= 12 && hour < 14) return 1.1;
  if (hour >= 14 && hour < 17) return 0.95;
  if (hour >= 17 && hour < 21) return 1.2;
  if (hour >= 21 && hour < 24) return 0.85;
  return 0.6;
}

export function generateAllHashtagData(): HashtagData[] {
  return HASHTAGS.map((h, i) => ({
    id: h.tag.toLowerCase(),
    tag: h.tag,
    category: h.category,
    keywords: h.keywords,
    hourlyData: generateHourlyData(h.baseEngagement, h.volatility, i),
  }));
}

export { HASHTAGS };
