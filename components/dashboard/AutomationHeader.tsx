"use client";

import React from "react";
import { motion } from "framer-motion";
import { Plus } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/Button";

export const AutomationHeader = () => {
  return (
    <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-12">
      <div>
        <motion.h1 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="text-4xl font-bold tracking-tight mb-2 text-white"
        >
          My Automation Rules
        </motion.h1>
        <motion.p 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.1 }}
          className="text-muted text-sm font-medium"
        >
          Manage your active Solana ecosystem execution flows.
        </motion.p>
      </div>

      <div className="flex items-center gap-6">
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2 }}
          className="glass rounded-2xl p-5 flex items-center gap-8 border-white/5 bg-white/[0.02] hidden sm:flex"
        >
          <div className="flex flex-col items-end">
            <span className="text-[10px] font-bold text-muted uppercase tracking-[0.2em] mb-1">Total Triggers</span>
            <span className="text-xl font-bold font-mono">1,284</span>
          </div>
          <div className="w-px h-8 bg-white/10" />
          <div className="flex flex-col items-end">
            <span className="text-[10px] font-bold text-muted uppercase tracking-[0.2em] mb-1">Active Flows</span>
            <span className="text-xl font-bold font-mono text-accent-cyan">12</span>
          </div>
        </motion.div>

        <Link href="/builder">
          <Button variant="primary" className="gap-2 px-6 py-6 rounded-xl font-bold shadow-[0_0_20px_rgba(139,92,246,0.3)]">
            <Plus size={18} />
            New Rule
          </Button>
        </Link>
      </div>
    </div>
  );
};
