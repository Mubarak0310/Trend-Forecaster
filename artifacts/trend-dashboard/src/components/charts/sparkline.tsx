import { ResponsiveContainer, LineChart, Line, YAxis } from "recharts";

interface SparklineProps {
  data: { time: string; value: number }[];
  color?: string;
  height?: number;
}

export function Sparkline({ data, color = "#8b5cf6", height = 40 }: SparklineProps) {
  // Ensure we have data
  if (!data || data.length === 0) {
    return <div style={{ height }} className="w-full bg-white/5 rounded animate-pulse" />;
  }

  // Calculate domain to give some padding top and bottom
  const values = data.map(d => d.value);
  const min = Math.min(...values);
  const max = Math.max(...values);
  const padding = (max - min) * 0.1;

  return (
    <div style={{ height }} className="w-full">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={data}>
          <YAxis domain={[min - padding, max + padding]} hide />
          <Line 
            type="monotone" 
            dataKey="value" 
            stroke={color} 
            strokeWidth={2} 
            dot={false} 
            isAnimationActive={true}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
