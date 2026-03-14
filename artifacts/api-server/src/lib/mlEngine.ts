import { type HourlyPoint } from "./trendData.js";

export function computeMovingAverage(
  data: number[],
  windowSize: number
): number[] {
  const result: number[] = [];
  for (let i = 0; i < data.length; i++) {
    const start = Math.max(0, i - windowSize + 1);
    const window = data.slice(start, i + 1);
    const avg = window.reduce((sum, v) => sum + v, 0) / window.length;
    result.push(avg);
  }
  return result;
}

export function computeLinearRegression(
  values: number[]
): { slope: number; intercept: number; r2: number } {
  const n = values.length;
  if (n < 2) return { slope: 0, intercept: values[0] ?? 0, r2: 0 };

  const xMean = (n - 1) / 2;
  const yMean = values.reduce((s, v) => s + v, 0) / n;

  let ssxy = 0;
  let ssxx = 0;
  let ssyy = 0;

  for (let i = 0; i < n; i++) {
    const dx = i - xMean;
    const dy = values[i]! - yMean;
    ssxy += dx * dy;
    ssxx += dx * dx;
    ssyy += dy * dy;
  }

  const slope = ssxx !== 0 ? ssxy / ssxx : 0;
  const intercept = yMean - slope * xMean;
  const r2 = ssyy !== 0 ? (ssxy * ssxy) / (ssxx * ssyy) : 0;

  return { slope, intercept, r2: Math.abs(r2) };
}

export function computeTrendScore(hourlyData: HourlyPoint[]): number {
  if (hourlyData.length === 0) return 0;

  const engagements = hourlyData.map((p) => p.engagement);
  const recentWindow = engagements.slice(-6);
  const olderWindow = engagements.slice(-12, -6);

  const recentAvg =
    recentWindow.reduce((s, v) => s + v, 0) / recentWindow.length;
  const olderAvg =
    olderWindow.length > 0
      ? olderWindow.reduce((s, v) => s + v, 0) / olderWindow.length
      : recentAvg;

  const { slope, r2 } = computeLinearRegression(engagements.slice(-12));

  const maxEngagement = Math.max(...engagements);
  const normalizedSlope = maxEngagement > 0 ? slope / maxEngagement : 0;

  const growthRatio = olderAvg > 0 ? recentAvg / olderAvg : 1;
  const growthScore = Math.min(Math.max((growthRatio - 0.5) * 100, 0), 50);

  const momentumScore = Math.min(Math.max(normalizedSlope * 500 + 25, 0), 35);

  const consistencyScore = r2 * 15;

  const rawScore = growthScore + momentumScore + consistencyScore;
  return Math.min(Math.max(Math.round(rawScore), 0), 100);
}

export function computeGrowthPercent(hourlyData: HourlyPoint[]): number {
  if (hourlyData.length < 2) return 0;
  const recent = hourlyData[hourlyData.length - 1]!.engagement;
  const prev = hourlyData[hourlyData.length - 2]!.engagement;
  if (prev === 0) return 0;
  return Math.round(((recent - prev) / prev) * 100 * 10) / 10;
}

export function predictViralProbability(
  trendScore: number,
  sentimentScore: number,
  growthPercent: number
): number {
  const trendWeight = trendScore * 0.5;
  const sentimentBoost = sentimentScore * 20;
  const growthBoost = Math.min(Math.max(growthPercent * 2, -10), 20);

  const raw = trendWeight + sentimentBoost + growthBoost;
  return Math.min(Math.max(Math.round(raw), 0), 100);
}

export function predictPeakTime(hourlyData: HourlyPoint[]): string {
  const now = new Date();

  const { slope } = computeLinearRegression(
    hourlyData.slice(-6).map((p) => p.engagement)
  );

  let hoursToPeak = slope > 0 ? Math.round(8000 / Math.max(slope, 100)) : 24;
  hoursToPeak = Math.min(Math.max(hoursToPeak, 2), 48);

  const peakTime = new Date(now.getTime() + hoursToPeak * 60 * 60 * 1000);
  return peakTime.toISOString();
}
