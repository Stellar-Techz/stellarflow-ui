"use client";

import React from "react";
import Link from "next/link";
import { Wallet, ChevronDown } from "lucide-react";

export const BuilderNav = () => {
  return (
    <header className="h-16 border-b border-white/5 bg-background-teal/50 backdrop-blur-md flex items-center justify-between px-6 sticky top-0 z-40">
      <div className="flex items-center gap-12">
        <Link href="/" className="flex items-center gap-2">
          <div className="w-6 h-6 rounded-md bg-gradient-to-br from-accent-purple to-accent-cyan flex items-center justify-center">
            <div className="w-3 h-3 bg-background-dark rounded-[1px] rotate-45" />
          </div>
          <span className="font-bold text-lg tracking-tight">BagFlow</span>
        </Link>

        <nav className="hidden md:flex items-center gap-8">
          <Link href="#" className="text-sm font-medium text-muted hover:text-white transition-colors">Docs</Link>
          <Link href="#" className="text-sm font-medium text-muted hover:text-white transition-colors">Community</Link>
          <Link href="#" className="text-sm font-medium text-muted hover:text-white transition-colors">Support</Link>
        </nav>
      </div>

      <div className="flex items-center gap-4">
        <div className="flex items-center gap-2 px-4 py-2 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 transition-colors cursor-pointer">
          <Wallet size={16} className="text-accent-cyan" />
          <span className="text-xs font-mono">0x71a5...9f3k</span>
          <ChevronDown size={14} className="text-muted" />
        </div>
        <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-accent-purple to-accent-cyan p-[1px]">
          <div className="w-full h-full bg-background-teal rounded-[7px] flex items-center justify-center">
            <div className="w-4 h-4 rounded-full bg-white/10" />
          </div>
        </div>
      </div>
    </header>
  );
};
