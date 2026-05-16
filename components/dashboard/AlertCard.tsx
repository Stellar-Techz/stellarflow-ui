"use client";

import React from "react";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/Badge";
import { 
  Zap, 
  Activity, 
  ShieldAlert, 
  ArrowUpRight, 
  Rocket, 
  MoreVertical,
  Clock
} from "lucide-react";

export type AlertStatus = "SUCCESS" | "EXECUTED" | "BLOCKED" | "CONFIRMED";
export type AlertType = "RULE_TRIGGERED" | "WHALE_DETECTED" | "SECURITY_ALERT" | "WITHDRAWAL" | "TAKE_PROFIT";

interface AlertCardProps {
  type: AlertType;
  title: string;
  timestamp: string;
  description: string;
  status: AlertStatus;
  details?: {
    label: string;
    value: string;
  }[];
}

const statusConfig = {
  SUCCESS: {
    color: "bg-accent-green/10 text-accent-green border-accent-green/20",
    label: "SUCCESS"
  },
  EXECUTED: {
    color: "bg-accent-cyan/10 text-accent-cyan border-accent-cyan/20",
    label: "EXECUTED"
  },
  BLOCKED: {
    color: "bg-red-500/10 text-red-500 border-red-500/20",
    label: "BLOCKED"
  },
  CONFIRMED: {
    color: "bg-accent-green/10 text-accent-green/80 border-accent-green/20",
    label: "CONFIRMED"
  }
};

const typeConfig = {
  RULE_TRIGGERED: {
    icon: <Zap size={18} className="text-accent-cyan" />,
    iconBg: "bg-accent-cyan/10"
  },
  WHALE_DETECTED: {
    icon: <Activity size={18} className="text-accent-purple" />,
    iconBg: "bg-accent-purple/10"
  },
  SECURITY_ALERT: {
    icon: <ShieldAlert size={18} className="text-white/40" />,
    iconBg: "bg-white/5"
  },
  WITHDRAWAL: {
    icon: <ArrowUpRight size={18} className="text-accent-green" />,
    iconBg: "bg-accent-green/10"
  },
  TAKE_PROFIT: {
    icon: <Rocket size={18} className="text-accent-cyan" />,
    iconBg: "bg-accent-cyan/10"
  }
};

export const AlertCard = ({ type, title, timestamp, description, status, details }: AlertCardProps) => {
  const { icon, iconBg } = typeConfig[type];
  const statusStyle = statusConfig[status];

  return (
    <div className="group relative">
      {/* Glow Effect on Hover */}
      <div className="absolute -inset-0.5 bg-gradient-to-r from-accent-purple/20 to-accent-cyan/20 rounded-[2rem] opacity-0 group-hover:opacity-100 transition duration-500 blur-xl" />
      
      <div className="relative flex items-start gap-4 p-5 rounded-2xl bg-[#111118]/80 border border-white/[0.05] backdrop-blur-sm group-hover:border-accent-cyan/30 group-hover:shadow-[0_0_20px_rgba(34,211,238,0.1)] transition-all duration-300">
        {/* Left Accent Glow Line */}
        <div className="absolute left-0 top-1/4 bottom-1/4 w-[2px] bg-gradient-to-b from-transparent via-accent-cyan/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
        {/* Icon Container */}
        <div className={cn("mt-1 p-3 rounded-xl flex-shrink-0", iconBg)}>
          {icon}
        </div>

        {/* Content */}
        <div className="flex-1 min-w-0">
          <div className="flex items-center justify-between mb-1 gap-4">
            <h3 className="text-sm font-semibold text-white/90 truncate group-hover:text-white transition-colors">
              {title}
            </h3>
            <span className="text-[10px] font-medium text-white/20 uppercase tracking-wider flex items-center gap-1.5 whitespace-nowrap">
              <Clock size={10} />
              {timestamp}
            </span>
          </div>

          <p className="text-xs text-muted mb-3 line-clamp-1 group-hover:text-white/60 transition-colors">
            {description}
          </p>

          {details && details.length > 0 && (
            <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
              {details.map((detail, idx) => (
                <div key={idx} className="flex items-center gap-1.5">
                  <span className="text-[10px] text-white/30">{detail.label}:</span>
                  <span className="text-[10px] font-medium text-white/60">{detail.value}</span>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Status & Actions */}
        <div className="flex items-center gap-3 ml-4">
          <Badge 
            variant="outline" 
            className={cn("px-2.5 py-0.5 text-[10px] font-bold tracking-wider", statusStyle.color)}
          >
            {statusStyle.label}
          </Badge>
          <button className="p-1.5 rounded-lg hover:bg-white/5 text-white/20 hover:text-white/60 transition-all">
            <MoreVertical size={16} />
          </button>
        </div>
      </div>
    </div>
  );
};
