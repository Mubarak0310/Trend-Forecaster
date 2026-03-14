import { Router, type IRouter } from "express";
import {
  GetTopTrendingResponse,
  GetPredictedViralResponse,
  GetEngagementMetricsResponse,
  GetHashtagHistoryParams,
  GetHashtagHistoryResponse,
  GetRankedHashtagsResponse,
} from "@workspace/api-zod";
import { generateAllHashtagData } from "../lib/trendData.js";
import {
  computeTrendScore,
  computeGrowthPercent,
  computeMovingAverage,
  predictViralProbability,
  predictPeakTime,
} from "../lib/mlEngine.js";
import { analyzeSentiment } from "../lib/sentiment.js";

const router: IRouter = Router();

function formatHour(hour: number): string {
  const now = new Date();
  const hoursAgo = now.getHours() - hour;
  const d = new Date(now.getTime() - hoursAgo * 60 * 60 * 1000);
  return `${String(d.getHours()).padStart(2, "0")}:00`;
}

router.get("/top", (_req, res) => {
  const allData = generateAllHashtagData();

  const result = allData.map((h) => {
    const trendScore = computeTrendScore(h.hourlyData);
    const growth = computeGrowthPercent(h.hourlyData);
    const { sentiment, score: sentimentScore } = analyzeSentiment(h.keywords);
    const latest = h.hourlyData[h.hourlyData.length - 1]!;

    const sparkline = h.hourlyData.slice(-12).map((p, i) => ({
      time: `${i * 2}h`,
      value: p.engagement,
    }));

    return {
      id: h.id,
      tag: h.tag,
      currentEngagement: latest.engagement,
      likes: latest.likes,
      shares: latest.shares,
      postFrequency: latest.posts,
      trendScore,
      growth,
      sentiment,
      sentimentScore,
      sparkline,
      category: h.category,
    };
  });

  const sorted = result.sort((a, b) => b.trendScore - a.trendScore);
  const parsed = GetTopTrendingResponse.parse(sorted);
  res.json(parsed);
});

router.get("/predicted", (_req, res) => {
  const allData = generateAllHashtagData();

  const result = allData.map((h) => {
    const trendScore = computeTrendScore(h.hourlyData);
    const growth = computeGrowthPercent(h.hourlyData);
    const { sentiment, score: sentimentScore } = analyzeSentiment(h.keywords);
    const viralProbability = predictViralProbability(
      trendScore,
      sentimentScore,
      growth
    );
    const predictedPeakTime = predictPeakTime(h.hourlyData);
    const latest = h.hourlyData[h.hourlyData.length - 1]!;
    const avgEngagement =
      h.hourlyData.reduce((s, p) => s + p.engagement, 0) / h.hourlyData.length;
    const predictedEngagement = Math.round(
      latest.engagement * (1 + (viralProbability / 100) * 2)
    );

    const reasonings = [
      growth > 5
        ? `Strong upward momentum (+${growth}%)`
        : growth < -5
          ? `Declining trend (${growth}%)`
          : "Stable engagement pattern",
      sentimentScore > 0.6
        ? "High positive sentiment"
        : sentimentScore < 0.4
          ? "Negative sentiment detected"
          : "Mixed community sentiment",
      trendScore > 70
        ? "Viral velocity threshold exceeded"
        : trendScore > 40
          ? "Building momentum"
          : "Low engagement density",
    ];

    return {
      id: h.id,
      tag: h.tag,
      predictedPeakTime,
      viralProbability,
      currentMomentum: Math.round(avgEngagement),
      predictedEngagement,
      sentiment,
      sentimentScore,
      reasoning: reasonings.join(". "),
      category: h.category,
    };
  });

  const sorted = result.sort((a, b) => b.viralProbability - a.viralProbability).slice(0, 8);
  const parsed = GetPredictedViralResponse.parse(sorted);
  res.json(parsed);
});

router.get("/engagement", (_req, res) => {
  const allData = generateAllHashtagData();

  let totalPosts = 0;
  let totalLikes = 0;
  let totalShares = 0;
  const categoryMap: Record<string, number> = {};
  const hourlyTotals: number[] = new Array(24).fill(0);

  for (const h of allData) {
    categoryMap[h.category] = (categoryMap[h.category] ?? 0) + 1;
    for (let i = 0; i < h.hourlyData.length; i++) {
      const p = h.hourlyData[i]!;
      totalPosts += p.posts;
      totalLikes += p.likes;
      totalShares += p.shares;
      if (hourlyTotals[i] !== undefined) {
        hourlyTotals[i] += p.engagement;
      }
    }
  }

  const sentimentScores = allData.map(
    (h) => analyzeSentiment(h.keywords).score
  );
  const avgSentimentScore =
    sentimentScores.reduce((s, v) => s + v, 0) / sentimentScores.length;

  const trendScores = allData.map((h) => computeTrendScore(h.hourlyData));
  const trendingTopics = trendScores.filter((s) => s >= 70).length;

  const platformActivity = hourlyTotals.map((v, i) => ({
    time: `${i * 1}h`,
    value: v,
  }));

  const topCategories = Object.entries(categoryMap)
    .sort((a, b) => b[1] - a[1])
    .map(([name, count]) => ({ name, count }));

  const parsed = GetEngagementMetricsResponse.parse({
    totalPosts,
    totalLikes,
    totalShares,
    avgSentimentScore: Math.round(avgSentimentScore * 100) / 100,
    activeHashtags: allData.length,
    trendingTopics,
    platformActivity,
    topCategories,
  });

  res.json(parsed);
});

router.get("/hashtag/:tag/history", (req, res) => {
  const params = GetHashtagHistoryParams.parse({ tag: req.params.tag });
  const allData = generateAllHashtagData();

  const hashtagData = allData.find(
    (h) => h.tag.toLowerCase() === params.tag.toLowerCase()
  );

  if (!hashtagData) {
    res.status(404).json({ error: "Hashtag not found" });
    return;
  }

  const now = new Date();
  const dataPoints = hashtagData.hourlyData.map((p, i) => {
    const hoursAgo = 23 - i;
    const d = new Date(now.getTime() - hoursAgo * 60 * 60 * 1000);
    const hour = `${String(d.getHours()).padStart(2, "0")}:00`;
    const trendScore = computeTrendScore(hashtagData.hourlyData.slice(0, i + 1));
    return {
      hour,
      engagement: p.engagement,
      likes: p.likes,
      shares: p.shares,
      posts: p.posts,
      trendScore,
    };
  });

  const engagements = hashtagData.hourlyData.map((p) => p.engagement);
  const maValues = computeMovingAverage(engagements, 3);
  const movingAverage = maValues.map((v, i) => ({
    time: dataPoints[i]?.hour ?? `${i}h`,
    value: Math.round(v),
  }));

  const peakIndex = engagements.indexOf(Math.max(...engagements));
  const peakHour = dataPoints[peakIndex]?.hour ?? "00:00";
  const totalEngagement = engagements.reduce((s, v) => s + v, 0);

  const parsed = GetHashtagHistoryResponse.parse({
    tag: hashtagData.tag,
    dataPoints,
    movingAverage,
    peakHour,
    totalEngagement,
  });

  res.json(parsed);
});

router.get("/ranked", (_req, res) => {
  const allData = generateAllHashtagData();

  const ranked = allData
    .map((h) => {
      const trendScore = computeTrendScore(h.hourlyData);
      const growth = computeGrowthPercent(h.hourlyData);
      const { sentiment } = analyzeSentiment(h.keywords);
      const latest = h.hourlyData[h.hourlyData.length - 1]!;

      const tier: "high" | "medium" | "low" =
        trendScore >= 70 ? "high" : trendScore >= 40 ? "medium" : "low";

      return {
        tag: h.tag,
        trendScore,
        tier,
        engagement: latest.engagement,
        growth,
        sentiment,
        category: h.category,
      };
    })
    .sort((a, b) => b.trendScore - a.trendScore)
    .map((item, i) => ({ ...item, rank: i + 1 }));

  const parsed = GetRankedHashtagsResponse.parse(ranked);
  res.json(parsed);
});

export default router;
