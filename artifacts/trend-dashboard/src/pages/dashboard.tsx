import { 
  useGetEngagementMetrics, 
  useGetTopTrending, 
  useGetPredictedViral 
} from "@workspace/api-client-react";
import { Layout } from "@/components/layout";
import { StatCard } from "@/components/ui/stat-card";
import { Sparkline } from "@/components/charts/sparkline";
import { formatNumber, formatTrendScore, cn } from "@/lib/utils";
import { Hash, Users, MessageSquare, Share2, ArrowUpRight, TrendingUp, Sparkles, Loader2, Activity } from "lucide-react";
import { motion } from "framer-motion";

const REFETCH_INTERVAL = 30000;

export default function Dashboard() {
  const { data: metrics, isLoading: isLoadingMetrics } = useGetEngagementMetrics({ 
    query: { refetchInterval: REFETCH_INTERVAL } 
  });
  
  const { data: trending, isLoading: isLoadingTrending } = useGetTopTrending({ 
    query: { refetchInterval: REFETCH_INTERVAL } 
  });
  
  const { data: predicted, isLoading: isLoadingPredicted } = useGetPredictedViral({ 
    query: { refetchInterval: REFETCH_INTERVAL } 
  });

  return (
    <Layout>
      <div className="space-y-8">
        
        {/* Header Section */}
        <div className="flex justify-between items-end">
          <div>
            <h1 className="text-3xl font-bold font-sans tracking-tight text-white mb-2">Live Monitoring</h1>
            <p className="text-muted-foreground">Real-time global engagement and emerging trends analysis.</p>
          </div>
          {(isLoadingMetrics || isLoadingTrending) && (
            <div className="flex items-center text-primary text-sm font-mono">
              <Loader2 className="w-4 h-4 mr-2 animate-spin" />
              SYNCING DATA
            </div>
          )}
        </div>

        {/* Global Metrics Row */}
        {metrics && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <StatCard 
              title="Total Posts" 
              value={formatNumber(metrics.totalPosts)}
              icon={<MessageSquare className="w-5 h-5" />}
              trend={{ value: 12.5, isPositive: true }}
            />
            <StatCard 
              title="Total Engagements" 
              value={formatNumber(metrics.totalLikes + metrics.totalShares)}
              icon={<Users className="w-5 h-5" />}
              trend={{ value: 8.2, isPositive: true }}
            />
            <StatCard 
              title="Active Hashtags" 
              value={formatNumber(metrics.activeHashtags)}
              icon={<Hash className="w-5 h-5" />}
            />
            <StatCard 
              title="Avg Sentiment" 
              value={`${(metrics.avgSentimentScore * 100).toFixed(1)}%`}
              subtitle={metrics.avgSentimentScore > 0.5 ? "Positive leaning" : "Neutral"}
              icon={<ActivityIcon score={metrics.avgSentimentScore} />}
            />
          </div>
        )}

        <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
          
          {/* Top Trending Section */}
          <div className="xl:col-span-2 space-y-6">
            <div className="flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-primary" />
              <h2 className="text-xl font-bold text-white">Top Trending Now</h2>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {trending?.map((item, i) => (
                <motion.div 
                  key={item.id}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: i * 0.1 }}
                  className="glass-panel p-6 rounded-2xl hover:border-primary/50 hover:shadow-[0_8px_30px_rgba(139,92,246,0.15)] transition-all duration-300"
                >
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <h3 className="text-xl font-bold font-mono text-white mb-1">#{item.tag}</h3>
                      <span className="text-xs px-2 py-1 rounded-md bg-white/10 text-muted-foreground uppercase tracking-wider">
                        {item.category}
                      </span>
                    </div>
                    <div className="flex flex-col items-end">
                      <span className="text-2xl font-bold text-white">{formatTrendScore(item.trendScore)}</span>
                      <span className="text-xs text-primary font-mono">PROBABILITY</span>
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-3 gap-4 mb-6">
                    <div>
                      <div className="text-sm text-muted-foreground mb-1">Engagement</div>
                      <div className="font-mono text-lg">{formatNumber(item.currentEngagement)}</div>
                    </div>
                    <div>
                      <div className="text-sm text-muted-foreground mb-1">Growth</div>
                      <div className="font-mono text-lg text-emerald-400 flex items-center">
                        <ArrowUpRight className="w-4 h-4 mr-1" />
                        {item.growth}%
                      </div>
                    </div>
                    <div>
                      <div className="text-sm text-muted-foreground mb-1">Sentiment</div>
                      <div className={cn(
                        "font-medium text-sm mt-1 capitalize",
                        item.sentiment === 'positive' ? 'text-emerald-400' : 
                        item.sentiment === 'negative' ? 'text-rose-400' : 'text-yellow-400'
                      )}>
                        {item.sentiment}
                      </div>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-white/10">
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-xs text-muted-foreground">Momentum (1h)</span>
                    </div>
                    <Sparkline data={item.sparkline} color="hsl(var(--primary))" />
                  </div>
                </motion.div>
              ))}
              
              {isLoadingTrending && Array(4).fill(0).map((_, i) => (
                <div key={i} className="glass-panel p-6 rounded-2xl h-64 animate-pulse bg-white/5" />
              ))}
            </div>
          </div>

          {/* Predicted Viral Section */}
          <div className="space-y-6">
             <div className="flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-amber-400" />
              <h2 className="text-xl font-bold text-white">Predicted Viral</h2>
            </div>
            
            <div className="glass-panel rounded-2xl overflow-hidden flex flex-col h-full max-h-[800px]">
              <div className="p-6 border-b border-white/10 bg-black/20">
                <p className="text-sm text-muted-foreground">AI models indicate high probability of breakout for these topics in the next 12-24 hours.</p>
              </div>
              
              <div className="flex-1 overflow-y-auto p-2">
                {predicted?.map((topic, i) => (
                  <motion.div 
                    key={topic.id}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.1 }}
                    className="p-4 m-2 rounded-xl bg-white/5 hover:bg-white/10 transition-colors border border-transparent hover:border-white/10"
                  >
                    <div className="flex justify-between items-center mb-2">
                      <h4 className="font-bold font-mono text-white">#{topic.tag}</h4>
                      <div className="px-2 py-1 rounded bg-amber-500/20 text-amber-400 text-xs font-bold border border-amber-500/30">
                        {topic.viralProbability}% VIRAL
                      </div>
                    </div>
                    <p className="text-sm text-muted-foreground mb-3 line-clamp-2">
                      {topic.reasoning}
                    </p>
                    <div className="flex justify-between items-center text-xs font-mono">
                      <span className="text-primary">PEAK: {new Date(topic.predictedPeakTime).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}</span>
                      <span className="text-white/70">EST. {formatNumber(topic.predictedEngagement)} INT.</span>
                    </div>
                  </motion.div>
                ))}
                
                {isLoadingPredicted && Array(5).fill(0).map((_, i) => (
                  <div key={i} className="h-28 m-4 rounded-xl animate-pulse bg-white/5" />
                ))}
              </div>
            </div>
          </div>

        </div>
      </div>
    </Layout>
  );
}

// Helper component
function ActivityIcon({ score }: { score: number }) {
  if (score > 0.6) return <Activity className="w-5 h-5 text-emerald-400" />;
  if (score < 0.4) return <Activity className="w-5 h-5 text-rose-400" />;
  return <Activity className="w-5 h-5 text-yellow-400" />;
}
