"use client";

import React from "react";
import { GlassCard } from "@/components/ui/GlassCard";
import { ShieldCheck } from "lucide-react";
import { motion } from "framer-motion";

export const NetworkIntegrityCard = () => {
  return (
    <GlassCard className="p-0 border-white/5 bg-background-dark/80 backdrop-blur-xl overflow-hidden relative min-h-[160px]" hoverGlow={false}>
      {/* Background Graphic */}
      <div className="absolute inset-0 opacity-20 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-accent-purple/40 via-background-dark to-background-dark" />
      
      {/* Network Lines */}
      <div className="absolute inset-0 opacity-30" style={{
        backgroundImage: `linear-gradient(to right, rgba(255,255,255,0.05) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.05) 1px, transparent 1px)`,
        backgroundSize: '20px 20px'
      }} />

      <div className="relative z-10 h-full flex flex-col justify-end p-6">
        <div className="flex items-center gap-3 mb-2">
          <div className="relative">
            <ShieldCheck className="text-accent-purple relative z-10" size={24} />
            <motion.div 
              animate={{ opacity: [0.5, 1, 0.5], scale: [0.8, 1.2, 0.8] }}
              transition={{ repeat: Infinity, duration: 2 }}
              className="absolute inset-0 bg-accent-purple blur-md z-0" 
            />
          </div>
        </div>
        
        <h4 className="text-[10px] font-bold text-muted uppercase tracking-widest mb-1">Network Integrity</h4>
        <div className="text-2xl font-bold tracking-tight text-white flex items-center gap-2">
          100% SECURE
          <div className="w-1.5 h-1.5 rounded-full bg-accent-green animate-pulse" />
        </div>
      </div>
    </GlassCard>
  );
};
