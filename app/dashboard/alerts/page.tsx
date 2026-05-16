"use client";

import React from "react";
import { AlertCard, AlertType, AlertStatus } from "@/components/dashboard/AlertCard";
import { AlertSidebar } from "@/components/dashboard/AlertSidebar";
import { Button } from "@/components/ui/Button";
import { Filter, CheckCheck } from "lucide-react";
import { Badge } from "@/components/ui/Badge";

const MOCK_ALERTS = [
  {
    id: 1,
    type: "RULE_TRIGGERED" as AlertType,
    title: "Rule triggered: $SOL +15% → 5% sold",
    timestamp: "2 mins ago",
    description: "Automated exit strategy executed via Raydium swap router.",
    status: "SUCCESS" as AlertStatus,
    details: [
      { label: "Slippage", value: "0.5%" },
      { label: "DEX", value: "Raydium" },
      { label: "Price", value: "$142.34" }
    ]
  },
  {
    id: 2,
    type: "WHALE_DETECTED" as AlertType,
    title: "New Whale Detected on $NYAN",
    timestamp: "8 mins ago",
    description: "Large wallet accumulation detected on Solana mainnet.",
    status: "EXECUTED" as AlertStatus,
    details: [
      { label: "Address", value: "8x2...f93e" },
      { label: "Volume", value: "450 SOL" },
      { label: "Impact", value: "+1.2%" }
    ]
  },
  {
    id: 3,
    type: "SECURITY_ALERT" as AlertType,
    title: "Security Alert: Token $SCAM Honeypot Detected",
    timestamp: "1 hour ago",
    description: "Auto-execution paused for rule 'Moonshot Sniffer'.",
    status: "BLOCKED" as AlertStatus,
  },
  {
    id: 4,
    type: "WITHDRAWAL" as AlertType,
    title: "Withdrawal Complete: 25.5 SOL",
    timestamp: "4 hours ago",
    description: "Funds successfully moved to your linked phantom wallet.",
    status: "CONFIRMED" as AlertStatus,
    details: [
      { label: "Destination", value: "Main Phantom Wallet" },
      { label: "Tx", value: "5hL...8s2m" }
    ]
  },
  {
    id: 5,
    type: "TAKE_PROFIT" as AlertType,
    title: "Rule triggered: $JUP Take Profit",
    timestamp: "Yesterday",
    description: "Limit sell executed at $1.05 for 2,000 $JUP.",
    status: "SUCCESS" as AlertStatus,
  }
];

export default function AlertsPage() {
  return (
    <div className="w-full px-4 md:px-8 py-8 max-w-[1600px] mx-auto overflow-x-hidden">
      {/* Page Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
        <div>
          <div className="flex items-center gap-3 mb-2">
            <h1 className="text-3xl font-bold tracking-tight text-white">Alert Inbox</h1>
            <Badge className="bg-accent-purple/20 text-accent-purple border-accent-purple/20 px-2 py-0.5 rounded-full text-xs font-bold">
              24 New
            </Badge>
          </div>
          <p className="text-muted text-sm max-w-xl">
            Real-time execution logs and network triggers. Monitor your automated strategies and on-chain movements.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <Button variant="outline" className="gap-2 text-xs font-bold uppercase tracking-wider py-5 border-white/5 bg-white/[0.02] hover:bg-white/5">
            <Filter size={14} />
            Filter
          </Button>
          <Button variant="outline" className="gap-2 text-xs font-bold uppercase tracking-wider py-5 border-white/5 bg-white/[0.02] hover:bg-white/5">
            <CheckCheck size={14} />
            Mark all as read
          </Button>
        </div>
      </div>

      {/* Main Content Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-[1fr_350px] gap-8">
        {/* Left Column: Alert Feed */}
        <div className="space-y-4">
          {MOCK_ALERTS.map((alert) => (
            <AlertCard key={alert.id} {...alert} />
          ))}
          
          <div className="pt-4 flex justify-center">
            <Button variant="outline" className="text-xs text-white/40 border-white/5 hover:bg-white/5">
              Load More History
            </Button>
          </div>
        </div>

        {/* Right Column: Sidebar Widgets */}
        <aside className="hidden lg:block">
          <AlertSidebar />
        </aside>
      </div>
    </div>
  );
}
