import { ReactNode } from "react";
import { Sidebar } from "./sidebar";
import { motion } from "framer-motion";

interface LayoutProps {
  children: ReactNode;
}

export function Layout({ children }: LayoutProps) {
  return (
    <div className="min-h-screen bg-background text-foreground flex relative selection:bg-primary/30">
      {/* Background Image Element */}
      <div 
        className="fixed inset-0 z-0 opacity-20 pointer-events-none bg-cover bg-center mix-blend-screen"
        style={{ backgroundImage: `url(${import.meta.env.BASE_URL}images/bg-command.png)` }}
      />
      
      <Sidebar />
      
      <main className="flex-1 ml-64 min-h-screen relative z-10 flex flex-col">
        <div className="h-16 flex items-center px-8 border-b border-white/5 glass-panel sticky top-0 z-40">
          <div className="flex items-center gap-2 text-sm font-mono text-muted-foreground">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            LIVE DATA STREAM ACTIVE
          </div>
        </div>
        
        <motion.div 
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="p-8 flex-1"
        >
          {children}
        </motion.div>
      </main>
    </div>
  );
}
