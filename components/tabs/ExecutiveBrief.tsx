"use client";

/**
 * ExecutiveBrief.tsx — Tab 3 (placeholder)
 *
 * Will consume strategyOutput to generate a one-page executive summary
 * suitable for investor pitches and board reports.
 */

import { StrategyOutput } from "@/types/strategy";

interface ExecutiveBriefProps {
  strategyOutput: StrategyOutput | null;
}

export default function ExecutiveBrief({ strategyOutput }: ExecutiveBriefProps) {
  return (
    <div className="flex flex-col gap-6 max-w-4xl">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Executive Brief</h1>
        <p className="text-gray-500 mt-1 text-sm">
          One-page investor-ready summary generated from your strategy.
        </p>
      </div>

      <div className="bg-white rounded-xl border border-dashed border-gray-300 p-12 flex flex-col items-center justify-center text-center">
        <div className="w-12 h-12 rounded-full bg-gray-100 flex items-center justify-center mb-4">
          <svg className="w-6 h-6 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
              d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
          </svg>
        </div>
        <h3 className="text-gray-700 font-semibold mb-1">Coming Soon</h3>
        <p className="text-gray-400 text-sm max-w-xs">
          Executive Brief will auto-generate from your strategic plan and financial pulse data.
        </p>
        {strategyOutput && (
          <p className="mt-4 text-xs text-green-600 bg-green-50 px-3 py-1 rounded-full">
            ✓ Strategy data ready — waiting for Brief Agent integration
          </p>
        )}
      </div>
    </div>
  );
}
