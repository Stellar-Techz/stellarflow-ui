"use client";

import React from "react";
import { Button } from "@/components/ui/Button";
import { Wallet } from "lucide-react";
import Link from "next/link";
import { motion } from "framer-motion";

export const Navbar = () => {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 border-b border-white/10 bg-background/50 backdrop-blur-xl">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        {/* Left: Logo */}
        <Link href="/" className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-accent-purple to-accent-cyan flex items-center justify-center">
            <div className="w-4 h-4 bg-background rounded-sm rotate-45" />
          </div>
          <span className="text-xl font-bold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-white to-white/70">
            BagFlow
          </span>
        </Link>

        {/* Center: Links */}
        <div className="hidden md:flex items-center gap-8">
          <NavLink href="/dashboard">Explore</NavLink>
          <NavLink href="https://docs.bagflow.xyz">Docs</NavLink>
          <NavLink href="#">Community</NavLink>
        </div>

        {/* Right: Wallet */}
        <Link href="/dashboard">
          <Button variant="secondary" className="gap-2 px-4 py-2 text-sm rounded-full">
            <Wallet size={16} className="text-accent-cyan" />
            <span className="hidden sm:inline">Connect Wallet</span>
            <span className="sm:hidden">Connect</span>
          </Button>
        </Link>
      </div>
    </nav>
  );
};

const NavLink = ({ href, children, active = false }: { href: string; children: React.ReactNode; active?: boolean }) => (
  <Link 
    href={href} 
    className={`relative text-sm font-medium transition-colors hover:text-white ${active ? "text-white" : "text-muted"}`}
  >
    {children}
    {active && (
      <motion.div 
        layoutId="nav-underline"
        className="absolute -bottom-[31px] left-0 right-0 h-0.5 bg-accent-cyan neon-glow-cyan"
      />
    )}
  </Link>
);
