"use client";

import React from "react";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/Badge";
import { Download, Plus, Zap, Activity as ActivityIcon, CheckCircle2, AlertCircle, Clock, Settings, RefreshCw } from "lucide-react";

const activities = [
  {
    status: "TRIGGERED",
    time: "JUST NOW",
    message: "$PEPE Whale Buy detected → Telegram alert sent",
    type: "cyan",
    icon: <Zap size={14} />,
    statusIcon: <CheckCircle2 size={12} className="text-accent-green" />
  },
  {
    status: "ACTIVE",
    time: "12M AGO",
    message: "Limit order monitoring for $SOLANA dip below $135",
    type: "purple",
    icon: <RefreshCw size={14} className="animate-spin-slow" />,
    statusIcon: <RefreshCw size={12} className="text-accent-purple" />
  },
  {
    status: "EXECUTED",
    time: "1H AGO",
    message: "Portfolio rebalance complete: $BAGFLOW swap successful",
    type: "muted",
    icon: <CheckCircle2 size={14} />,
    statusIcon: <CheckCircle2 size={12} className="text-white/40" />
  },
  {
    status: "ALERT",
    time: "3H AGO",
    message: "$NYAN 24h volume spike detected (+300%)",
    type: "red",
    icon: <AlertCircle size={14} />,
    statusIcon: <Settings size={12} className="text-red-400" />
  },
  {
    status: "EXECUTED",
    time: "5H AGO",
    message: "Auto-sell rule: $WOJAK trailing stop-loss triggered at +50%",
    type: "muted",
    icon: <CheckCircle2 size={14} />,
    statusIcon: <CheckCircle2 size={12} className="text-white/40" />
  }
];

export const ActivityFeed = () => {
  return (
    <aside className="w-[380px] border-l border-white/5 bg-[#0b0b0f] flex flex-col h-[calc(100vh-64px)] sticky top-16 hidden 2xl:flex">
      <div className="p-8">
        <h3 className="text-xl font-bold flex items-center gap-3 text-white">
          <Clock size={22} className="text-white/40" />
          Activity
        </h3>
      </div>

      <div className="flex-1 overflow-y-auto px-8 space-y-4 pb-8">
        {activities.map((item, i) => (
          <div 
            key={i}
            className={cn(
              "p-5 rounded-2xl border bg-white/[0.01] hover:bg-white/[0.03] transition-all group cursor-pointer",
              item.type === "cyan" ? "border-accent-cyan/20" : "border-white/[0.05]"
            )}
          >
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <span className={cn(
                  "text-[9px] font-black uppercase tracking-[0.15em]",
                  item.type === "cyan" ? "text-accent-cyan" :
                  item.type === "purple" ? "text-accent-purple" :
                  item.type === "red" ? "text-red-400" : "text-white/30"
                )}>
                  {item.status} • {item.time}
                </span>
              </div>
              {item.statusIcon}
            </div>
            <p className="text-[13px] leading-relaxed text-white/70 group-hover:text-white transition-colors font-medium">
              <span className="font-bold text-white">{item.message.split(' ')[0]}</span> {item.message.split(' ').slice(1).join(' ')}
            </p>
          </div>
        ))}

        <div className="pt-4 text-center">
          <button className="text-[10px] uppercase font-bold tracking-[0.2em] text-white/20 hover:text-white transition-all">
            Download CSV History
          </button>
        </div>
      </div>

      <div className="p-8 pt-0 mt-auto">
        <button className="w-full bg-accent-cyan text-black font-bold py-5 rounded-full flex items-center justify-center gap-2 shadow-[0_0_30px_rgba(34,211,238,0.2)] hover:scale-[1.02] active:scale-[0.98] transition-all text-sm uppercase tracking-widest">
          <Plus size={20} className="stroke-[3]" />
          Create New Rule
        </button>
      </div>
    </aside>
  );
};
