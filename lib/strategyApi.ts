/**
 * strategyApi.ts
 * Isolated API layer for communicating with the Strategy Agent.
 * All fetch logic lives here — UI components never call fetch directly.
 */

import { StrategyOutput } from "@/types/strategy";

const STRATEGY_AGENT_URL = process.env.NEXT_PUBLIC_STRATEGY_AGENT_URL;

export async function analyzeIdea(idea: string): Promise<StrategyOutput> {
  if (!STRATEGY_AGENT_URL) {
    throw new Error(
      "NEXT_PUBLIC_STRATEGY_AGENT_URL is not set. Please configure it in your .env.local file."
    );
  }

  const response = await fetch(`${STRATEGY_AGENT_URL}/generate`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ idea }),
  });

  if (!response.ok) {
    const errorText = await response.text().catch(() => "Unknown error");
    throw new Error(
      `Strategy Agent responded with ${response.status}: ${errorText}`
    );
  }

  const data: StrategyOutput = await response.json();
  return data;
}
