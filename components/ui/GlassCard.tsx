"use client";

import * as React from "react";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";

interface GlassCardProps extends React.HTMLAttributes<HTMLDivElement> {
  hoverGlow?: boolean;
}

export const GlassCard = ({ className, hoverGlow = true, children, ...props }: GlassCardProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      whileHover={hoverGlow ? { scale: 1.02, boxShadow: "0 0 25px rgba(34, 211, 238, 0.1)" } : {}}
      className={cn(
        "glass rounded-2xl p-6 transition-all duration-300",
        className
      )}
      {...props}
    >
      {children}
    </motion.div>
  );
};
