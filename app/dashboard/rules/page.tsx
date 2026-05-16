"use client";

import React from "react";
import { AutomationHeader } from "@/components/dashboard/AutomationHeader";
import { RuleCard } from "@/components/dashboard/RuleCard";
import { BottomCTA } from "@/components/dashboard/BottomCTA";
import { 
  TrendingUp, 
  AlertTriangle, 
  Clock, 
  ArrowRightLeft, 
  ShoppingCart,
  Zap
} from "lucide-react";

const MOCK_RULES = [
  {
    active: true,
    token: {
      name: "Solana",
      symbol: "SOL",
      icon: "https://assets.coingecko.com/coins/images/4128/standard/solana.png",
      strategy: "MEME SNIPER",
      strategyColor: "text-accent-purple bg-accent-purple/10 border-accent-purple/20",
    },
    condition: {
      label: "IF CONDITION",
      text: "Price increases by 5% within 10m",
      icon: <TrendingUp size={16} />,
    },
    action: {
      label: "THEN ACTION",
      text: "Execute Buy",
      amount: "2.5",
      asset: "SOL",
      route: "JUP",
      icon: <ShoppingCart size={16} />,
    },
    lastTriggered: "14 mins ago",
    metrics: {
      count: "7x",
    },
  },
  {
    active: false,
    token: {
      name: "USDC Stable",
      symbol: "USDC",
      icon: "https://assets.coingecko.com/coins/images/6319/standard/usdc.png",
      strategy: "DEFI EXIT",
      strategyColor: "text-muted bg-white/5 border-white/10",
    },
    condition: {
      label: "IF CONDITION",
      text: "Volatility index > 85.0",
      icon: <AlertTriangle size={16} />,
    },
    action: {
      label: "THEN ACTION",
      text: "Swap all meme pairs to USDC",
      icon: <ArrowRightLeft size={16} />,
    },
    lastTriggered: "2 days ago",
    metrics: {
      count: "1x",
    },
  },
  {
    active: true,
    token: {
      name: "Jupiter",
      symbol: "JUP",
      icon: "https://assets.coingecko.com/coins/images/34188/standard/jup.png",
      strategy: "DCA BOT",
      strategyColor: "text-accent-green bg-accent-green/10 border-accent-green/20",
    },
    condition: {
      label: "IF CONDITION",
      text: "Daily at 12:00 UTC",
      icon: <Clock size={16} />,
    },
    action: {
      label: "THEN ACTION",
      text: "Buy recurring",
      amount: "100",
      asset: "USDC",
      route: "JUP",
      icon: <Zap size={16} />,
    },
    lastTriggered: "22 hours ago",
    metrics: {
      count: "42x",
    },
  },
];

export default function AutomationRulesPage() {
  return (
    <div className="bg-background-dark text-foreground">
      {/* Page Content */}
      <div className="p-8 max-w-7xl mx-auto">
        {/* Header Section */}
        <AutomationHeader />

        {/* Rule Cards List */}
        <div className="space-y-6">
          {MOCK_RULES.map((rule, index) => (
            <RuleCard key={index} {...rule} />
          ))}
        </div>

        {/* Bottom Section */}
        <BottomCTA />
      </div>
    </div>
  );
}
