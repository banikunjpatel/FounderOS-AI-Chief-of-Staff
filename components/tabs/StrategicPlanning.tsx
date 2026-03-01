"use client";

/**
 * StrategicPlanning.tsx — Tab 1
 *
 * Responsibilities:
 *  - Text area for founder idea input
 *  - "Analyze Idea" button with loading state
 *  - Calls analyzeIdea() from lib/strategyApi (no fetch logic here)
 *  - Renders returned JSON as formatted cards
 *  - Lifts strategyOutput up via onOutputChange so Tab 2 / Tab 3 can consume it
 */

import React, { useState } from "react";
import { analyzeIdea } from "@/lib/strategyApi";
import { AnalysisStatus, StrategyOutput } from "@/types/strategy";

// ── helpers ────────────────────────────────────────────────────────────────────

/** Convert a snake_case / kebab-case key into a readable Title Case label. */
function formatKey(key: string): string {
  return key
    .replace(/_/g, " ")
    .replace(/-/g, " ")
    .replace(/\b\w/g, (c) => c.toUpperCase());
}

/** Render any value (string, array, object) as readable JSX. */
function renderValue(value: unknown): React.ReactNode {
  if (value === null || value === undefined) return null;

  if (Array.isArray(value)) {
    return (
      <ul className="list-disc list-inside space-y-1">
        {value.map((item, i) => (
          <li key={i} className="text-gray-700 text-sm leading-relaxed">
            {typeof item === "object" ? JSON.stringify(item, null, 2) : String(item)}
          </li>
        ))}
      </ul>
    );
  }

  if (typeof value === "object") {
    return (
      <pre className="text-xs bg-gray-50 rounded p-3 overflow-x-auto text-gray-600 whitespace-pre-wrap">
        {JSON.stringify(value, null, 2)}
      </pre>
    );
  }

  return <p className="text-gray-700 text-sm leading-relaxed whitespace-pre-wrap">{String(value)}</p>;
}

// ── section card colour map (cosmetic, keyed by common field names) ──────────
const CARD_ACCENT: Record<string, string> = {
  summary: "border-l-blue-500",
  problem: "border-l-red-400",
  solution: "border-l-green-500",
  target_market: "border-l-purple-500",
  competitive_advantage: "border-l-yellow-500",
  go_to_market: "border-l-teal-500",
  revenue_model: "border-l-emerald-500",
  risks: "border-l-orange-400",
  milestones: "border-l-indigo-500",
  next_steps: "border-l-brand-500",
};

// ── component ─────────────────────────────────────────────────────────────────

interface StrategicPlanningProps {
  strategyOutput: StrategyOutput | null;
  onOutputChange: (output: StrategyOutput) => void;
}

export default function StrategicPlanning({
  strategyOutput,
  onOutputChange,
}: StrategicPlanningProps) {
  const [idea, setIdea] = useState("");
  const [status, setStatus] = useState<AnalysisStatus>("idle");
  const [errorMsg, setErrorMsg] = useState("");

  const handleAnalyze = async () => {
    if (!idea.trim()) return;
    setStatus("loading");
    setErrorMsg("");

    try {
      const result = await analyzeIdea(idea.trim());
      onOutputChange(result);
      setStatus("success");
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : "Unexpected error occurred.");
      setStatus("error");
    }
  };

  const outputEntries = strategyOutput
    ? Object.entries(strategyOutput).filter(([, v]) => v !== null && v !== undefined && v !== "")
    : [];

  return (
    <div className="flex flex-col gap-8 max-w-4xl">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Strategic Planning</h1>
        <p className="text-gray-500 mt-1 text-sm">
          Describe your founder idea and let the AI surface strategy, risks, and next steps.
        </p>
      </div>

      {/* Input card */}
      <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-6">
        <label className="block text-sm font-semibold text-gray-700 mb-2">
          Describe your idea
        </label>
        <textarea
          className="w-full h-36 px-4 py-3 rounded-lg border border-gray-300 text-sm text-gray-800
                     placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-brand-500
                     focus:border-transparent resize-none transition"
          placeholder="e.g. A SaaS platform that helps solo founders manage investor relations, cap tables, and fundraising pipelines in one place..."
          value={idea}
          onChange={(e) => setIdea(e.target.value)}
          disabled={status === "loading"}
        />

        <div className="mt-4 flex items-center gap-4">
          <button
            onClick={handleAnalyze}
            disabled={status === "loading" || !idea.trim()}
            className="inline-flex items-center gap-2 px-5 py-2.5 bg-brand-500 hover:bg-brand-600
                       disabled:opacity-50 disabled:cursor-not-allowed text-white text-sm font-semibold
                       rounded-lg transition-colors duration-150 shadow-sm"
          >
            {status === "loading" ? (
              <>
                <svg className="animate-spin w-4 h-4" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                  <path className="opacity-75" fill="currentColor"
                    d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                </svg>
                Analyzing…
              </>
            ) : (
              <>
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                    d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
                Analyze Idea
              </>
            )}
          </button>

          {status === "success" && (
            <span className="text-green-600 text-sm flex items-center gap-1">
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd"
                  d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                  clipRule="evenodd" />
              </svg>
              Analysis complete
            </span>
          )}
        </div>

        {/* Error state */}
        {status === "error" && (
          <div className="mt-4 p-3 rounded-lg bg-red-50 border border-red-200 text-red-700 text-sm">
            <strong>Error:</strong> {errorMsg}
          </div>
        )}
      </div>

      {/* Loading skeleton */}
      {status === "loading" && (
        <div className="space-y-4 animate-pulse">
          {[...Array(4)].map((_, i) => (
            <div key={i} className="bg-white rounded-xl border border-gray-200 p-6">
              <div className="h-4 bg-gray-200 rounded w-1/4 mb-3" />
              <div className="space-y-2">
                <div className="h-3 bg-gray-100 rounded w-full" />
                <div className="h-3 bg-gray-100 rounded w-5/6" />
                <div className="h-3 bg-gray-100 rounded w-4/6" />
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Output cards */}
      {status !== "loading" && outputEntries.length > 0 && (
        <div className="space-y-4">
          <h2 className="text-lg font-semibold text-gray-800">Analysis Results</h2>
          <div className="grid gap-4">
            {outputEntries.map(([key, value]) => {
              const accent = CARD_ACCENT[key] ?? "border-l-gray-400";
              return (
                <div
                  key={key}
                  className={`bg-white rounded-xl border border-gray-200 border-l-4 ${accent} shadow-sm p-5`}
                >
                  <h3 className="text-xs font-bold uppercase tracking-wider text-gray-500 mb-2">
                    {formatKey(key)}
                  </h3>
                  {renderValue(value)}
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
