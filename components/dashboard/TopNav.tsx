"use client";

import React from "react";
import Link from "next/link";
import { Badge } from "@/components/ui/Badge";
import { Settings, User, Wallet, Bell } from "lucide-react";
import { motion } from "framer-motion";

interface TopNavProps {
  variant?: "default" | "minimal" | "monitor" | "alerts";
  minimal?: boolean;
}

export const TopNav = ({ variant = "default", minimal = false }: TopNavProps) => {
  const activeVariant = minimal ? "minimal" : variant;

  if (activeVariant === "alerts") {
    return (
      <header className="h-16 border-b border-white/5 bg-[#0b0b0f]/80 backdrop-blur-md flex items-center justify-between px-8 sticky top-0 z-40">
        <div className="flex items-center gap-12">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-6 h-6 rounded-md bg-gradient-to-br from-accent-purple to-accent-cyan flex items-center justify-center">
              <div className="w-3 h-3 bg-[#0b0b0f] rounded-[1px] rotate-45" />
            </div>
            <span className="font-bold text-lg tracking-tight uppercase">BagFlow</span>
          </Link>

          <nav className="hidden md:flex items-center gap-8">
            <Link href="/dashboard" className="text-[11px] font-bold uppercase tracking-[0.2em] text-white/40 hover:text-white transition-colors">
              Trading
            </Link>
            <Link href="https://docs.bagflow.xyz" className="text-[11px] font-bold uppercase tracking-[0.2em] text-white/40 hover:text-white transition-colors">
              Docs
            </Link>
          </nav>
        </div>

        <div className="flex items-center gap-4">
          <button className="p-2 rounded-lg text-white/40 hover:text-white hover:bg-white/5 transition-all">
            <Bell size={20} />
          </button>
          <button className="p-2 rounded-lg text-white/40 hover:text-white hover:bg-white/5 transition-all">
            <Settings size={20} />
          </button>
          
          <div className="flex items-center gap-3 bg-accent-purple px-4 py-2 rounded-lg hover:opacity-90 transition-all cursor-pointer shadow-[0_0_20px_rgba(139,92,246,0.3)]">
            <span className="text-xs font-bold font-mono text-white">0X...9945FF</span>
          </div>
        </div>
      </header>
    );
  }

  if (activeVariant === "minimal") {
    return (
      <header className="h-14 bg-[#050507] border-b border-white/[0.03] flex items-center justify-between px-8 sticky top-0 z-50">
        <div className="flex items-center gap-8">
          <Link href="#" className="text-[11px] font-bold uppercase tracking-[0.2em] text-white/40 hover:text-white transition-colors">
            Community
          </Link>
          <Link href="#" className="text-[11px] font-bold uppercase tracking-[0.2em] text-white/40 hover:text-white transition-colors">
            Support
          </Link>
        </div>

        <div className="flex items-center gap-3 bg-white/[0.03] border border-white/5 rounded-full px-4 py-1.5 hover:bg-white/[0.06] transition-colors cursor-pointer group">
          <div className="w-4 h-4 rounded-full bg-accent-cyan/20 flex items-center justify-center">
            <Wallet size={10} className="text-accent-cyan" />
          </div>
          <span className="text-[11px] font-mono text-accent-cyan/80 group-hover:text-accent-cyan transition-colors">0x71A5...9F3K</span>
        </div>
      </header>
    );
  }

  if (activeVariant === "monitor") {
    return (
      <header className="h-16 bg-[#050507] border-b border-white/[0.03] flex items-center justify-between px-8 sticky top-0 z-50">
        <div className="flex items-center gap-10">
          <Link href="/builder" className="text-sm font-bold text-white/40 hover:text-white transition-colors">
            Create Rule
          </Link>
          <div className="relative py-5">
            <Link href="/dashboard/monitor" className="text-sm font-bold text-accent-cyan">
              Live Monitor
            </Link>
            <motion.div 
              layoutId="top-nav-monitor-accent"
              className="absolute bottom-0 left-0 right-0 h-0.5 bg-accent-cyan shadow-[0_0_10px_rgba(34,211,238,0.5)]"
            />
          </div>
        </div>

        <div className="flex items-center gap-6">
          <Badge variant="outline" className="text-[10px] bg-white/5 border-white/10 text-white/40">
            MVP DEMO MODE
          </Badge>
          
          <div className="flex items-center gap-3 bg-white/[0.03] border border-white/5 rounded-full px-4 py-1.5 hover:bg-white/[0.06] transition-colors cursor-pointer group">
            <div className="w-4 h-4 rounded-full bg-accent-cyan/20 flex items-center justify-center">
              <Wallet size={10} className="text-accent-cyan" />
            </div>
            <span className="text-[11px] font-mono text-accent-cyan/80 group-hover:text-accent-cyan transition-colors">0x71a5...9f3k • 12.4 SOL</span>
          </div>
        </div>
      </header>
    );
  }

  return (
    <header className="h-16 border-b border-white/5 bg-[#0b0b0f] flex items-center justify-between px-8 sticky top-0 z-40">
      <div className="flex items-center gap-12">
        <Link href="/" className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-accent-purple to-accent-cyan flex items-center justify-center">
            <div className="w-4 h-4 bg-[#0b0b0f] rounded-sm rotate-45" />
          </div>
          <span className="font-bold text-xl tracking-tight text-white">BagFlow</span>
        </Link>
      </div>

      <nav className="hidden md:flex items-center gap-10">
        <Tab href="/dashboard" active>Dashboard</Tab>
        <Tab href="/builder">Rule Editor</Tab>
        <Tab href="/dashboard/monitor">Vault</Tab>
      </nav>

      <div className="flex items-center gap-4">
        <Badge variant="outline" className="text-[9px] font-black tracking-widest bg-white/5 border-white/10 text-white/40 px-3 py-1 uppercase rounded-md">
          MVP DEMO MODE
        </Badge>
        
        <div className="flex items-center gap-3 px-4 py-2 rounded-lg bg-white/[0.03] border border-white/5">
          <span className="text-xs font-bold text-accent-cyan">0x71a5...9f3k</span>
          <div className="w-px h-3 bg-white/10" />
          <span className="text-[10px] font-bold text-white/40 uppercase">12.4 SOL</span>
        </div>

        <button className="p-2 rounded-lg bg-white/5 border border-white/10 text-white/60 hover:text-white transition-all">
          <Layout size={18} className="stroke-[2.5]" />
        </button>
      </div>
    </header>
  );
};

import { Layout } from "lucide-react";

const Tab = ({ href, children, active = false }: any) => (
  <Link href={href} className="relative group py-5">
    <span className={`text-sm font-medium transition-colors ${active ? "text-accent-cyan" : "text-muted group-hover:text-white"}`}>
      {children}
    </span>
    {active && (
      <motion.div 
        layoutId="top-nav-accent"
        className="absolute bottom-0 left-0 right-0 h-0.5 bg-accent-cyan shadow-[0_0_10px_rgba(34,211,238,0.5)]"
      />
    )}
  </Link>
);
