export type Expense = {
  id: string;
  merchant: string;
  category: string;
  amount: number;
  time: string;
  symbol: { ios: string; android: string; web: string };
};

export type Goal = {
  id: string;
  title: string;
  progress: number;
  target: number;
  symbol: { ios: string; android: string; web: string };
};

export const dashboardData = {
  userName: "Vale",
  remaining: 18420,
  monthlyBudget: 42000,
  spent: 23580,
  spendingProgress: 0.56,
  paceLabel: "Ritmo tranquilo",
  statusLabel: "En control",
  insight:
    "Gastaste menos en delivery esta semana que lo habitual. Buen momento para avanzar tu meta de viaje.",
  recentExpenses: [
    {
      id: "1",
      merchant: "Uber",
      category: "Transporte",
      amount: 350,
      time: "Hoy · 9:12",
      symbol: { ios: "car.fill", android: "directions_car", web: "directions_car" },
    },
    {
      id: "2",
      merchant: "Café Nin",
      category: "Café",
      amount: 180,
      time: "Hoy · 8:40",
      symbol: { ios: "cup.and.saucer.fill", android: "local_cafe", web: "local_cafe" },
    },
    {
      id: "3",
      merchant: "Soriana",
      category: "Super",
      amount: 2400,
      time: "Ayer",
      symbol: { ios: "basket.fill", android: "shopping_basket", web: "shopping_basket" },
    },
  ] satisfies Expense[],
  goals: [
    {
      id: "g1",
      title: "Viaje a Oaxaca",
      progress: 12400,
      target: 28000,
      symbol: { ios: "airplane", android: "flight", web: "flight" },
    },
    {
      id: "g2",
      title: "Fondo de calma",
      progress: 8200,
      target: 15000,
      symbol: { ios: "leaf.fill", android: "eco", web: "eco" },
    },
  ] satisfies Goal[],
  streak: {
    days: 12,
    label: "Días dentro de tu ritmo",
    milestone: "Mejor racha del mes",
  },
  dailyScore: 82,
};
