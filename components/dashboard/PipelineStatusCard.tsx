"use client";

import React from "react";
import { GlassCard } from "@/components/ui/GlassCard";
import { Filter, BellRing } from "lucide-react";

export const PipelineStatusCard = () => {
  return (
    <GlassCard className="p-6 border-white/5 bg-background-dark/80 backdrop-blur-xl" hoverGlow={false}>
      <h3 className="text-sm font-bold mb-6 flex items-center gap-2">
        Pipeline Status
      </h3>
      
      <div className="relative">
        {/* Connecting Line */}
        <div className="absolute left-6 top-6 bottom-6 w-0.5 bg-gradient-to-b from-accent-purple via-accent-cyan to-accent-yellow opacity-50" />

        <div className="space-y-4">
          {/* Step 1 */}
          <div className="relative z-10 flex items-start gap-4 p-4 rounded-xl bg-white/[0.02] border border-white/5 hover:bg-white/[0.04] transition-colors">
            <div className="w-10 h-10 rounded-xl bg-accent-purple/10 border border-accent-purple/20 flex items-center justify-center shrink-0 shadow-[0_0_15px_rgba(139,92,246,0.15)]">
              <Filter size={18} className="text-accent-purple" />
            </div>
            <div>
              <h4 className="text-sm font-bold">Filter: &gt; 5 SOL Buy</h4>
              <p className="text-[11px] text-muted mt-1 leading-relaxed">Ingesting raw Solana events...</p>
            </div>
          </div>

          {/* Step 2 */}
          <div className="relative z-10 flex items-start gap-4 p-4 rounded-xl bg-white/[0.02] border border-white/5 hover:bg-white/[0.04] transition-colors">
            <div className="w-10 h-10 rounded-xl bg-accent-yellow/10 border border-accent-yellow/20 flex items-center justify-center shrink-0 shadow-[0_0_15px_rgba(234,179,8,0.15)]">
              <BellRing size={18} className="text-accent-yellow" />
            </div>
            <div>
              <h4 className="text-sm font-bold">Action: Discord Webhook</h4>
              <p className="text-[11px] text-muted mt-1 leading-relaxed">Pushing to #live-alerts</p>
            </div>
          </div>
        </div>
      </div>
    </GlassCard>
  );
};
