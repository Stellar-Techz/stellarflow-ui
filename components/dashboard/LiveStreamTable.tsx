"use client";

import React, from "react";
import { GlassCard } from "@/components/ui/GlassCard";
import { ArrowUpRight, ArrowDownRight, Code2 } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";

export const MOCK_STREAM_DATA = [
  { id: 1, timestamp: "22:45:12.04", token: "BAGS/SOL", action: "BUY", amount: "124.5 SOL", wallet: "0x9a2...F3k" },
  { id: 2, timestamp: "22:45:10.88", token: "GHOST/USDC", action: "SELL", amount: "45,000 USDC", wallet: "0xc41...7E8" },
  { id: 3, timestamp: "22:45:08.12", token: "PUMP/SOL", action: "BUY", amount: "8.2 SOL", wallet: "0x221...A44" },
  { id: 4, timestamp: "22:45:05.45", token: "PEPE/SOL", action: "SELL", amount: "2.1 SOL", wallet: "0x883...B12" },
  { id: 5, timestamp: "22:44:59.32", token: "BAGS/SOL", action: "BUY", amount: "15.0 SOL", wallet: "0x71a...39F" },
];

export const LiveStreamTable = () => {
  return (
    <GlassCard className="flex flex-col border-white/5 bg-background-dark/80 backdrop-blur-xl p-0 overflow-hidden h-full" hoverGlow={false}>
      {/* Terminal Header */}
      <div className="bg-white/[0.02] border-b border-white/5 px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-2 h-2 rounded-full bg-accent-purple animate-pulse" />
          <span className="font-mono text-sm text-accent-purple tracking-wide">System.Listener.Stream</span>
        </div>
        <div className="flex items-center gap-2 text-[10px] text-muted font-mono uppercase tracking-widest">
          <span>UTF-8 // SECURE_SOCKET_LAYER</span>
          <Code2 size={12} className="opacity-50" />
        </div>
      </div>

      {/* Table Header */}
      <div className="px-6 py-4 grid grid-cols-5 gap-4 text-[11px] font-bold text-muted uppercase tracking-widest border-b border-white/5">
        <div>Timestamp</div>
        <div>Token</div>
        <div>Action</div>
        <div>Amount</div>
        <div>Wallet</div>
      </div>

      {/* Table Body (Stream) */}
      <div className="p-4 flex flex-col gap-2 flex-1 overflow-y-auto">
        <AnimatePresence initial={false}>
          {MOCK_STREAM_DATA.map((row, index) => {
            const isBuy = row.action === "BUY";
            return (
              <motion.div
                key={row.id}
                initial={{ opacity: 0, y: -20, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.3, delay: index * 0.05 }}
                className={cn(
                  "grid grid-cols-5 gap-4 px-4 py-3 rounded-xl border border-transparent transition-all duration-300 group cursor-default",
                  index % 2 === 0 ? "bg-white/[0.01]" : "bg-white/[0.03]",
                  "hover:bg-white/[0.05] hover:border-white/10",
                  isBuy ? "hover:shadow-[0_0_15px_rgba(34,197,94,0.05)]" : "hover:shadow-[0_0_15px_rgba(248,113,113,0.05)]"
                )}
              >
                <div className="font-mono text-[13px] text-muted flex items-center">{row.timestamp}</div>
                <div className="font-bold text-sm flex items-center">{row.token}</div>
                <div className="flex items-center">
                  <span className={cn(
                    "text-xs font-bold flex items-center gap-1 px-2 py-0.5 rounded uppercase tracking-wider",
                    isBuy ? "text-accent-green" : "text-red-400"
                  )}>
                    {isBuy ? <ArrowUpRight size={14} /> : <ArrowDownRight size={14} />}
                    {row.action}
                  </span>
                </div>
                <div className={cn(
                  "font-mono text-sm flex items-center",
                  isBuy ? "text-accent-purple/80" : "text-accent-purple/80" // Kept same as prompt implies amount color doesn't change based on action, or it does? Prompt says "BUY in green with upward arrow". I'll keep amount neutral/purple.
                )}>
                  {row.amount}
                </div>
                <div className="font-mono text-[13px] text-muted flex items-center">{row.wallet}</div>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>
    </GlassCard>
  );
};
