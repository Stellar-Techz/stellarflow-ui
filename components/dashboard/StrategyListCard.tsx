"use client";

import React from "react";
import { GlassCard } from "@/components/ui/GlassCard";
import { Badge } from "@/components/ui/Badge";
import { motion } from "framer-motion";

export const StrategyListCard = () => {
  return (
    <GlassCard className="p-6 border-white/5 bg-background-dark/80 backdrop-blur-xl" hoverGlow={false}>
      <h3 className="text-sm font-bold mb-6 flex items-center gap-2">
        Active Strategies
      </h3>
      
      <div className="space-y-6">
        {/* Strategy 1 */}
        <div>
          <div className="flex items-center justify-between mb-3">
            <span className="text-sm font-medium">Whale Tracker V1</span>
            <Badge variant="outline" className="text-[9px] uppercase tracking-wider text-accent-green bg-accent-green/10 border-accent-green/20">
              Active
            </Badge>
          </div>
          <div className="h-1 w-full bg-white/5 rounded-full overflow-hidden">
            <motion.div 
              initial={{ width: 0 }}
              animate={{ width: "85%" }}
              transition={{ duration: 1, ease: "easeOut" }}
              className="h-full bg-gradient-to-r from-accent-purple to-accent-cyan shadow-[0_0_10px_rgba(34,211,238,0.5)]"
            />
          </div>
        </div>

        {/* Strategy 2 */}
        <div>
          <div className="flex items-center justify-between mb-3">
            <span className="text-sm font-medium">Arbitrage Sniffer</span>
            <Badge variant="outline" className="text-[9px] uppercase tracking-wider text-accent-green bg-accent-green/10 border-accent-green/20">
              Active
            </Badge>
          </div>
          <div className="h-1 w-full bg-white/5 rounded-full overflow-hidden">
            <motion.div 
              initial={{ width: 0 }}
              animate={{ width: "60%" }}
              transition={{ duration: 1, delay: 0.2, ease: "easeOut" }}
              className="h-full bg-gradient-to-r from-accent-purple to-accent-purple shadow-[0_0_10px_rgba(139,92,246,0.5)]"
            />
          </div>
        </div>
      </div>
    </GlassCard>
  );
};
