export type ExpenseInputSource = "typed" | "voice" | "receipt" | "manual";

export type ExpenseCategory =
  | "transport"
  | "coffee"
  | "groceries"
  | "food"
  | "subscription"
  | "shopping"
  | "health"
  | "general";

export type PaymentType = "cash" | "debit" | "credit" | "unknown";

export type ExpenseEvent = {
  id: string;
  userId: string;
  merchant: string;
  amount: number;
  currency: "MXN";
  category: ExpenseCategory;
  occurredAt: string;
  source: ExpenseInputSource;
  paymentType: PaymentType;
  rawText?: string;
};

export type BehavioralSignal =
  | "late_night"
  | "stress_window"
  | "impulse_cluster"
  | "subscription_like"
  | "goal_drag"
  | "positive_shift"
  | "invisible_spending";

export type SpendingPattern = {
  signal: BehavioralSignal;
  confidence: number;
  category?: ExpenseCategory;
  merchant?: string;
  summary: string;
  severity: "soft" | "medium" | "high";
};

export type FinancialMemory = {
  userId: string;
  preferredTone: "calm" | "direct" | "minimal";
  primaryGoal?: {
    id: string;
    title: string;
    targetAmount: number;
    currentAmount: number;
  };
  recurringMerchants: string[];
  sensitiveCategories: ExpenseCategory[];
  lastUpdatedAt: string;
};

export type ClarityScore = {
  score: number;
  label: string;
  drivers: string[];
};

export type AIInsight = {
  id: string;
  type:
    | "pattern"
    | "prediction"
    | "emotional"
    | "subscription"
    | "recommendation"
    | "goal"
    | "story"
    | "clarity";
  title: string;
  body: string;
  tone: "calm" | "supportive" | "celebratory" | "reflective";
  confidence: number;
  action?: {
    label: string;
    kind: "reduce" | "review" | "save" | "pause" | "learn";
  };
};

export type MonthProjection = {
  projectedSpend: number;
  budget: number;
  remaining: number;
  status: "calm" | "watch" | "tight";
  summary: string;
};

export type ModelTask =
  | "categorize_expense"
  | "detect_subscription"
  | "score_clarity"
  | "generate_insight"
  | "monthly_story"
  | "notification_copy";

export type ModelRoute = {
  task: ModelTask;
  model: "claude-haiku" | "claude-sonnet";
  maxTokens: number;
  temperature: number;
  cacheTtlSeconds?: number;
};
