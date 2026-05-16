"use client";

import React from "react";
import { GlassCard } from "@/components/ui/GlassCard";
import { Zap, ShieldCheck, Users, Puzzle, Check } from "lucide-react";
import { motion } from "framer-motion";

export const FeatureGrid = () => {
  return (
    <section className="py-24 px-6 relative">
       {/* Background ambient glow */}
       <div className="absolute bottom-0 right-0 w-[600px] h-[600px] bg-accent-cyan/5 blur-[120px] rounded-full -z-10" />

      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-4">Static Bags vs Programmable Flows</h2>
          <p className="text-muted text-lg max-w-2xl mx-auto">
            Stop letting your assets sit idle. Upgrade to high-velocity strategies that react to market movements in real-time.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Card 1: High-Velocity Triggers */}
          <GlassCard className="relative overflow-hidden group">
            <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:opacity-20 transition-opacity">
              <Zap size={120} className="text-accent-cyan" />
            </div>
            <div className="relative z-10">
              <div className="w-12 h-12 rounded-xl bg-accent-cyan/10 flex items-center justify-center mb-6 border border-accent-cyan/20">
                <Zap className="text-accent-cyan" size={24} />
              </div>
              <h3 className="text-2xl font-bold mb-4">High-Velocity Triggers</h3>
              <p className="text-muted mb-6">
                Execute trades and rebalances with millisecond precision based on on-chain data, price movements, and social signals.
              </p>
              <ul className="space-y-3 mb-8">
                <li className="flex items-center gap-3 text-sm text-green-400/90">
                  <Check size={16} /> <span>Price Deviation Detection</span>
                </li>
                <li className="flex items-center gap-3 text-sm text-green-400/90">
                  <Check size={16} /> <span>Liquidity Pool Monitoring</span>
                </li>
                <li className="flex items-center gap-3 text-sm text-green-400/90">
                  <Check size={16} /> <span>Whale Alert Integrations</span>
                </li>
              </ul>
              {/* Mini graph representation */}
              <div className="h-20 w-full bg-white/5 rounded-xl border border-white/10 flex items-end px-4 py-2 gap-1">
                 {[40, 70, 45, 90, 65, 80, 100].map((h, i) => (
                    <motion.div 
                      key={i}
                      initial={{ height: 0 }}
                      whileInView={{ height: `${h}%` }}
                      className="flex-1 bg-accent-cyan/40 rounded-t-sm"
                    />
                 ))}
              </div>
            </div>
          </GlassCard>

          {/* Card 2: Programmable Safety */}
          <GlassCard className="relative group">
            <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:opacity-20 transition-opacity">
              <ShieldCheck size={120} className="text-accent-purple" />
            </div>
            <div className="relative z-10">
              <div className="w-12 h-12 rounded-xl bg-accent-purple/10 flex items-center justify-center mb-6 border border-accent-purple/20">
                <ShieldCheck className="text-accent-purple" size={24} />
              </div>
              <h3 className="text-2xl font-bold mb-4">Programmable Safety</h3>
              <p className="text-muted mb-8">
                Build sophisticated stop-losses and risk-management protocols that protect your capital even while you sleep.
              </p>
              <div className="p-4 rounded-xl border border-white/5 bg-white/5 mb-6">
                 <div className="text-xs text-muted mb-2 font-mono uppercase tracking-tighter">Safety Protocol Active</div>
                 <div className="flex justify-between items-center">
                    <span className="text-sm font-medium">Auto-Exit at -15%</span>
                    <div className="w-12 h-6 rounded-full bg-accent-purple flex items-center px-1">
                       <div className="w-4 h-4 bg-white rounded-full ml-auto" />
                    </div>
                 </div>
              </div>
              <a href="#" className="text-accent-purple text-sm font-bold flex items-center gap-2 hover:gap-3 transition-all">
                Learn about BagGuard &rarr;
              </a>
            </div>
          </GlassCard>

          {/* Card 3: Creator Ecosystem */}
          <GlassCard className="group">
            <div className="w-12 h-12 rounded-xl bg-accent-cyan/10 flex items-center justify-center mb-6 border border-accent-cyan/20">
              <Users className="text-accent-cyan" size={24} />
            </div>
            <h3 className="text-2xl font-bold mb-4">Creator Ecosystem</h3>
            <p className="text-muted mb-8">
              Seamlessly integrate with top creator tokens and DAO infrastructures. Copy-trade top performers or build your own alpha flows.
            </p>
            <div className="flex -space-x-3">
               {[1, 2, 3, 4, 5].map(i => (
                  <div key={i} className="w-10 h-10 rounded-full border-2 border-background bg-gradient-to-br from-white/10 to-white/5 flex items-center justify-center overflow-hidden">
                     <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${i}`} alt="Avatar" className="w-full h-full" />
                  </div>
               ))}
               <div className="w-10 h-10 rounded-full border-2 border-background bg-white/10 flex items-center justify-center text-[10px] font-bold">
                  +2.4k
               </div>
            </div>
          </GlassCard>

          {/* Card 4: Open Infrastructure */}
          <GlassCard className="group">
            <div className="w-12 h-12 rounded-xl bg-accent-purple/10 flex items-center justify-center mb-6 border border-accent-purple/20">
              <Puzzle className="text-accent-purple" size={24} />
            </div>
            <h3 className="text-2xl font-bold mb-4">Open Infrastructure</h3>
            <p className="text-muted mb-8">
              Extend BagFlow with custom scripts, webhooks, and API integrations. Built for developers, usable by everyone.
            </p>
            <div className="grid grid-cols-2 gap-3">
               {["Webhook", "Custom Script", "API Node", "Discord Bot"].map(tag => (
                  <div key={tag} className="px-3 py-2 rounded-lg bg-white/5 border border-white/10 text-xs text-center text-muted font-medium">
                     {tag}
                  </div>
               ))}
            </div>
          </GlassCard>
        </div>
      </div>
    </section>
  );
};
