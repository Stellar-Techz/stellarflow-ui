"use client";

import React from "react";
import { LayoutDashboard, PlusCircle, ListTodo, Activity, Bell, Server } from "lucide-react";
import { cn } from "@/lib/utils";

export const Sidebar = () => {
  return (
    <aside className="w-64 border-r border-white/5 bg-background-dark flex flex-col h-[calc(100vh-64px)] sticky top-16">
      <div className="p-6">
        <div className="mb-8">
          <h2 className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/40 mb-1">Automation</h2>
          <p className="text-[10px] font-medium text-accent-purple/60">PRECISION TERMINAL</p>
        </div>

        <nav className="space-y-2">
          <NavItem icon={<LayoutDashboard size={18} />} label="Dashboard" active />
          <NavItem icon={<PlusCircle size={18} />} label="Create Rule" />
          <NavItem icon={<ListTodo size={18} />} label="My Rules" />
          <NavItem icon={<Activity size={18} />} label="Live Monitor" />
          <NavItem icon={<Bell size={18} />} label="Alerts" />
        </nav>
      </div>

      <div className="mt-auto p-6">
        <div className="p-4 rounded-xl bg-white/[0.02] border border-white/5">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-2 h-2 rounded-full bg-accent-green animate-pulse" />
            <span className="text-xs font-bold uppercase tracking-wider">System Health</span>
          </div>
          <div className="flex items-center gap-2 text-[10px] text-muted">
            <Server size={12} />
            <span>Node Active: US-EAST-1</span>
          </div>
        </div>
      </div>
    </aside>
  );
};

const NavItem = ({ icon, label, active = false }: any) => (
  <button
    className={cn(
      "w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200 group",
      active 
        ? "bg-accent-purple/10 text-accent-purple shadow-[inset_0_0_20px_rgba(139,92,246,0.05)] border border-accent-purple/20" 
        : "text-muted hover:text-white hover:bg-white/5"
    )}
  >
    <span className={cn(active ? "text-accent-purple" : "text-muted group-hover:text-white")}>
      {icon}
    </span>
    {label}
  </button>
);
