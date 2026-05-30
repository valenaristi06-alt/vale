import type {
  ExpenseEvent,
  FinancialMemory,
  MonthProjection,
  SpendingPattern,
} from "./types";

const systemTone = `
Eres Vale, un motor de claridad financiera conductual.
No eres chatbot, coach motivacional ni asesor bancario.
Tu voz es calma, breve, humana, premium y no juzga.
Nunca uses vergüenza, urgencia agresiva ni lenguaje corporativo.
Máximo 2 frases salvo que el producto pida una historia mensual.
`.trim();

export function categorizationPrompt(rawInput: string) {
  return {
    system: systemTone,
    user: `
Extrae un gasto desde esta entrada: "${rawInput}".
Devuelve JSON estricto con:
merchant, amount, currency, category, paymentType, confidence.
Si falta algo, usa null y baja confidence.
`.trim(),
  };
}

export function insightPrompt(input: {
  memory: FinancialMemory;
  recentExpenses: ExpenseEvent[];
  patterns: SpendingPattern[];
  projection: MonthProjection;
}) {
  return {
    system: systemTone,
    user: `
Genera un insight financiero conductual.

Memoria del usuario:
${JSON.stringify(input.memory)}

Gastos recientes:
${JSON.stringify(input.recentExpenses)}

Patrones detectados:
${JSON.stringify(input.patterns)}

Proyección:
${JSON.stringify(input.projection)}

Reglas:
- Una sola observación útil.
- No culpar.
- Si sugieres acción, que sea pequeña.
- No mencionar que eres IA.
- Devuelve JSON: title, body, actionLabel, confidence.
`.trim(),
  };
}

export function monthlyStoryPrompt(input: {
  memory: FinancialMemory;
  monthSummary: unknown;
}) {
  return {
    system: systemTone,
    user: `
Escribe una historia mensual de claridad financiera.

Memoria:
${JSON.stringify(input.memory)}

Resumen del mes:
${JSON.stringify(input.monthSummary)}

Formato:
1. 1 frase de apertura.
2. 3 observaciones breves.
3. 1 siguiente paso suave.

Tono: elegante, simple, emocionalmente inteligente.
`.trim(),
  };
}

export function notificationPrompt(input: {
  pattern: SpendingPattern;
  localHour: number;
}) {
  return {
    system: systemTone,
    user: `
Crea una notificación breve para este patrón:
${JSON.stringify(input.pattern)}

Hora local: ${input.localHour}

Reglas:
- Máximo 85 caracteres.
- No asustar.
- No sonar a banco.
- Debe sentirse como una pausa amable.
`.trim(),
  };
}
