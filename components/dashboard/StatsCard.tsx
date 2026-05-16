"use client";

import React from "react";
import { GlassCard } from "@/components/ui/GlassCard";
import { cn } from "@/lib/utils";

interface StatsCardProps {
  label: string;
  value: string;
  subtext: string;
  icon: React.ReactNode;
  trend?: "up" | "down" | "neutral";
}

export const StatsCard = ({ label, value, subtext, icon, trend = "neutral" }: StatsCardProps) => {
  return (
    <div className="p-6 flex flex-col gap-1 border border-white/[0.05] bg-white/[0.01] rounded-2xl relative group hover:bg-white/[0.02] transition-all">
      <div className="flex justify-between items-start mb-6">
        <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/30">{label}</span>
        <div className="text-accent-cyan group-hover:scale-110 transition-transform">{icon}</div>
      </div>
      <div className="text-4xl font-bold mb-2 tracking-tight">{value}</div>
      <div className={cn(
        "text-[11px] font-medium",
        trend === "up" ? "text-accent-cyan" : 
        trend === "down" ? "text-red-400" : "text-accent-cyan/60"
      )}>
        {subtext}
      </div>
    </div>
  );
};
