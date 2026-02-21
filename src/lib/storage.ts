import { RevenueEntry, MonthlyRevenue, RevenueSource } from "./types";

const STORAGE_KEY = "revenue_entries";

export function getEntries(): RevenueEntry[] {
  if (typeof window === "undefined") return [];
  const raw = localStorage.getItem(STORAGE_KEY);
  return raw ? JSON.parse(raw) : [];
}

export function saveEntries(entries: RevenueEntry[]) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(entries));
}

export function addEntry(entry: Omit<RevenueEntry, "id">): RevenueEntry {
  const entries = getEntries();
  const newEntry = { ...entry, id: crypto.randomUUID() };
  entries.push(newEntry);
  saveEntries(entries);
  return newEntry;
}

export function deleteEntry(id: string) {
  const entries = getEntries().filter((e) => e.id !== id);
  saveEntries(entries);
}

export function getMonthlyRevenue(entries: RevenueEntry[]): MonthlyRevenue[] {
  const map = new Map<string, MonthlyRevenue>();

  for (const entry of entries) {
    const month = entry.date.slice(0, 7);
    if (!map.has(month)) {
      map.set(month, {
        month,
        app_store: 0,
        google_play: 0,
        shopify: 0,
        skool: 0,
        other: 0,
        total: 0,
      });
    }
    const m = map.get(month)!;
    m[entry.source] += entry.amount;
    m.total += entry.amount;
  }

  return Array.from(map.values()).sort((a, b) => a.month.localeCompare(b.month));
}

export function exportCSV(entries: RevenueEntry[]): string {
  const header = "date,source,amount,currency,label";
  const rows = entries.map(
    (e) => `${e.date},${e.source},${e.amount},${e.currency},${e.label || ""}`
  );
  return [header, ...rows].join("\n");
}

export function importCSV(csv: string): Omit<RevenueEntry, "id">[] {
  const lines = csv.trim().split("\n").slice(1);
  return lines.map((line) => {
    const [date, source, amount, currency, label] = line.split(",");
    return {
      date,
      source: source as RevenueSource,
      amount: parseFloat(amount),
      currency: currency || "EUR",
      label: label || undefined,
    };
  });
}
