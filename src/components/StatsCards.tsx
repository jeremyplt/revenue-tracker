"use client";

import { RevenueEntry, RevenueSource, SOURCE_LABELS, SOURCE_COLORS } from "@/lib/types";

function getCurrentMonth() {
  return new Date().toISOString().slice(0, 7);
}

function getLastMonth() {
  const d = new Date();
  d.setMonth(d.getMonth() - 1);
  return d.toISOString().slice(0, 7);
}

export function StatsCards({ entries }: { entries: RevenueEntry[] }) {
  const currentMonth = getCurrentMonth();
  const lastMonth = getLastMonth();

  const thisMonthTotal = entries
    .filter((e) => e.date.startsWith(currentMonth))
    .reduce((s, e) => s + e.amount, 0);

  const lastMonthTotal = entries
    .filter((e) => e.date.startsWith(lastMonth))
    .reduce((s, e) => s + e.amount, 0);

  const allTimeTotal = entries.reduce((s, e) => s + e.amount, 0);

  const growthPct = lastMonthTotal > 0
    ? (((thisMonthTotal - lastMonthTotal) / lastMonthTotal) * 100).toFixed(1)
    : "N/A";

  const bySource = entries.reduce((acc, e) => {
    acc[e.source] = (acc[e.source] || 0) + e.amount;
    return acc;
  }, {} as Record<string, number>);

  const topSource = Object.entries(bySource).sort((a, b) => b[1] - a[1])[0];

  const cards = [
    {
      title: "This Month",
      value: `€${thisMonthTotal.toLocaleString("fr-FR", { minimumFractionDigits: 2 })}`,
      sub: currentMonth,
      color: "text-blue-600",
    },
    {
      title: "Last Month",
      value: `€${lastMonthTotal.toLocaleString("fr-FR", { minimumFractionDigits: 2 })}`,
      sub: lastMonth,
      color: "text-gray-600",
    },
    {
      title: "Growth",
      value: growthPct === "N/A" ? "N/A" : `${growthPct}%`,
      sub: "vs last month",
      color: parseFloat(growthPct as string) >= 0 ? "text-green-600" : "text-red-600",
    },
    {
      title: "All Time",
      value: `€${allTimeTotal.toLocaleString("fr-FR", { minimumFractionDigits: 2 })}`,
      sub: `${entries.length} entries`,
      color: "text-purple-600",
    },
    {
      title: "Top Source",
      value: topSource ? SOURCE_LABELS[topSource[0] as RevenueSource] : "N/A",
      sub: topSource ? `€${topSource[1].toFixed(2)}` : "",
      color: topSource ? `text-[${SOURCE_COLORS[topSource[0] as RevenueSource]}]` : "text-gray-600",
    },
  ];

  return (
    <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
      {cards.map((c) => (
        <div
          key={c.title}
          className="bg-white dark:bg-gray-900 rounded-xl p-4 shadow-sm border border-gray-200 dark:border-gray-800"
        >
          <p className="text-sm text-gray-500">{c.title}</p>
          <p className={`text-2xl font-bold ${c.color}`}>{c.value}</p>
          <p className="text-xs text-gray-400">{c.sub}</p>
        </div>
      ))}
    </div>
  );
}
