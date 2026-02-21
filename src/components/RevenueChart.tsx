"use client";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
import { MonthlyRevenue, SOURCE_COLORS, SOURCE_LABELS, RevenueSource } from "@/lib/types";

export function RevenueChart({ data }: { data: MonthlyRevenue[] }) {
  const sources: RevenueSource[] = ["app_store", "google_play", "shopify", "skool", "other"];

  return (
    <div className="bg-white dark:bg-gray-900 rounded-xl p-6 shadow-sm border border-gray-200 dark:border-gray-800">
      <h2 className="text-lg font-semibold mb-4">Monthly Revenue</h2>
      <ResponsiveContainer width="100%" height={400}>
        <BarChart data={data}>
          <CartesianGrid strokeDasharray="3 3" opacity={0.3} />
          <XAxis dataKey="month" />
          <YAxis tickFormatter={(v) => `€${v}`} />
          <Tooltip
            formatter={(value: number, name: string) => [
              `€${value.toFixed(2)}`,
              SOURCE_LABELS[name as RevenueSource] || name,
            ]}
          />
          <Legend formatter={(v) => SOURCE_LABELS[v as RevenueSource] || v} />
          {sources.map((s) => (
            <Bar key={s} dataKey={s} stackId="revenue" fill={SOURCE_COLORS[s]} />
          ))}
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
