import type { ModelRoute, ModelTask } from "./types";

const routes: Record<ModelTask, ModelRoute> = {
  categorize_expense: {
    task: "categorize_expense",
    model: "claude-haiku",
    maxTokens: 180,
    temperature: 0,
    cacheTtlSeconds: 60 * 60 * 24 * 7,
  },
  detect_subscription: {
    task: "detect_subscription",
    model: "claude-haiku",
    maxTokens: 220,
    temperature: 0,
    cacheTtlSeconds: 60 * 60 * 24,
  },
  score_clarity: {
    task: "score_clarity",
    model: "claude-haiku",
    maxTokens: 260,
    temperature: 0.1,
    cacheTtlSeconds: 60 * 30,
  },
  generate_insight: {
    task: "generate_insight",
    model: "claude-sonnet",
    maxTokens: 420,
    temperature: 0.35,
  },
  monthly_story: {
    task: "monthly_story",
    model: "claude-sonnet",
    maxTokens: 900,
    temperature: 0.45,
  },
  notification_copy: {
    task: "notification_copy",
    model: "claude-haiku",
    maxTokens: 120,
    temperature: 0.25,
  },
};

export function routeModel(task: ModelTask): ModelRoute {
  return routes[task];
}

export function shouldUseAdvancedInsightModel(input: {
  patternCount: number;
  hasSensitiveSignal: boolean;
  isMonthlyStory?: boolean;
}) {
  return (
    input.isMonthlyStory ||
    input.hasSensitiveSignal ||
    input.patternCount >= 3
  );
}
