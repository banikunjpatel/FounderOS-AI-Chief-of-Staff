"use client";

/**
 * FinancialPulse.tsx — Tab 2 (placeholder)
 *
 * Has access to strategyOutput so it can derive financial insights
 * from the strategic plan once this tab is implemented.
 */

import { StrategyOutput } from "@/types/strategy";

interface FinancialPulseProps {
  strategyOutput: StrategyOutput | null;
}

export default function FinancialPulse({ strategyOutput }: FinancialPulseProps) {
  return (
    <div className="flex flex-col gap-6 max-w-4xl">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Financial Pulse</h1>
        <p className="text-gray-500 mt-1 text-sm">
          Revenue models, burn rate projections, and funding milestones.
        </p>
      </div>

      <div className="bg-white rounded-xl border border-dashed border-gray-300 p-12 flex flex-col items-center justify-center text-center">
        <div className="w-12 h-12 rounded-full bg-gray-100 flex items-center justify-center mb-4">
          <svg className="w-6 h-6 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
              d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        </div>
        <h3 className="text-gray-700 font-semibold mb-1">Coming Soon</h3>
        <p className="text-gray-400 text-sm max-w-xs">
          Financial Pulse will derive projections and models from your strategic analysis.
        </p>
        {strategyOutput && (
          <p className="mt-4 text-xs text-green-600 bg-green-50 px-3 py-1 rounded-full">
            ✓ Strategy data ready — waiting for Financial Agent integration
          </p>
        )}
      </div>
    </div>
  );
}
