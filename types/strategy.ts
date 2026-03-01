/**
 * Represents a single section within the strategy output.
 * Flexible enough to handle any key-value or nested structure
 * returned by the Strategy Agent.
 */
export interface StrategySection {
  title: string;
  content: string | string[] | Record<string, unknown>;
}

/**
 * Top-level response from POST /generate.
 * Uses a flexible shape so it can handle any JSON structure
 * returned by the agent without needing to update types per-iteration.
 */
export interface StrategyOutput {
  // Common well-known keys (add more as the agent schema stabilises)
  summary?: string;
  problem?: string;
  solution?: string;
  target_market?: string;
  competitive_advantage?: string;
  go_to_market?: string | string[];
  risks?: string | string[];
  milestones?: string | string[];
  revenue_model?: string;
  next_steps?: string | string[];

  // Fallback: any extra fields the agent returns
  [key: string]: unknown;
}

export type AnalysisStatus = "idle" | "loading" | "success" | "error";
