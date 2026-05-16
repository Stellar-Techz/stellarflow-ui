"use client";

import React from "react";
import { GlassCard } from "@/components/ui/GlassCard";
import { Button } from "@/components/ui/Button";
import { Terminal, ShieldCheck, Zap } from "lucide-react";

export const LivePreview = () => {
  return (
    <aside className="w-80 p-6 space-y-6 sticky top-16 h-[calc(100vh-64px)] overflow-y-auto hidden xl:block">
      <div>
        <h3 className="text-xs font-bold uppercase tracking-widest text-muted mb-4">Live Rule Preview</h3>
        <div className="p-4 rounded-2xl bg-white/[0.03] border border-white/5 relative overflow-hidden group">
          <div className="absolute top-0 left-0 w-1 h-full bg-accent-cyan" />
          <p className="text-sm leading-relaxed">
            IF <span className="text-accent-cyan font-bold">$SOL</span> price increases by <span className="text-accent-cyan font-bold">5%</span> within <span className="text-accent-cyan font-bold">10 minutes</span>, THEN trigger <span className="text-accent-purple font-bold">Telegram Alert</span>.
          </p>
        </div>
      </div>

      <div>
        <h3 className="text-xs font-bold uppercase tracking-widest text-muted mb-4">Engine Manifest</h3>
        <div className="p-4 rounded-xl bg-black/40 border border-white/5 font-mono text-[10px] space-y-1">
          <div className="text-muted">{"{"}</div>
          <div className="pl-4"><span className="text-accent-cyan">"rule_id"</span>: <span className="text-accent-purple">"bf_8291"</span>,</div>
          <div className="pl-4"><span className="text-accent-cyan">"instrument"</span>: <span className="text-accent-purple">"SOL/USDC"</span>,</div>
          <div className="pl-4"><span className="text-accent-cyan">"condition"</span>: {"{"}</div>
          <div className="pl-8"><span className="text-accent-cyan">"type"</span>: <span className="text-accent-purple">"price_spike"</span>,</div>
          <div className="pl-8"><span className="text-accent-cyan">"threshold"</span>: <span className="text-accent-purple">0.05</span></div>
          <div className="pl-4">{"}"},</div>
          <div className="pl-4"><span className="text-accent-cyan">"action"</span>: <span className="text-accent-purple">"notify_tg"</span></div>
          <div className="text-muted">{"}"}</div>
        </div>
      </div>

      <Button variant="primary" className="w-full bg-gradient-to-r from-accent-purple to-accent-cyan border-none py-6 font-bold text-base shadow-[0_0_30px_rgba(139,92,246,0.3)]">
        Activate Rule
      </Button>

      <div className="space-y-3 pt-4">
        <div className="flex items-center gap-2 text-[10px] text-muted">
          <ShieldCheck size={14} className="text-accent-green" />
          <span>Secured by Solana Smart Logic</span>
        </div>
        <div className="flex items-center gap-2 text-[10px] text-muted">
          <Zap size={14} className="text-accent-cyan" />
          <span>Est. Execution Fee: 0.002 SOL</span>
        </div>
      </div>
    </aside>
  );
};
