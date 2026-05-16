"use client";

import React from "react";
import { GlassCard } from "@/components/ui/GlassCard";
import { Badge } from "@/components/ui/Badge";
import { motion } from "framer-motion";
import { ArrowDown, Bell, ShoppingCart, Zap, TrendingDown } from "lucide-react";

export const FeatureShowcase = () => {
  return (
    <section className="py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <GlassCard className="p-0 overflow-hidden border-accent-cyan/20 bg-accent-cyan/[0.02]" hoverGlow={false}>
          <div className="grid lg:grid-cols-2">
            {/* Left: Logic Builder */}
            <div className="p-8 md:p-12 border-b lg:border-b-0 lg:border-r border-white/10">
              <div className="flex items-center gap-3 mb-10">
                <div className="w-10 h-10 rounded-xl bg-accent-cyan/10 flex items-center justify-center">
                  <Zap className="text-accent-cyan" size={20} />
                </div>
                <div>
                  <h3 className="font-bold text-xl">Logic Builder</h3>
                  <p className="text-sm text-muted">Create automated flows in seconds</p>
                </div>
              </div>

              <div className="space-y-6 relative">
                <LogicCard 
                  icon={<TrendingDown className="text-red-400" />}
                  title="Trigger"
                  value="Price drops 5%"
                  subtitle="Asset: $BAGS / SOL"
                />
                
                <div className="flex justify-center -my-3 relative z-10">
                  <div className="w-10 h-10 rounded-full bg-background border border-white/10 flex items-center justify-center shadow-lg">
                    <ArrowDown size={18} className="text-accent-cyan" />
                  </div>
                </div>

                <LogicCard 
                  icon={<ShoppingCart className="text-accent-cyan" />}
                  title="Action"
                  value="Auto-Buy $BAGS"
                  subtitle="Amount: 10.0 SOL"
                  isAction
                />
              </div>
            </div>

            {/* Right: Visualization */}
            <div className="p-8 md:p-12 bg-gradient-to-br from-accent-cyan/5 to-transparent relative flex items-center justify-center overflow-hidden">
              <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20" />
              
              <div className="relative w-full aspect-square max-w-[400px]">
                {/* Abstract UI visualization */}
                <motion.div 
                  animate={{ 
                    rotate: 360,
                  }}
                  transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
                  className="absolute inset-0 border border-white/5 rounded-full"
                />
                <motion.div 
                  animate={{ 
                    rotate: -360,
                  }}
                  transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
                  className="absolute inset-10 border border-accent-cyan/10 rounded-full"
                />
                
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="relative">
                    <div className="w-32 h-32 rounded-3xl bg-gradient-to-br from-accent-purple to-accent-cyan p-[1px] shadow-[0_0_50px_rgba(34,211,238,0.2)]">
                      <div className="w-full h-full bg-background rounded-[23px] flex items-center justify-center">
                         <div className="w-16 h-16 rounded-2xl bg-white/5 flex items-center justify-center">
                            <div className="w-8 h-8 bg-gradient-to-br from-accent-purple to-accent-cyan rounded-lg" />
                         </div>
                      </div>
                    </div>
                    
                    {/* Floating badges */}
                    <motion.div 
                      animate={{ y: [0, -10, 0] }}
                      transition={{ duration: 4, repeat: Infinity }}
                      className="absolute -top-12 -right-8"
                    >
                      <Badge variant="cyan" className="shadow-lg backdrop-blur-md">Active Flow</Badge>
                    </motion.div>
                    <motion.div 
                      animate={{ y: [0, 10, 0] }}
                      transition={{ duration: 5, repeat: Infinity }}
                      className="absolute -bottom-8 -left-12"
                    >
                      <Badge variant="purple" className="shadow-lg backdrop-blur-md">Executing...</Badge>
                    </motion.div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </GlassCard>
      </div>
    </section>
  );
};

const LogicCard = ({ icon, title, value, subtitle, isAction = false }: any) => (
  <div className={`p-5 rounded-2xl border ${isAction ? "border-accent-cyan/30 bg-accent-cyan/5" : "border-white/10 bg-white/5"} flex gap-4 items-center`}>
    <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${isAction ? "bg-accent-cyan/20" : "bg-white/10"}`}>
      {icon}
    </div>
    <div className="flex-1">
      <div className="text-[10px] uppercase tracking-widest text-muted font-bold mb-1">{title}</div>
      <div className="text-lg font-bold">{value}</div>
      <div className="text-xs text-muted/80">{subtitle}</div>
    </div>
    <div className="w-8 h-8 rounded-full border border-white/10 flex items-center justify-center bg-white/5">
       <div className="w-2 h-2 rounded-full bg-white/40" />
    </div>
  </div>
);
