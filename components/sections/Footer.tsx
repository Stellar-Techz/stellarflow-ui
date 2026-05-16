"use client";

import React from "react";
import Link from "next/link";

export const Footer = () => {
  return (
    <footer className="py-20 px-6 border-t border-white/10 relative overflow-hidden">
      <div className="absolute bottom-0 left-0 w-full h-[300px] bg-accent-purple/5 blur-[100px] -z-10" />
      <div className="max-w-7xl mx-auto grid md:grid-cols-4 gap-12">
        <div className="col-span-2">
          <Link href="/" className="flex items-center gap-2 mb-6">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-accent-purple to-accent-cyan flex items-center justify-center">
              <div className="w-4 h-4 bg-background rounded-sm rotate-45" />
            </div>
            <span className="text-xl font-bold tracking-tight">BagFlow</span>
          </Link>
          <p className="text-muted max-w-sm mb-8">
            The ultimate automation platform for Web3 creator tokens. Turn your assets into active yield-generating flows.
          </p>
          <div className="flex gap-4">
             {/* Social links placeholders */}
             <div className="w-10 h-10 rounded-full bg-white/5 border border-white/10" />
             <div className="w-10 h-10 rounded-full bg-white/5 border border-white/10" />
             <div className="w-10 h-10 rounded-full bg-white/5 border border-white/10" />
          </div>
        </div>
        
        <div>
          <h4 className="font-bold mb-6">Platform</h4>
          <ul className="space-y-4 text-sm text-muted">
            <li><Link href="/dashboard" className="hover:text-accent-cyan transition-colors">Explore</Link></li>
            <li><Link href="/builder" className="hover:text-accent-cyan transition-colors">Strategies</Link></li>
            <li><Link href="#" className="hover:text-accent-cyan transition-colors">Security</Link></li>
            <li><Link href="#" className="hover:text-accent-cyan transition-colors">Governance</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="font-bold mb-6">Resources</h4>
          <ul className="space-y-4 text-sm text-muted">
            <li><Link href="https://docs.bagflow.xyz" className="hover:text-accent-cyan transition-colors">Documentation</Link></li>
            <li><Link href="#" className="hover:text-accent-cyan transition-colors">API Reference</Link></li>
            <li><Link href="#" className="hover:text-accent-cyan transition-colors">Community</Link></li>
            <li><Link href="#" className="hover:text-accent-cyan transition-colors">Support</Link></li>
          </ul>
        </div>
      </div>
      <div className="max-w-7xl mx-auto mt-20 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-muted/60">
         <p>© 2026 BagFlow Protocol. All rights reserved.</p>
         <div className="flex gap-8">
            <Link href="#" className="hover:text-white transition-colors">Privacy Policy</Link>
            <Link href="#" className="hover:text-white transition-colors">Terms of Service</Link>
         </div>
      </div>
    </footer>
  );
};
