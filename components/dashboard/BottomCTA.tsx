"use client";

import React from "react";
import { Rocket } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { motion } from "framer-motion";
import Link from "next/link";

export const BottomCTA = () => {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="mt-12 rounded-[2.5rem] border-2 border-dashed border-white/10 p-16 flex flex-col items-center text-center bg-white/[0.01] hover:bg-white/[0.02] transition-colors"
    >
      <div className="w-16 h-16 rounded-full bg-white/[0.03] border border-white/10 flex items-center justify-center mb-6 relative group">
        <div className="absolute inset-0 rounded-full bg-accent-purple/20 blur-xl opacity-0 group-hover:opacity-100 transition-opacity" />
        <Rocket className="text-white relative z-10" size={28} />
      </div>

      <h3 className="text-2xl font-bold mb-2">Ready for more automation?</h3>
      <p className="text-muted text-sm mb-8 max-w-md mx-auto">
        Create complex conditional logic to manage your portfolio while you sleep. High velocity execution, zero slippage.
      </p>

      <Link href="/builder">
        <Button 
          variant="primary" 
          className="px-10 py-6 rounded-full text-base font-bold bg-white text-black hover:bg-white/90 border-none"
        >
          Build New Rule
        </Button>
      </Link>
    </motion.div>
  );
};
