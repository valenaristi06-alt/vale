import { currency } from "@/constants/theme";

export function formatMoney(value: number, compact = false) {
  if (compact && value >= 1000) {
    return new Intl.NumberFormat(currency.locale, {
      style: "currency",
      currency: currency.code,
      notation: "compact",
      maximumFractionDigits: 1,
    }).format(value);
  }

  return new Intl.NumberFormat(currency.locale, {
    style: "currency",
    currency: currency.code,
    maximumFractionDigits: 0,
  }).format(value);
}

export function formatPercent(value: number) {
  return `${Math.round(value * 100)}%`;
}
