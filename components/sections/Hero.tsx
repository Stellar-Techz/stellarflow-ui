"use client";

import React from "react";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { motion } from "framer-motion";
import { ChevronRight, Play } from "lucide-react";
import Link from "next/link";

export const Hero = () => {
  return (
    <section className="relative pt-40 pb-20 px-6 overflow-hidden">
      {/* Background Ambient Glows */}
      <div className="absolute top-20 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-accent-purple/10 blur-[120px] rounded-full -z-10" />
      <div className="absolute top-40 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-accent-cyan/10 blur-[100px] rounded-full -z-10" />

      <div className="max-w-5xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <Badge variant="cyan" className="mb-8 px-4 py-1.5 border-accent-cyan/20">
            <span className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-accent-cyan animate-pulse" />
              New: BagFlow v2 is Live
            </span>
          </Badge>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="text-5xl md:text-7xl font-bold tracking-tight mb-8 leading-[1.1]"
        >
          Turn Passive Bags Creator Tokens into <br />
          <span className="text-gradient">Active, Programmable Assets</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="text-lg md:text-xl text-muted max-w-2xl mx-auto mb-12"
        >
          The first automation layer for creator economies. Build complex yield strategies, 
          automated rebalancing, and custom liquidity flows with zero code.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <Link href="/dashboard">
            <Button variant="primary" size="lg" className="gap-2 group">
              Launch BagFlow
              <ChevronRight size={20} className="group-hover:translate-x-1 transition-transform" />
            </Button>
          </Link>
          <Button variant="outline" size="lg" className="gap-2">
            <Play size={18} fill="currentColor" />
            View Docs
          </Button>
        </motion.div>
      </div>
    </section>
  );
};
