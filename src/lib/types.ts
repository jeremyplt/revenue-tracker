export type RevenueSource = "app_store" | "google_play" | "shopify" | "skool" | "other";

export interface RevenueEntry {
  id: string;
  date: string; // YYYY-MM-DD
  source: RevenueSource;
  amount: number;
  currency: string;
  label?: string; // e.g. "Shinobi Pro", "SMT License", "App Secrets"
}

export interface MonthlyRevenue {
  month: string; // YYYY-MM
  app_store: number;
  google_play: number;
  shopify: number;
  skool: number;
  other: number;
  total: number;
}

export const SOURCE_COLORS: Record<RevenueSource, string> = {
  app_store: "#3b82f6",
  google_play: "#22c55e",
  shopify: "#a855f7",
  skool: "#f59e0b",
  other: "#6b7280",
};

export const SOURCE_LABELS: Record<RevenueSource, string> = {
  app_store: "App Store",
  google_play: "Google Play",
  shopify: "Shopify (SMT)",
  skool: "Skool",
  other: "Other",
};
