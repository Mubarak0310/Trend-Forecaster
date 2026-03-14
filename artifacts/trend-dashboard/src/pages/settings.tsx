import { Layout } from "@/components/layout";
import { Save, Bell, RefreshCw, LayoutTemplate } from "lucide-react";

export default function Settings() {
  return (
    <Layout>
      <div className="max-w-4xl mx-auto space-y-8">
        <div>
          <h1 className="text-3xl font-bold font-sans tracking-tight text-white mb-2">System Settings</h1>
          <p className="text-muted-foreground">Configure prediction engine parameters and interface preferences.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          
          <div className="md:col-span-2 space-y-6">
            
            {/* Engine Config */}
            <div className="glass-panel p-8 rounded-2xl space-y-6">
              <div className="flex items-center gap-3 border-b border-white/10 pb-4">
                <RefreshCw className="w-5 h-5 text-primary" />
                <h2 className="text-xl font-bold text-white">Engine Configuration</h2>
              </div>
              
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <div>
                    <h3 className="font-medium text-white">Data Sync Interval</h3>
                    <p className="text-sm text-muted-foreground">How often the dashboard fetches new data</p>
                  </div>
                  <select className="bg-background border border-white/20 text-white rounded-lg px-4 py-2 outline-none focus:border-primary transition-colors">
                    <option>10 Seconds</option>
                    <option selected>30 Seconds</option>
                    <option>1 Minute</option>
                    <option>5 Minutes</option>
                  </select>
                </div>
                
                <div className="flex justify-between items-center">
                  <div>
                    <h3 className="font-medium text-white">Prediction Window</h3>
                    <p className="text-sm text-muted-foreground">Time horizon for viral probability modeling</p>
                  </div>
                  <select className="bg-background border border-white/20 text-white rounded-lg px-4 py-2 outline-none focus:border-primary transition-colors">
                    <option>12 Hours</option>
                    <option selected>24 Hours</option>
                    <option>48 Hours</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Interface Config */}
            <div className="glass-panel p-8 rounded-2xl space-y-6">
              <div className="flex items-center gap-3 border-b border-white/10 pb-4">
                <LayoutTemplate className="w-5 h-5 text-primary" />
                <h2 className="text-xl font-bold text-white">Interface Preferences</h2>
              </div>
              
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <div>
                    <h3 className="font-medium text-white">Compact Mode</h3>
                    <p className="text-sm text-muted-foreground">Reduce padding for higher data density</p>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input type="checkbox" value="" className="sr-only peer" />
                    <div className="w-11 h-6 bg-white/10 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
                  </label>
                </div>
                
                <div className="flex justify-between items-center">
                  <div>
                    <h3 className="font-medium text-white">Animations</h3>
                    <p className="text-sm text-muted-foreground">Enable chart and UI transitions</p>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input type="checkbox" value="" className="sr-only peer" defaultChecked />
                    <div className="w-11 h-6 bg-white/10 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
                  </label>
                </div>
              </div>
            </div>

            <div className="flex justify-end pt-4">
              <button className="bg-primary hover:bg-primary/80 text-white font-bold py-3 px-8 rounded-xl shadow-[0_0_20px_rgba(139,92,246,0.3)] transition-all flex items-center gap-2">
                <Save className="w-4 h-4" /> Save Configuration
              </button>
            </div>
            
          </div>

          <div className="space-y-6">
            <div className="glass-panel p-6 rounded-2xl bg-primary/5 border-primary/20">
              <div className="flex items-center gap-2 mb-4">
                <Bell className="w-5 h-5 text-amber-400" />
                <h3 className="font-bold text-white">Alert Rules</h3>
              </div>
              <p className="text-sm text-muted-foreground mb-4">
                Configure triggers for automated system notifications when specific thresholds are breached.
              </p>
              
              <div className="space-y-3">
                <div className="bg-black/30 p-3 rounded-lg border border-white/5 text-sm">
                  <span className="text-primary font-mono font-bold">IF</span> Probability &gt; 80%
                  <br/>
                  <span className="text-primary font-mono font-bold">THEN</span> Send Webhook
                </div>
                <div className="bg-black/30 p-3 rounded-lg border border-white/5 text-sm">
                  <span className="text-primary font-mono font-bold">IF</span> Growth (1h) &gt; 500%
                  <br/>
                  <span className="text-primary font-mono font-bold">THEN</span> Dashboard Alert
                </div>
              </div>
              
              <button className="w-full mt-4 py-2 border border-white/10 rounded-lg text-sm hover:bg-white/5 transition-colors text-white">
                + Add Rule
              </button>
            </div>
          </div>

        </div>
      </div>
    </Layout>
  );
}
