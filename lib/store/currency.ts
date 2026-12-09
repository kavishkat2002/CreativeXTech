import type { CurrencyCode } from "./types";

export const LKR_PER_USD = 300;

export function convertFromLkr(priceLkr: number, currency: CurrencyCode): number {
  if (currency === "USD") {
    return Math.round(priceLkr / LKR_PER_USD);
  }
  return Math.round(priceLkr);
}

export function formatStorePrice(priceLkr: number, currency: CurrencyCode): string {
  const value = convertFromLkr(priceLkr, currency);
  if (currency === "USD") {
    return `$${value.toLocaleString("en-US")}`;
  }
  return `LKR ${value.toLocaleString("en-US")}`;
}
