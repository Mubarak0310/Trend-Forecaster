const POSITIVE_WORDS = new Set([
  "amazing", "breakthrough", "innovative", "exciting", "future", "hope",
  "together", "support", "healing", "awareness", "kindness", "wellness",
  "discovery", "wonder", "mission", "stars", "launch", "flexible",
  "productive", "freedom", "balance", "digital", "green", "eco", "natural",
  "mindful", "planet", "fun", "trending", "wow", "epic", "delicious",
  "yummy", "tasty", "strong", "motivated", "progress", "healthy", "workout",
  "bullish", "gains", "profit", "rare", "exclusive", "collectors", "hustle",
  "grind", "build", "grow", "success", "foodlover", "recipe",
]);

const NEGATIVE_WORDS = new Set([
  "crisis", "urgent", "concern", "difficult", "challenging", "worry",
  "layoff", "crash", "scam", "fraud", "terrible", "awful", "fail",
  "disaster", "toxic", "danger", "harmful", "problem", "issue", "bad",
]);

const NEUTRAL_WORDS = new Set([
  "change", "moon", "invest", "nft", "blockchain", "ownership", "decentralized",
  "revolution", "announcement", "release", "gameplay", "limited", "digital",
]);

export interface SentimentResult {
  sentiment: "positive" | "neutral" | "negative";
  score: number;
}

export function analyzeSentiment(keywords: string[]): SentimentResult {
  let positiveCount = 0;
  let negativeCount = 0;

  for (const word of keywords) {
    const lower = word.toLowerCase();
    if (POSITIVE_WORDS.has(lower)) positiveCount++;
    else if (NEGATIVE_WORDS.has(lower)) negativeCount++;
  }

  const total = keywords.length;
  if (total === 0) return { sentiment: "neutral", score: 0.5 };

  const positiveRatio = positiveCount / total;
  const negativeRatio = negativeCount / total;

  const score = 0.5 + (positiveRatio - negativeRatio) * 0.5;
  const clampedScore = Math.min(Math.max(score, 0), 1);

  let sentiment: "positive" | "neutral" | "negative";
  if (clampedScore > 0.6) sentiment = "positive";
  else if (clampedScore < 0.4) sentiment = "negative";
  else sentiment = "neutral";

  return {
    sentiment,
    score: Math.round(clampedScore * 100) / 100,
  };
}
