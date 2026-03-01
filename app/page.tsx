"use client";

// Force dynamic rendering — this is a fully interactive client-side app
export const dynamic = "force-dynamic";

/**
 * page.tsx — FounderOS Dashboard root
 *
 * Owns the global strategyOutput state so all 3 tabs can
 * read from it (Tab 2 and 3 will use it in future iterations).
 *
 * Renders:
 *  - Sidebar (tab navigation)
 *  - Active tab panel
 */

import { useState } from "react";
import Sidebar, { TabId } from "@/components/Sidebar";
import StrategicPlanning from "@/components/tabs/StrategicPlanning";
import FinancialPulse from "@/components/tabs/FinancialPulse";
import ExecutiveBrief from "@/components/tabs/ExecutiveBrief";
import { StrategyOutput } from "@/types/strategy";

export default function DashboardPage() {
  // Active tab state
  const [activeTab, setActiveTab] = useState<TabId>("strategic-planning");

  // Global strategy output — lifted here so Financial Pulse & Executive Brief
  // can consume it once those tabs are implemented.
  const [strategyOutput, setStrategyOutput] = useState<StrategyOutput | null>(null);

  return (
    <div className="flex h-full min-h-screen">
      {/* ── Sidebar ── */}
      <Sidebar activeTab={activeTab} onTabChange={setActiveTab} />

      {/* ── Main content ── */}
      <main className="flex-1 overflow-y-auto">
        <div className="px-8 py-8">
          {activeTab === "strategic-planning" && (
            <StrategicPlanning
              strategyOutput={strategyOutput}
              onOutputChange={setStrategyOutput}
            />
          )}

          {activeTab === "financial-pulse" && (
            <FinancialPulse strategyOutput={strategyOutput} />
          )}

          {activeTab === "executive-brief" && (
            <ExecutiveBrief strategyOutput={strategyOutput} />
          )}
        </div>
      </main>
    </div>
  );
}
