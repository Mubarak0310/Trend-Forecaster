import { useState, useEffect } from "react";
import { Layout } from "@/components/layout";
import { useGetRankedHashtags, useGetHashtagHistory } from "@workspace/api-client-react";
import { HistoryChart } from "@/components/charts/history-chart";
import { cn, formatNumber } from "@/lib/utils";
import { BarChart2, Search, ArrowUpRight, Loader2, Calendar } from "lucide-react";

export default function Reports() {
  const [search, setSearch] = useState("");
  const [selectedTag, setSelectedTag] = useState<string | null>(null);

  const { data: rankedTags, isLoading: isLoadingRanked } = useGetRankedHashtags();
  
  // Set initial selected tag when data loads
  useEffect(() => {
    if (rankedTags && rankedTags.length > 0 && !selectedTag) {
      setSelectedTag(rankedTags[0].tag);
    }
  }, [rankedTags, selectedTag]);

  // Only fetch history if we have a selected tag
  const { data: history, isLoading: isLoadingHistory, isFetching } = useGetHashtagHistory(
    selectedTag || "", 
    { query: { enabled: !!selectedTag } }
  );

  const filteredTags = rankedTags?.filter(t => 
    t.tag.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <Layout>
      <div className="h-[calc(100vh-8rem)] flex flex-col">
        <div className="mb-6">
          <h1 className="text-3xl font-bold font-sans tracking-tight text-white mb-2">Historical Analytics</h1>
          <p className="text-muted-foreground">Deep dive into 24-hour performance metrics and lifecycle evolution.</p>
        </div>

        <div className="flex-1 grid grid-cols-1 lg:grid-cols-3 gap-8 min-h-0">
          
          {/* Left Column: Ranked List */}
          <div className="glass-panel rounded-2xl flex flex-col overflow-hidden h-full">
            <div className="p-4 border-b border-white/10 bg-black/20">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <input 
                  type="text" 
                  placeholder="Search hashtags..." 
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="w-full bg-white/5 border border-white/10 rounded-lg pl-10 pr-4 py-2 text-sm text-white focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-transparent transition-all"
                />
              </div>
            </div>
            
            <div className="flex-1 overflow-y-auto p-2">
              {isLoadingRanked ? (
                <div className="flex justify-center p-8"><Loader2 className="w-6 h-6 animate-spin text-primary" /></div>
              ) : (
                <div className="space-y-1">
                  {filteredTags?.map((item) => (
                    <button
                      key={item.tag}
                      onClick={() => setSelectedTag(item.tag)}
                      className={cn(
                        "w-full text-left px-4 py-3 rounded-xl flex items-center justify-between transition-all duration-200 group",
                        selectedTag === item.tag 
                          ? "bg-primary/20 border border-primary/30" 
                          : "hover:bg-white/5 border border-transparent"
                      )}
                    >
                      <div className="flex items-center gap-3">
                        <span className="text-sm font-mono text-muted-foreground w-6 text-right">
                          {item.rank}
                        </span>
                        <div>
                          <div className={cn("font-bold font-mono", selectedTag === item.tag ? "text-primary" : "text-white")}>
                            #{item.tag}
                          </div>
                          <div className="text-xs text-muted-foreground">
                            {formatNumber(item.engagement)} interactions
                          </div>
                        </div>
                      </div>
                      
                      <div className="flex flex-col items-end">
                        <div className={cn(
                          "px-2 py-0.5 rounded text-xs font-bold mb-1 border",
                          item.tier === 'high' ? "bg-primary/20 text-primary border-primary/30" : 
                          item.tier === 'medium' ? "bg-yellow-500/20 text-yellow-400 border-yellow-500/30" : 
                          "bg-white/10 text-muted-foreground border-white/20"
                        )}>
                          {item.trendScore}%
                        </div>
                      </div>
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Right Column: Detailed Chart Area */}
          <div className="lg:col-span-2 glass-panel rounded-2xl flex flex-col overflow-hidden h-full relative">
            {isFetching && (
              <div className="absolute top-4 right-4 z-10">
                <Loader2 className="w-5 h-5 animate-spin text-primary" />
              </div>
            )}
            
            {history ? (
              <>
                <div className="p-8 border-b border-white/10 bg-black/20 flex justify-between items-start">
                  <div>
                    <h2 className="text-4xl font-bold font-mono text-white mb-2 neon-text">#{history.tag}</h2>
                    <div className="flex items-center gap-4 text-sm font-mono text-muted-foreground">
                      <span className="flex items-center gap-1">
                        <Calendar className="w-4 h-4" /> Last 24 Hours
                      </span>
                      <span className="flex items-center gap-1 text-primary">
                        <ArrowUpRight className="w-4 h-4" /> Peak: {new Date(history.peakHour).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}
                      </span>
                    </div>
                  </div>
                  
                  <div className="text-right">
                    <div className="text-sm text-muted-foreground mb-1 uppercase tracking-wider">Total Reach</div>
                    <div className="text-3xl font-bold text-white">{formatNumber(history.totalEngagement)}</div>
                  </div>
                </div>

                <div className="flex-1 p-6 min-h-0 flex flex-col">
                  <div className="flex-1 w-full relative">
                    <HistoryChart data={history.dataPoints} />
                  </div>
                  
                  {/* Summary Stats Row */}
                  <div className="grid grid-cols-4 gap-4 mt-6 pt-6 border-t border-white/10">
                    <div>
                      <div className="text-xs text-muted-foreground mb-1">Total Posts</div>
                      <div className="text-xl font-bold text-white font-mono">
                        {formatNumber(history.dataPoints.reduce((acc, curr) => acc + curr.posts, 0))}
                      </div>
                    </div>
                    <div>
                      <div className="text-xs text-muted-foreground mb-1">Total Likes</div>
                      <div className="text-xl font-bold text-white font-mono">
                        {formatNumber(history.dataPoints.reduce((acc, curr) => acc + curr.likes, 0))}
                      </div>
                    </div>
                    <div>
                      <div className="text-xs text-muted-foreground mb-1">Total Shares</div>
                      <div className="text-xl font-bold text-white font-mono">
                        {formatNumber(history.dataPoints.reduce((acc, curr) => acc + curr.shares, 0))}
                      </div>
                    </div>
                    <div>
                      <div className="text-xs text-muted-foreground mb-1">Avg Score</div>
                      <div className="text-xl font-bold text-emerald-400 font-mono">
                        {(history.dataPoints.reduce((acc, curr) => acc + curr.trendScore, 0) / history.dataPoints.length).toFixed(1)}%
                      </div>
                    </div>
                  </div>
                </div>
              </>
            ) : (
              <div className="flex-1 flex flex-col items-center justify-center text-muted-foreground">
                <BarChart2 className="w-16 h-16 mb-4 opacity-20" />
                <p>Select a hashtag to view detailed analytics</p>
              </div>
            )}
          </div>
          
        </div>
      </div>
    </Layout>
  );
}
