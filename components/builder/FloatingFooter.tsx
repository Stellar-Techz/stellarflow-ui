"use client";

import React from "react";
import Link from "next/link";

export const FloatingFooter = () => {
  return (
    <div className="fixed bottom-8 left-1/2 -translate-x-1/2 z-50">
      <div className="flex items-center gap-6 px-8 py-3 rounded-full glass border-white/10 shadow-[0_0_20px_rgba(34,211,238,0.1)]">
        <Link href="#" className="text-[10px] uppercase font-bold tracking-widest text-muted hover:text-accent-cyan transition-colors">Privacy</Link>
        <div className="w-1 h-1 rounded-full bg-white/10" />
        <Link href="#" className="text-[10px] uppercase font-bold tracking-widest text-muted hover:text-accent-cyan transition-colors">Terms</Link>
        <div className="w-1 h-1 rounded-full bg-white/10" />
        <Link href="#" className="text-[10px] uppercase font-bold tracking-widest text-muted hover:text-accent-cyan transition-colors">Changelog</Link>
      </div>
    </div>
  );
};
