"use client";

import React from "react";
import { AISuggestions } from "@/components/builder/AISuggestions";
import { Search, Zap, UserPlus, Anchor, ArrowUpRight, Bell, Gift, Percent, Rocket } from "lucide-react";
import { motion } from "framer-motion";
import Link from "next/link";
import { Button } from "@/components/ui/Button";

export default function BuilderPage() {
  return (
    <div className="p-8 pb-32 max-w-5xl mx-auto">
      {/* Header */}
      <div className="mb-12">
        <motion.h1 
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-4xl font-bold mb-3"
        >
          Design Your Velocity
        </motion.h1>
        <p className="text-muted text-sm max-w-2xl leading-relaxed">
          Configure autonomous agents to execute high-frequency strategies on your behalf. 
          Use AI intelligence or build your manual architecture step-by-step.
        </p>
      </div>

      <AISuggestions />

      <div className="space-y-16">
        {/* Step 1: Instrument */}
        <section>
          <div className="flex items-center gap-4 mb-6">
            <div className="w-8 h-8 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-sm font-bold text-accent-cyan">1</div>
            <h2 className="text-xl font-bold">Select Instrument</h2>
          </div>
          
          <div className="relative max-w-md mb-4">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-muted" size={18} />
            <input 
              type="text" 
              placeholder="Search tokens by address or name..." 
              className="w-full bg-white/5 border border-white/10 rounded-xl py-3 pl-12 pr-4 text-sm focus:outline-none focus:border-accent-cyan/50 transition-colors"
            />
          </div>

          <div className="flex flex-wrap gap-2">
            <TokenChip symbol="SOL" active />
            <TokenChip symbol="USDC" />
            <TokenChip symbol="BONK" />
            <TokenChip symbol="WIF" />
          </div>
        </section>

        {/* Step 2: Logic */}
        <section>
          <div className="flex items-center gap-4 mb-6">
            <div className="w-8 h-8 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-sm font-bold text-accent-cyan">2</div>
            <h2 className="text-xl font-bold">Condition Logic (IF)</h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <LogicCard 
              icon={<Zap size={20} className="text-accent-cyan" />}
              title="Price Spike %"
              desc="Triggers when price increases by X% in a timeframe"
              active
            />
            <LogicCard 
              icon={<UserPlus size={20} className="text-accent-green" />}
              title="New Buyer"
              desc="Triggers on first-time holder entry above threshold"
            />
            <LogicCard 
              icon={<Anchor size={20} className="text-accent-purple" />}
              title="Whale Entry"
              desc="Triggers when a known alpha wallet buys in"
            />
          </div>
        </section>

        {/* Step 3: Action */}
        <section>
          <div className="flex items-center gap-4 mb-6">
            <div className="w-8 h-8 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-sm font-bold text-accent-cyan">3</div>
            <h2 className="text-xl font-bold">Execution Action (THEN)</h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <LogicCard 
              icon={<Percent size={20} className="text-accent-purple" />}
              title="Sell Position %"
              desc="Automatically sells a % of your holdings"
            />
            <LogicCard 
              icon={<Bell size={20} className="text-accent-cyan" />}
              title="Telegram Alert"
              desc="Sends a real-time notification to your bot"
              active
            />
            <LogicCard 
              icon={<Gift size={20} className="text-accent-green" />}
              title="Airdrop Check"
              desc="Automatically claims rewards if eligible"
            />
          </div>
        </section>

        {/* Activation Section */}
        <section className="pt-12 border-t border-white/5">
          <div className="flex flex-col md:flex-row items-center justify-between gap-8 bg-gradient-to-br from-accent-purple/10 to-accent-cyan/10 p-8 rounded-3xl border border-white/10">
            <div>
              <h3 className="text-2xl font-bold mb-2">Ready to Activate?</h3>
              <p className="text-muted text-sm max-w-md">
                Your rule will be saved and start monitoring on-chain events immediately. 
                You can pause or edit this rule at any time from your dashboard.
              </p>
            </div>
            <Link href="/dashboard/rules">
              <Button variant="primary" size="lg" className="px-12 py-8 text-lg gap-2 shadow-[0_0_30px_rgba(34,211,238,0.3)]">
                <Rocket size={20} />
                Activate Rule
              </Button>
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}

const TokenChip = ({ symbol, active = false }: any) => (
  <button className={`px-4 py-1.5 rounded-full border text-xs font-bold transition-all ${
    active ? "bg-accent-cyan/10 border-accent-cyan/40 text-accent-cyan" : "bg-white/5 border-white/10 text-muted hover:border-white/20"
  }`}>
    ${symbol}
  </button>
);

const LogicCard = ({ icon, title, desc, active = false }: any) => (
  <div className={`p-5 rounded-2xl border transition-all cursor-pointer group ${
    active ? "bg-accent-cyan/[0.03] border-accent-cyan/30 shadow-[0_0_20px_rgba(34,211,238,0.05)]" : "bg-white/[0.02] border-white/5 hover:border-white/20"
  }`}>
    <div className={`w-10 h-10 rounded-xl mb-4 flex items-center justify-center transition-transform group-hover:scale-110 ${
      active ? "bg-accent-cyan/20" : "bg-white/5"
    }`}>
      {icon}
    </div>
    <h4 className={`font-bold mb-1 ${active ? "text-white" : "text-white/80"}`}>{title}</h4>
    <p className="text-[10px] leading-relaxed text-muted">{desc}</p>
  </div>
);
