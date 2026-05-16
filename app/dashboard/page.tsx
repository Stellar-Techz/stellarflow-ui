"use client";

import React from "react";
import { StatsCard } from "@/components/dashboard/StatsCard";
import { TokenCard } from "@/components/dashboard/TokenCard";
import { RuleVisualizer } from "@/components/dashboard/RuleVisualizer";
import { LayoutList, Coins, Zap, BarChart3, BadgeCheck, Plus, Activity as ActivityIcon, CheckCircle2, AlertCircle, ArrowRight, Boxes, Layout } from "lucide-react";
import { motion } from "framer-motion";
import Link from "next/link";
import { Button } from "@/components/ui/Button";

export default function DashboardPage() {
  return (
    <div className="p-10 max-w-7xl mx-auto pb-32">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-16">
        <div>
          <motion.h1 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="text-5xl font-bold mb-4 tracking-tight text-white"
          >
            Welcome back, Bag-Automator
          </motion.h1>
          <div className="flex items-center gap-3 text-white/40 text-sm font-medium">
            <Link className="flex items-center gap-2 hover:text-white transition-colors" href="#">
               <ActivityIcon size={14} className="opacity-50" />
               0x71a5c68f23...a39f3k
            </Link>
            <span className="bg-white/10 text-white/60 text-[10px] px-2 py-0.5 rounded font-black tracking-widest uppercase">Verified</span>
          </div>
        </div>
      </div>

      {/* Stats Row */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
        <StatsCard 
          label="ACTIVE RULES" 
          value="08" 
          subtext="+2 New this week" 
          icon={<Layout size={20} className="stroke-[2.5]" />}
          trend="up"
        />
        <StatsCard 
          label="TOKENS MONITORED" 
          value="14" 
          subtext="Scanning 4 chains" 
          icon={<Boxes size={20} className="stroke-[2.5]" />}
        />
        <StatsCard 
          label="TRIGGERS TODAY" 
          value="23" 
          subtext="98.2% Execution rate" 
          icon={<Zap size={20} className="stroke-[2.5]" />}
          trend="up"
        />
        <StatsCard 
          label="ESTIMATED IMPACT" 
          value="$3,240" 
          subtext="+$412 (24h)" 
          icon={<BarChart3 size={20} className="stroke-[2.5]" />}
          trend="up"
        />
      </div>

      {/* Tokens Section */}
      <div className="mb-20">
        <div className="flex items-center justify-between mb-10">
          <h2 className="text-2xl font-bold flex items-center gap-3 text-white">
            <LayoutList size={24} className="text-white/40" />
            My Tokens
          </h2>
          <button className="text-[10px] uppercase font-black tracking-[0.2em] text-accent-cyan hover:underline transition-all">
            VIEW ALL ASSETS
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <TokenCard 
            name="PEPE COIN" 
            symbol="PEPE" 
            price="$0.000012" 
            change="+14.2%" 
            isPositive={true} 
            icon="https://assets.coingecko.com/coins/images/29850/standard/pepe-token.png"
          />
          <TokenCard 
            name="NYAN HEROES" 
            symbol="NYAN" 
            price="$2.45" 
            change="-3.1%" 
            isPositive={false} 
            icon="https://assets.coingecko.com/coins/images/36384/standard/NYAN.png"
          />
          <TokenCard 
            name="GOV TOKEN" 
            symbol="BAGFLOW" 
            price="$1.85" 
            change="+5.4%" 
            isPositive={true} 
            icon="https://api.dicebear.com/7.x/identicon/svg?seed=bagflow"
            isActiveNode
          />
          <TokenCard 
            name="NATIVE SOL" 
            symbol="SOLANA" 
            price="$142.34" 
            change="+1.2%" 
            isPositive={true} 
            icon="https://assets.coingecko.com/coins/images/4128/standard/solana.png"
          />
          <TokenCard 
            name="FEELS GUY" 
            symbol="WOJAK" 
            price="$0.00045" 
            change="-5.2%" 
            isPositive={false} 
            icon="https://assets.coingecko.com/coins/images/30043/standard/wojak.png"
          />
        </div>
      </div>

      {/* Rule Visualizer */}
      <RuleVisualizer />
    </div>
  );
}
