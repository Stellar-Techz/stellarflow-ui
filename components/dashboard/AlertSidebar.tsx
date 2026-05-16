"use client";

import React from "react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/Button";
import { Settings, Bell, CheckCircle2, XCircle, TrendingUp, Zap } from "lucide-react";

export const AlertSidebar = () => {
  return (
    <div className="space-y-6">
      {/* 1. Notification Status Panel */}
      <div className="p-6 rounded-2xl bg-[#111118]/80 border border-white/[0.03] backdrop-blur-sm">
        <h3 className="text-xs font-bold uppercase tracking-[0.15em] text-white/40 mb-6 flex items-center justify-between">
          Notification Status
          <Settings size={14} className="cursor-pointer hover:text-white transition-colors" />
        </h3>
        
        <div className="space-y-4 mb-6">
          <StatusItem label="Telegram Bridge" active />
          <StatusItem label="Desktop Push" active />
          <StatusItem label="Email Digests" active={false} />
        </div>

        <Button variant="outline" className="w-full text-[11px] font-bold uppercase tracking-wider py-5 border-white/5 hover:bg-white/5 bg-transparent">
          Config Notifications
        </Button>
      </div>

      {/* 2. Feature Card */}
      <div className="relative group overflow-hidden rounded-2xl aspect-[4/3] border border-white/10">
        {/* Background with Glow */}
        <div className="absolute inset-0 bg-[#0d0d12]">
          <div className="absolute inset-0 bg-gradient-to-br from-accent-purple/20 via-transparent to-accent-cyan/20" />
          {/* Abstract Grid Pattern (Simplified) */}
          <div className="absolute inset-0 opacity-20" style={{ 
            backgroundImage: `radial-gradient(circle at 2px 2px, rgba(255,255,255,0.05) 1px, transparent 0)`,
            backgroundSize: '24px 24px'
          }} />
        </div>

        {/* Content */}
        <div className="absolute inset-0 p-6 flex flex-col justify-end">
          <div className="mb-2">
            <span className="text-[10px] font-bold text-accent-cyan uppercase tracking-[0.2em] bg-accent-cyan/10 px-2 py-0.5 rounded">
              Elite Feature
            </span>
          </div>
          <h4 className="text-lg font-bold text-white mb-1 group-hover:text-accent-cyan transition-colors">
            Advanced Whale Tracking
          </h4>
          <p className="text-xs text-white/50 leading-relaxed">
            Get instant alerts for movements over 5,000 SOL.
          </p>
        </div>

        {/* Decorative elements */}
        <div className="absolute top-0 right-0 w-32 h-32 bg-accent-purple/10 blur-[50px] rounded-full -mr-16 -mt-16 group-hover:bg-accent-purple/20 transition-colors" />
      </div>

      {/* 3. Performance Widget */}
      <div className="p-6 rounded-2xl bg-[#111118]/80 border border-white/[0.03] backdrop-blur-sm">
        <h3 className="text-xs font-bold uppercase tracking-[0.15em] text-white/40 mb-6">
          Rule Performance
        </h3>

        <div className="space-y-4">
          <MetricCard 
            label="Rules Triggered (24h)" 
            value="158" 
            icon={<Zap size={16} className="text-white/40" />}
          />
          <MetricCard 
            label="Win Rate" 
            value="68.2%" 
            icon={<TrendingUp size={16} className="text-accent-green" />}
            valueColor="text-accent-green"
          />
        </div>
      </div>
    </div>
  );
};

const StatusItem = ({ label, active }: { label: string; active: boolean }) => (
  <div className="flex items-center justify-between">
    <span className="text-[13px] text-white/60">{label}</span>
    <div className="flex items-center gap-2">
      <span className={cn(
        "text-[10px] font-bold uppercase tracking-wider",
        active ? "text-accent-green" : "text-white/20"
      )}>
        {active ? "Active" : "Disabled"}
      </span>
      {active ? (
        <div className="w-1.5 h-1.5 rounded-full bg-accent-green shadow-[0_0_8px_rgba(34,197,94,0.6)]" />
      ) : (
        <div className="w-1.5 h-1.5 rounded-full bg-white/10" />
      )}
    </div>
  </div>
);

const MetricCard = ({ label, value, icon, valueColor = "text-white" }: any) => (
  <div className="p-4 rounded-xl bg-white/[0.02] border border-white/5 flex items-center justify-between group hover:border-white/10 transition-colors">
    <div className="flex flex-col gap-1">
      <span className="text-[11px] text-white/30 font-medium">{label}</span>
      <span className={cn("text-xl font-bold font-mono tracking-tight", valueColor)}>{value}</span>
    </div>
    <div className="p-2 rounded-lg bg-white/5 group-hover:bg-white/10 transition-colors">
      {icon}
    </div>
  </div>
);
