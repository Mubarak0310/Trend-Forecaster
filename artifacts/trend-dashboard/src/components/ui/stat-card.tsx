import { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface StatCardProps {
  title: string;
  value: string | number;
  subtitle?: string;
  icon?: ReactNode;
  trend?: {
    value: number;
    isPositive: boolean;
  };
  className?: string;
}

export function StatCard({ title, value, subtitle, icon, trend, className }: StatCardProps) {
  return (
    <div className={cn("glass-panel p-6 rounded-2xl relative overflow-hidden group", className)}>
      <div className="absolute -right-6 -top-6 w-24 h-24 bg-primary/10 blur-2xl rounded-full transition-all duration-500 group-hover:bg-primary/20" />
      
      <div className="flex justify-between items-start mb-4">
        <h3 className="text-muted-foreground font-medium text-sm tracking-wide uppercase">{title}</h3>
        {icon && <div className="text-primary/70">{icon}</div>}
      </div>
      
      <div className="flex items-end gap-3">
        <div className="text-4xl font-bold font-mono tracking-tight text-white neon-text">
          {value}
        </div>
        {trend && (
          <div className={cn(
            "flex items-center text-sm font-medium mb-1 px-2 py-0.5 rounded-md",
            trend.isPositive ? "text-emerald-400 bg-emerald-400/10" : "text-rose-400 bg-rose-400/10"
          )}>
            {trend.isPositive ? '+' : '-'}{Math.abs(trend.value)}%
          </div>
        )}
      </div>
      
      {subtitle && (
        <p className="text-sm text-muted-foreground mt-2">{subtitle}</p>
      )}
    </div>
  );
}
