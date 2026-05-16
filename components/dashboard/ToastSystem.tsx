"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Zap, Bell, X } from "lucide-react";
import { cn } from "@/lib/utils";

interface Toast {
  id: string;
  title: string;
  message: string;
  icon: "lightning" | "bell";
}

export const ToastSystem = () => {
  const [toasts, setToasts] = useState<Toast[]>([]);

  useEffect(() => {
    // Mock incoming toasts
    const timer1 = setTimeout(() => {
      setToasts((prev) => [
        ...prev,
        {
          id: "1",
          title: "Trigger Fired!",
          message: "Whale Tracker detected 124.5 SOL Buy",
          icon: "lightning",
        },
      ]);
    }, 2000);

    const timer2 = setTimeout(() => {
      setToasts((prev) => [
        ...prev,
        {
          id: "2",
          title: "Webhook Sent",
          message: "Alert dispatched to Discord Terminal",
          icon: "bell",
        },
      ]);
    }, 3500);

    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
    };
  }, []);

  const removeToast = (id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-3">
      <AnimatePresence>
        {toasts.map((toast) => (
          <motion.div
            key={toast.id}
            initial={{ opacity: 0, x: 50, scale: 0.95 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95, transition: { duration: 0.2 } }}
            className={cn(
              "glass rounded-2xl p-4 border border-white/10 shadow-2xl flex items-start gap-4 min-w-[320px] max-w-[400px]",
              toast.icon === "lightning" ? "bg-background-dark/90 shadow-[0_0_30px_rgba(139,92,246,0.15)]" : "bg-background-dark/90 shadow-[0_0_30px_rgba(234,179,8,0.15)]"
            )}
          >
            <div className={cn(
              "w-10 h-10 rounded-full flex items-center justify-center shrink-0 border",
              toast.icon === "lightning" 
                ? "bg-accent-purple/20 border-accent-purple/30 text-accent-purple shadow-[0_0_15px_rgba(139,92,246,0.3)]" 
                : "bg-accent-yellow/20 border-accent-yellow/30 text-accent-yellow shadow-[0_0_15px_rgba(234,179,8,0.3)]"
            )}>
              {toast.icon === "lightning" ? <Zap size={18} /> : <Bell size={18} />}
            </div>

            <div className="flex-1 pt-0.5">
              <h4 className="text-sm font-bold text-white mb-1">{toast.title}</h4>
              <p className="text-xs text-muted leading-relaxed">{toast.message}</p>
            </div>

            <button 
              onClick={() => removeToast(toast.id)}
              className="text-muted hover:text-white transition-colors"
            >
              <X size={16} />
            </button>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
};
