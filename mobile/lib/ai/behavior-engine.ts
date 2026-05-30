import type {
  AIInsight,
  ClarityScore,
  ExpenseCategory,
  ExpenseEvent,
  MonthProjection,
  SpendingPattern,
} from "./types";

const categoryLabels: Record<ExpenseCategory, string> = {
  transport: "transporte",
  coffee: "café",
  groceries: "super",
  food: "comida",
  subscription: "suscripciones",
  shopping: "compras",
  health: "salud",
  general: "gastos generales",
};

export function detectSpendingPatterns(expenses: ExpenseEvent[]): SpendingPattern[] {
  const patterns: SpendingPattern[] = [];
  const byMerchant = groupBy(expenses, (expense) => expense.merchant.toLowerCase());

  for (const [merchant, items] of Object.entries(byMerchant)) {
    if (items.length >= 3) {
      patterns.push({
        signal: "subscription_like",
        confidence: 0.78,
        merchant,
        summary: `${merchant} aparece con frecuencia suficiente para revisarlo como hábito o recurrencia.`,
        severity: "soft",
      });
    }
  }

  const lateNight = expenses.filter((expense) => {
    const hour = new Date(expense.occurredAt).getHours();
    return hour >= 21 || hour <= 2;
  });

  if (lateNight.length >= 2) {
    patterns.push({
      signal: "late_night",
      confidence: 0.82,
      summary: "Hay gasto nocturno repetido; conviene observar si aparece en días de cansancio.",
      severity: "medium",
    });
  }

  const smallInvisible = expenses.filter((expense) => expense.amount < 250);
  const invisibleTotal = sum(smallInvisible.map((expense) => expense.amount));
  if (smallInvisible.length >= 4 && invisibleTotal > 700) {
    patterns.push({
      signal: "invisible_spending",
      confidence: 0.86,
      summary: "Varios gastos pequeños están sumando más de lo que parecen por separado.",
      severity: "soft",
    });
  }

  const previousMonth = expenses.filter((expense) =>
    expense.occurredAt.includes("previous"),
  );
  if (previousMonth.length > 0 && expenses.length < previousMonth.length) {
    patterns.push({
      signal: "positive_shift",
      confidence: 0.74,
      summary: "Tu ritmo impulsivo parece más bajo que el mes anterior.",
      severity: "soft",
    });
  }

  return patterns;
}

export function projectMonth(input: {
  spentSoFar: number;
  budget: number;
  dayOfMonth: number;
  daysInMonth: number;
}): MonthProjection {
  const dailyAverage = input.spentSoFar / Math.max(input.dayOfMonth, 1);
  const projectedSpend = Math.round(dailyAverage * input.daysInMonth);
  const remaining = input.budget - projectedSpend;
  const status =
    projectedSpend <= input.budget * 0.92
      ? "calm"
      : projectedSpend <= input.budget
        ? "watch"
        : "tight";

  return {
    projectedSpend,
    budget: input.budget,
    remaining,
    status,
    summary:
      status === "calm"
        ? "Tu mes proyecta cerrar con margen."
        : status === "watch"
          ? "Tu mes aún puede cerrar bien si mantienes el ritmo."
          : "Tu proyección está por encima del ritmo deseado.",
  };
}

export function scoreFinancialClarity(input: {
  expenses: ExpenseEvent[];
  budget: number;
  spent: number;
  goalProgressRatio: number;
}): ClarityScore {
  const budgetScore = clamp(100 - (input.spent / input.budget) * 45, 20, 100);
  const habitScore = clamp(100 - detectSpendingPatterns(input.expenses).length * 8, 40, 100);
  const goalScore = clamp(55 + input.goalProgressRatio * 35, 40, 100);
  const score = Math.round((budgetScore + habitScore + goalScore) / 3);

  return {
    score,
    label: score >= 82 ? "Claro y en calma" : score >= 68 ? "Estable" : "Necesita atención suave",
    drivers: [
      "ritmo del mes",
      "consistencia de hábitos",
      "avance hacia metas",
    ],
  };
}

export function generateLocalInsights(input: {
  patterns: SpendingPattern[];
  projection: MonthProjection;
  clarity: ClarityScore;
}): AIInsight[] {
  const insights: AIInsight[] = [];

  if (input.patterns.length > 0) {
    const pattern = input.patterns[0];
    insights.push({
      id: `pattern-${pattern.signal}`,
      type: "pattern",
      title: "Patrón detectado",
      body: rewritePattern(pattern),
      tone: "reflective",
      confidence: pattern.confidence,
      action: { label: "Revisar con calma", kind: "review" },
    });
  }

  insights.push({
    id: "projection-current-month",
    type: "prediction",
    title: "Proyección del mes",
    body: input.projection.summary,
    tone: input.projection.status === "calm" ? "supportive" : "calm",
    confidence: 0.81,
    action:
      input.projection.status === "tight"
        ? { label: "Ajustar ritmo", kind: "reduce" }
        : undefined,
  });

  insights.push({
    id: "clarity-score",
    type: "clarity",
    title: input.clarity.label,
    body: `Tu claridad financiera está en ${input.clarity.score}. El foco está en ${input.clarity.drivers.join(", ")}.`,
    tone: "supportive",
    confidence: 0.88,
  });

  return insights;
}

function rewritePattern(pattern: SpendingPattern) {
  switch (pattern.signal) {
    case "late_night":
      return "Tus gastos nocturnos aparecen con cierta repetición. Podría valer la pena observar cómo se relacionan con cansancio o estrés.";
    case "invisible_spending":
      return "Los gastos pequeños están teniendo más peso del que aparentan. No es grave; solo conviene hacerlos visibles.";
    case "subscription_like":
      return "Hay un comercio que aparece seguido. Puede ser hábito útil o una recurrencia que conviene revisar.";
    case "positive_shift":
      return "Estás gastando con menos impulso que antes. Ese cambio es pequeño, pero valioso.";
    default:
      return pattern.summary;
  }
}

function groupBy<T>(items: T[], keyFor: (item: T) => string) {
  return items.reduce<Record<string, T[]>>((groups, item) => {
    const key = keyFor(item);
    groups[key] ??= [];
    groups[key].push(item);
    return groups;
  }, {});
}

function sum(values: number[]) {
  return values.reduce((total, value) => total + value, 0);
}

function clamp(value: number, min: number, max: number) {
  return Math.min(Math.max(value, min), max);
}

export function categoryLabel(category: ExpenseCategory) {
  return categoryLabels[category];
}
