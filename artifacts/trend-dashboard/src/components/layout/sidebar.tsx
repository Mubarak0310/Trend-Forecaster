import { Link, useLocation } from "wouter";
import { Activity, BarChart2, Settings, Hash, Zap } from "lucide-react";
import { cn } from "@/lib/utils";

const NAV_ITEMS = [
  { path: "/", icon: Activity, label: "Live Monitoring" },
  { path: "/reports", icon: BarChart2, label: "Historical Reports" },
  { path: "/settings", icon: Settings, label: "Settings" },
];

export function Sidebar() {
  const [location] = useLocation();

  return (
    <aside className="w-64 h-screen fixed left-0 top-0 glass-panel border-r border-white/10 z-50 flex flex-col">
      <div className="p-6 flex items-center gap-3">
        <div className="w-10 h-10 rounded-xl bg-primary/20 flex items-center justify-center neon-border">
          <Hash className="text-primary w-6 h-6" />
        </div>
        <div>
          <h1 className="font-bold text-lg leading-tight tracking-tight">VORTEX</h1>
          <p className="text-xs text-primary/80 font-mono tracking-wider">PREDICTION ENGINE</p>
        </div>
      </div>

      <nav className="flex-1 px-4 py-6 flex flex-col gap-2">
        {NAV_ITEMS.map((item) => {
          const isActive = location === item.path;
          const Icon = item.icon;
          
          return (
            <Link key={item.path} href={item.path} className={cn(
              "flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-300 group",
              isActive 
                ? "bg-primary/15 text-primary border border-primary/30 shadow-[0_0_15px_rgba(139,92,246,0.1)]" 
                : "text-muted-foreground hover:text-foreground hover:bg-white/5 border border-transparent"
            )}>
              <Icon className={cn("w-5 h-5 transition-transform duration-300", isActive ? "scale-110" : "group-hover:scale-110")} />
              <span className="font-medium">{item.label}</span>
              {isActive && (
                <div className="ml-auto w-1.5 h-1.5 rounded-full bg-primary shadow-[0_0_8px_rgba(139,92,246,0.8)]" />
              )}
            </Link>
          );
        })}
      </nav>

      <div className="p-6">
        <div className="p-4 rounded-xl bg-gradient-to-br from-primary/20 to-transparent border border-primary/20 relative overflow-hidden">
          <div className="absolute -right-4 -top-4 w-16 h-16 bg-primary/30 blur-2xl rounded-full pointer-events-none" />
          <div className="flex items-center gap-2 mb-2">
            <Zap className="w-4 h-4 text-primary" />
            <span className="text-sm font-bold text-primary">System Online</span>
          </div>
          <p className="text-xs text-muted-foreground font-mono">
            Model: VTX-4.2<br />
            Latency: 24ms
          </p>
        </div>
      </div>
    </aside>
  );
}
