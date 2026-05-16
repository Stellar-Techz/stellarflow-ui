"use client";

import React from "react";
import { GlassCard } from "@/components/ui/GlassCard";
import { Badge } from "@/components/ui/Badge";
import { Sparkles, Plus, TrendingUp, Anchor } from "lucide-react";
import { Button } from "@/components/ui/Button";

export const AISuggestions = () => {
  return (
    <GlassCard className="p-8 border-accent-cyan/20 bg-accent-cyan/[0.02] mb-12" hoverGlow={false}>
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-8">
        <div>
          <div className="flex items-center gap-2 text-accent-cyan mb-1">
            <Sparkles size={18} />
            <h3 className="font-bold text-xl uppercase tracking-tight">AI Intelligence</h3>
          </div>
          <p className="text-sm text-muted">Leverage neural networks to optimize your velocity</p>
        </div>
        <Button variant="secondary" className="bg-accent-cyan/10 text-accent-cyan border-accent-cyan/20 hover:bg-accent-cyan/20 px-4 py-2 text-xs">
          Let AI Suggest Smart Rules for this Token
        </Button>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <SuggestionCard 
          tag="SCALP MODE"
          title="Momentum Reversal"
          desc="AI detects oversold conditions and triggers a buy-back strategy when volume spikes."
          icon={<TrendingUp size={20} className="text-accent-green" />}
        />
        <SuggestionCard 
          tag="TRACKER"
          title="Whale Tail Tracking"
          desc="Automatically shadow high-conviction wallet entries with custom slippage protection."
          icon={<Anchor size={20} className="text-accent-purple" />}
        />
      </div>
    </GlassCard>
  );
};

const SuggestionCard = ({ tag, title, desc, icon }: any) => (
  <div className="p-5 rounded-2xl border border-white/5 bg-white/[0.02] hover:bg-white/[0.04] transition-all group cursor-pointer">
    <div className="flex justify-between items-start mb-4">
      <Badge variant="outline" className="text-[9px] px-2 py-0.5 opacity-60 group-hover:opacity-100 transition-opacity">{tag}</Badge>
      <div className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center group-hover:scale-110 transition-transform">
        <Plus size={16} className="text-muted group-hover:text-white" />
      </div>
    </div>
    <div className="flex items-center gap-3 mb-2">
      {icon}
      <h4 className="font-bold text-white/90">{title}</h4>
    </div>
    <p className="text-xs text-muted leading-relaxed">{desc}</p>
  </div>
);
