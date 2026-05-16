"use client";

import React from "react";
import { usePathname } from "next/navigation";
import { TopNav } from "./TopNav";
import { Sidebar } from "@/components/shared/Sidebar";
import { ActivityFeed } from "./ActivityFeed";

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isRulesPage = pathname === "/dashboard/rules";
  const isMonitorPage = pathname === "/dashboard/monitor";
  const isAlertsPage = pathname === "/dashboard/alerts";

  let topNavVariant: "default" | "minimal" | "monitor" | "alerts" = "default";
  if (isRulesPage) topNavVariant = "minimal";
  if (isMonitorPage) topNavVariant = "monitor";
  if (isAlertsPage) topNavVariant = "alerts";

  const hideActivityFeed = isRulesPage || isMonitorPage || isAlertsPage;

  return (
    <div className="min-h-screen bg-background-dark text-foreground selection:bg-accent-cyan/30 flex flex-col">
      <TopNav variant={topNavVariant} />
      <div className="flex flex-1 overflow-hidden">
        <Sidebar variant="dark" />
        <main className="flex-1 min-w-0 bg-[#0d0d12] overflow-y-auto overflow-x-hidden">
          {children}
        </main>
        {!hideActivityFeed && <ActivityFeed />}
      </div>
    </div>
  );
}

