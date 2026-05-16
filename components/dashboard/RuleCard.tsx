"use client";

import React from "react";
import { GlassCard } from "@/components/ui/GlassCard";
import { Badge } from "@/components/ui/Badge";
import { 
  Pencil, 
  Trash2, 
  TrendingUp, 
  AlertTriangle, 
  Clock, 
  ArrowRightLeft, 
  ShoppingCart,
  Zap
} from "lucide-react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface RuleCardProps {
  active?: boolean;
  token: {
    name: string;
    symbol: string;
    icon: string;
    strategy: string;
    strategyColor: string;
  };
  condition: {
    label: string;
    text: string;
    icon: React.ReactNode;
  };
  action: {
    label: string;
    text: string;
    amount?: string;
    asset?: string;
    route?: string;
    icon: React.ReactNode;
  };
  lastTriggered: string;
  metrics: {
    count: string;
  };
}

export const RuleCard = ({ 
  active = true, 
  token, 
  condition, 
  action, 
  lastTriggered, 
  metrics 
}: RuleCardProps) => {
  const [isOn, setIsOn] = React.useState(active);

  return (
    <div className="relative group">
      {/* Gradient Glow Border Effect */}
      <div className={cn(
        "absolute -inset-[1px] rounded-[22px] bg-gradient-to-r from-accent-purple via-accent-cyan to-accent-purple opacity-0 transition-opacity duration-500 blur-[2px]",
        isOn ? "opacity-40 group-hover:opacity-100" : "opacity-0"
      )} />
      
      <GlassCard 
        className={cn(
          "relative border-white/5 bg-background-dark/80 backdrop-blur-xl p-6 transition-all duration-300",
          !isOn && "opacity-60 grayscale-[0.5]"
        )}
        hoverGlow={false}
      >
        <div className="grid grid-cols-1 md:grid-cols-6 gap-6 items-center">
          
          {/* 1. Token Info */}
          <div className="flex items-center gap-4">
            <div className="relative">
              <div className="w-12 h-12 rounded-full bg-gradient-to-br from-white/10 to-white/5 p-[1px]">
                <div className="w-full h-full rounded-full bg-background-dark flex items-center justify-center overflow-hidden">
                  <img src={token.icon} alt={token.name} className="w-8 h-8 object-contain" />
                </div>
              </div>
              {isOn && (
                <div className="absolute -bottom-1 -right-1 w-4 h-4 rounded-full bg-accent-green border-2 border-background-dark animate-pulse" />
              )}
            </div>
            <div>
              <h4 className="text-sm font-bold flex items-center gap-1.5 whitespace-nowrap">
                {token.name} <span className="text-muted font-normal">({token.symbol})</span>
              </h4>
              <Badge 
                variant="outline" 
                className={cn(
                  "mt-1.5 text-[9px] uppercase tracking-tighter py-0 px-2 border-none",
                  token.strategyColor
                )}
              >
                {token.strategy}
              </Badge>
            </div>
          </div>

          {/* 2. IF Condition */}
          <div className="space-y-1">
            <span className="text-[10px] font-bold text-muted uppercase tracking-widest">If Condition</span>
            <div className="flex items-start gap-2">
              <div className="mt-0.5 text-accent-purple">{condition.icon}</div>
              <p className="text-xs font-medium leading-relaxed">{condition.text}</p>
            </div>
          </div>

          {/* 3. THEN Action */}
          <div className="space-y-1">
            <span className="text-[10px] font-bold text-muted uppercase tracking-widest">Then Action</span>
            <div className="flex items-start gap-2">
              <div className="mt-0.5 text-accent-cyan">{action.icon}</div>
              <div>
                <p className="text-xs font-medium leading-relaxed">{action.text}</p>
                {(action.amount || action.asset) && (
                  <p className="text-[10px] text-muted mt-0.5">
                    {action.amount} {action.asset} {action.route && `via ${action.route}`}
                  </p>
                )}
              </div>
            </div>
          </div>

          {/* 4. Last Triggered */}
          <div className="space-y-1">
            <span className="text-[10px] font-bold text-muted uppercase tracking-widest">Last Triggered</span>
            <p className="text-xs font-mono text-muted">{lastTriggered}</p>
          </div>

          {/* 5. Metrics */}
          <div className="space-y-1">
            <span className="text-[10px] font-bold text-muted uppercase tracking-widest">Metrics</span>
            <div className="flex items-center gap-1.5">
              <span className="text-xs font-medium text-muted">Triggered</span>
              <span className="text-xs font-bold text-accent-green">{metrics.count}</span>
            </div>
          </div>

          {/* 6. Controls */}
          <div className="flex items-center justify-end gap-6">
            <div className="flex flex-col items-center gap-1.5">
              <span className="text-[9px] font-bold text-muted uppercase tracking-widest">Status</span>
              <button 
                onClick={() => setIsOn(!isOn)}
                className={cn(
                  "w-10 h-5 rounded-full relative transition-colors duration-300 flex items-center px-0.5",
                  isOn ? "bg-accent-purple shadow-[0_0_10px_rgba(139,92,246,0.3)]" : "bg-white/10"
                )}
              >
                <motion.div 
                  animate={{ x: isOn ? 20 : 0 }}
                  transition={{ type: "spring", stiffness: 500, damping: 30 }}
                  className="w-4 h-4 rounded-full bg-white shadow-sm"
                />
              </button>
            </div>
            
            <div className="flex items-center gap-2 p-1 rounded-xl bg-white/[0.03] border border-white/5">
              <button className="p-2 rounded-lg hover:bg-white/5 text-muted hover:text-white transition-colors">
                <Pencil size={14} />
              </button>
              <button className="p-2 rounded-lg hover:bg-red-500/10 text-muted hover:text-red-400 transition-colors">
                <Trash2 size={14} />
              </button>
            </div>
          </div>

        </div>
      </GlassCard>
    </div>
  );
};
