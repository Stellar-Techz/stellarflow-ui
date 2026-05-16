"use client";

import React from "react";
import { LayoutDashboard, PlusCircle, ListTodo, Activity, Bell, Server, Rocket } from "lucide-react";
import { cn } from "@/lib/utils";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Button } from "@/components/ui/Button";

export const Sidebar = ({ variant = "dark" }: { variant?: "dark" | "teal" }) => {
  const pathname = usePathname();

  return (
    <aside className={cn(
      "w-64 border-r border-white/5 flex flex-col h-[calc(100vh-64px)] sticky top-16 transition-colors duration-300",
      variant === "teal" ? "bg-background-teal" : "bg-[#0b0b0f]"
    )}>
      <div className="p-6">
        <div className="mb-10">
          <h2 className="text-[11px] font-bold uppercase tracking-[0.2em] text-white/90 mb-1">
            Automation
          </h2>
          <p className="text-[9px] font-bold text-white/30 tracking-[0.1em]">
            PRECISION TERMINAL
          </p>
        </div>

        <nav className="space-y-1">
          <NavItem 
            href="/dashboard" 
            icon={<LayoutDashboard size={18} />} 
            label="DASHBOARD" 
            active={pathname === "/dashboard"} 
            accent={variant === "teal" ? "cyan" : "purple"}
          />
          <NavItem 
            href="/builder" 
            icon={<PlusCircle size={18} />} 
            label="CREATE RULE" 
            active={pathname === "/builder"} 
            accent={variant === "teal" ? "cyan" : "purple"}
          />
          <NavItem 
            href="/dashboard/rules" 
            icon={<ListTodo size={18} />} 
            label="MY RULES" 
            active={pathname === "/dashboard/rules"} 
            accent={variant === "teal" ? "cyan" : "purple"}
          />
          <NavItem 
            href="/dashboard/monitor" 
            icon={<Activity size={18} />} 
            label="LIVE MONITOR" 
            active={pathname === "/dashboard/monitor"} 
            accent={variant === "teal" ? "cyan" : "purple"}
          />
          <NavItem 
            href="/dashboard/alerts" 
            icon={<Bell size={18} />} 
            label="ALERTS" 
            active={pathname === "/dashboard/alerts"} 
            accent={variant === "teal" ? "cyan" : "purple"}
          />
        </nav>
      </div>

      <div className="mt-auto p-6">
        <div className="p-4 rounded-xl bg-white/[0.02] border border-white/5">
          <div className="flex items-center gap-3 mb-1">
            <span className="text-[10px] font-bold uppercase tracking-wider text-white/40">System Health</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-accent-purple animate-pulse shadow-[0_0_8px_rgba(139,92,246,0.5)]" />
            <span className="text-xs font-medium text-white/70">Node Active</span>
          </div>
        </div>
      </div>
    </aside>
  );
};

const NavItem = ({ href, icon, label, active = false, accent = "purple" }: any) => (
  <Link
    href={href}
    className={cn(
      "w-full flex items-center gap-3 px-4 py-3.5 rounded-lg text-xs font-bold transition-all duration-200 group",
      active 
        ? accent === "purple" 
          ? "bg-[#2d1b4d] text-white"
          : "bg-accent-cyan/10 text-accent-cyan shadow-[inset_0_0_20px_rgba(34,211,238,0.05)] border-accent-cyan/20"
        : "text-white/40 hover:text-white hover:bg-white/5"
    )}
  >
    <span className={cn(active ? (accent === "purple" ? "text-white" : "text-accent-cyan") : "text-white/40 group-hover:text-white")}>
      {icon}
    </span>
    {label}
  </Link>
);
