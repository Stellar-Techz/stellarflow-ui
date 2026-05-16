"use client";

import React from "react";
import { LayoutDashboard, PlusCircle, ListTodo, Activity, Bell, Rocket } from "lucide-react";
import { cn } from "@/lib/utils";
import Link from "next/link";
import { Button } from "@/components/ui/Button";

export const BuilderSidebar = () => {
  return (
    <aside className="w-64 border-r border-white/5 bg-background-teal flex flex-col h-[calc(100vh-64px)] sticky top-16">
      <div className="p-6">
        <div className="mb-8">
          <h2 className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/40 mb-1">Automation Hub</h2>
          <p className="text-[10px] font-medium text-accent-cyan/60">PRECISION VELOCITY</p>
        </div>

        <nav className="space-y-2">
          <NavItem href="/dashboard" icon={<LayoutDashboard size={18} />} label="Dashboard" />
          <NavItem href="/builder" icon={<PlusCircle size={18} />} label="Create Rule" active />
          <NavItem href="/dashboard/rules" icon={<ListTodo size={18} />} label="My Rules" />
          <NavItem href="/dashboard/monitor" icon={<Activity size={18} />} label="Live Monitor" />
          <NavItem href="/dashboard/alerts" icon={<Bell size={18} />} label="Alerts" />
        </nav>
      </div>

      <div className="mt-auto p-6">
        <Button variant="primary" className="w-full bg-gradient-to-r from-accent-cyan to-accent-purple border-none gap-2">
          <Rocket size={16} />
          Launch Builder
        </Button>
      </div>
    </aside>
  );
};

const NavItem = ({ href, icon, label, active = false }: any) => (
  <Link
    href={href}
    className={cn(
      "w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200 group",
      active 
        ? "bg-accent-cyan/10 text-accent-cyan shadow-[0_0_20px_rgba(34,211,238,0.05)] border border-accent-cyan/20" 
        : "text-muted hover:text-white hover:bg-white/5"
    )}
  >
    <span className={cn(active ? "text-accent-cyan" : "text-muted group-hover:text-white")}>
      {icon}
    </span>
    {label}
  </Link>
);
