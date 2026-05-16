"use client";

import React from "react";
import { cn } from "@/lib/utils";
import { GlassCard } from "@/components/ui/GlassCard";
import { Button } from "@/components/ui/Button";
import { TrendingUp, TrendingDown } from "lucide-react";

interface TokenCardProps {
  name: string;
  symbol: string;
  price: string;
  change: string;
  isPositive: boolean;
  icon: string;
  isActiveNode?: boolean;
}

export const TokenCard = ({ name, symbol, price, change, isPositive, icon, isActiveNode }: TokenCardProps) => {
  return (
    <div className={cn(
      "p-6 border rounded-2xl transition-all relative group",
      isActiveNode ? "bg-[#111c21] border-accent-cyan/20" : "bg-white/[0.01] border-white/[0.05] hover:bg-white/[0.02]"
    )}>
      <div className="flex items-center gap-4 mb-6">
        <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center overflow-hidden border border-white/10 relative">
           <div className="absolute inset-0 bg-accent-cyan/10 blur-[10px]" />
           <img src={icon} alt={name} className="w-6 h-6 object-contain relative z-10" />
        </div>
        <div className="flex-1">
          <div className="flex items-center justify-between">
            <h4 className="text-sm font-bold text-white/90 group-hover:text-white transition-colors">${symbol}</h4>
            <span className="text-xs font-mono text-white/60">{price}</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-[10px] text-white/30 font-bold uppercase tracking-wider">{name}</span>
            <span className={`text-[10px] font-bold flex items-center gap-0.5 ${isPositive ? "text-accent-cyan" : "text-red-400"}`}>
              {change}
            </span>
          </div>
        </div>
      </div>

      {/* Mini Chart Placeholder */}
      <div className="h-14 w-full mb-6 relative">
         <svg className="w-full h-full" viewBox="0 0 100 40">
            <path 
              d={isPositive ? "M0 35 L20 25 L40 30 L60 15 L80 20 L100 5" : "M0 5 L20 25 L40 15 L60 30 L80 25 L100 35"} 
              fill="none" 
              stroke={isPositive ? "#22d3ee" : "#f87171"} 
              strokeWidth="2"
              className={isPositive ? "drop-shadow-[0_0_8px_rgba(34,211,238,0.5)]" : ""}
            />
         </svg>
      </div>

      <Button 
        variant="outline" 
        className={cn(
          "w-full text-[10px] uppercase tracking-[0.2em] font-bold py-5 rounded-lg border-white/5 transition-all",
          isActiveNode ? "bg-accent-cyan text-black hover:bg-accent-cyan/90 border-none" : "bg-white/5 hover:bg-white/10 text-white/60 hover:text-white"
        )}
      >
        {isActiveNode ? "Active Node" : "Manage Rules"}
      </Button>
    </div>
  );
};
