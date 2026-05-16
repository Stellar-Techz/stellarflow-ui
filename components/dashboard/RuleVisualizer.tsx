"use client";

import React from "react";
import { cn } from "@/lib/utils";
import { GlassCard } from "@/components/ui/GlassCard";
import { ArrowRight, Zap, Filter, Bell, CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/Button";

export const RuleVisualizer = () => {
  return (
    <div className="mt-12 p-10 rounded-[2.5rem] border border-white/[0.05] bg-white/[0.01] relative overflow-hidden group">
      <div className="absolute inset-0 bg-gradient-to-br from-accent-purple/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-1000" />
      
      <h3 className="text-2xl font-bold mb-12 text-white/90">Active Rule Visualizer</h3>
      
      <div className="flex flex-col lg:flex-row items-center gap-8 relative z-10">
        <Node 
          label="TRIGGER" 
          value="Wallet Activity" 
          type="purple" 
        />
        
        <ArrowRight className="text-white/10 hidden lg:block stroke-[1.5]" size={24} />
        
        <Node 
          label="ACTION" 
          value="Filter Value > 5 SOL" 
          type="cyan" 
        />

        <ArrowRight className="text-white/10 hidden lg:block stroke-[1.5]" size={24} />

        <div className="flex flex-col gap-4 w-full lg:w-auto">
          <Node 
            label="SUCCESS" 
            value="Telegram Notification" 
            type="white" 
          />
        </div>

        <div className="lg:ml-auto w-full lg:w-auto pt-6 lg:pt-0">
          <Button variant="primary" className="w-full lg:w-auto bg-[#c084fc] hover:bg-[#a855f7] text-[#1a0b2e] font-black uppercase tracking-[0.1em] px-10 py-7 rounded-xl transition-all shadow-[0_0_30px_rgba(192,132,252,0.3)] border-none">
            Edit Active Flow
          </Button>
        </div>
      </div>
    </div>
  );
};

const Node = ({ label, value, type }: any) => {
  const styles: any = {
    purple: "border-accent-purple/40 bg-[#1a0b2e] text-white",
    cyan: "border-accent-cyan/40 bg-[#0b1a1e] text-white",
    white: "border-white/20 bg-[#242424] text-white",
  };

  const labelColors: any = {
    purple: "text-accent-purple",
    cyan: "text-accent-cyan",
    white: "text-white/40",
  };

  return (
    <div className={cn(
      "p-6 rounded-xl border flex flex-col gap-2 min-w-[240px] w-full lg:w-auto relative",
      styles[type]
    )}>
      {type === "purple" && <div className="absolute left-0 top-1/4 bottom-1/4 w-[3px] bg-accent-purple rounded-full" />}
      {type === "cyan" && <div className="absolute left-0 top-1/4 bottom-1/4 w-[3px] bg-accent-cyan rounded-full" />}
      
      <div className={cn("text-[10px] font-black tracking-[0.2em] uppercase", labelColors[type])}>{label}</div>
      <div className="text-sm font-bold tracking-tight">{value}</div>
    </div>
  );
};
