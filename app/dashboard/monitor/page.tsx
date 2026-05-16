"use client";

import React from "react";
import { motion } from "framer-motion";
import { LiveStreamTable } from "@/components/dashboard/LiveStreamTable";
import { StrategyListCard } from "@/components/dashboard/StrategyListCard";
import { PipelineStatusCard } from "@/components/dashboard/PipelineStatusCard";
import { NetworkIntegrityCard } from "@/components/dashboard/NetworkIntegrityCard";
import { ToastSystem } from "@/components/dashboard/ToastSystem";
import { GlassCard } from "@/components/ui/GlassCard";

export default function MonitorPage() {
  return (
    <div className="bg-background-dark text-foreground min-h-screen relative overflow-hidden">
      {/* Background Glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-[1000px] h-[500px] bg-accent-purple/5 blur-[120px] pointer-events-none" />

      <div className="p-8 max-w-[1600px] mx-auto relative z-10">
        
        {/* Header Section */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 mb-8">
          <div>
            <div className="flex items-center gap-4 mb-2">
              <div className="w-10 h-10 rounded-full bg-accent-purple/10 border border-accent-purple/20 flex items-center justify-center shadow-[0_0_15px_rgba(139,92,246,0.15)]">
                <div className="w-4 h-4 rounded-full border-2 border-accent-purple animate-[spin_3s_linear_infinite]" style={{ borderTopColor: 'transparent' }} />
              </div>
              <motion.h1 
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                className="text-3xl font-bold tracking-tight"
              >
                Live Network Monitor
              </motion.h1>
            </div>
            <motion.p 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.1 }}
              className="text-muted text-sm font-medium ml-14"
            >
              Scanning 1,248 actively monitored token pairs across Solana Mainnet-Beta.
            </motion.p>
          </div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
            className="glass rounded-xl px-6 py-4 flex items-center gap-8 border-white/5 bg-white/[0.02]"
          >
            <div className="flex flex-col items-end">
              <span className="text-[9px] font-bold text-muted uppercase tracking-[0.2em] mb-1">TPS</span>
              <span className="text-xl font-bold font-mono text-accent-purple">2,842</span>
            </div>
            <div className="w-px h-8 bg-white/10" />
            <div className="flex flex-col items-end">
              <span className="text-[9px] font-bold text-muted uppercase tracking-[0.2em] mb-1">Latency</span>
              <span className="text-xl font-bold font-mono text-accent-yellow">42ms</span>
            </div>
          </motion.div>
        </div>

        {/* Main 2-Column Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 h-[calc(100vh-220px)] min-h-[600px]">
          
          {/* Left Column (70%) */}
          <div className="lg:col-span-8 flex flex-col">
            <LiveStreamTable />
          </div>

          {/* Right Column (30%) */}
          <div className="lg:col-span-4 flex flex-col gap-6 overflow-y-auto pr-2" style={{ scrollbarWidth: 'none' }}>
            <StrategyListCard />
            <PipelineStatusCard />
            <NetworkIntegrityCard />
          </div>

        </div>

      </div>

      <ToastSystem />
    </div>
  );
}
