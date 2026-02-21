"use client";

import { useState } from "react";
import { RevenueSource, SOURCE_LABELS } from "@/lib/types";

interface Props {
  onAdd: (entry: {
    date: string;
    source: RevenueSource;
    amount: number;
    currency: string;
    label?: string;
  }) => void;
}

export function AddEntryForm({ onAdd }: Props) {
  const [date, setDate] = useState(new Date().toISOString().slice(0, 10));
  const [source, setSource] = useState<RevenueSource>("app_store");
  const [amount, setAmount] = useState("");
  const [label, setLabel] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!amount || isNaN(parseFloat(amount))) return;
    onAdd({
      date,
      source,
      amount: parseFloat(amount),
      currency: "EUR",
      label: label || undefined,
    });
    setAmount("");
    setLabel("");
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white dark:bg-gray-900 rounded-xl p-6 shadow-sm border border-gray-200 dark:border-gray-800"
    >
      <h2 className="text-lg font-semibold mb-4">Add Revenue Entry</h2>
      <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
        <input
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
          className="rounded-lg border border-gray-300 dark:border-gray-700 px-3 py-2 dark:bg-gray-800"
        />
        <select
          value={source}
          onChange={(e) => setSource(e.target.value as RevenueSource)}
          className="rounded-lg border border-gray-300 dark:border-gray-700 px-3 py-2 dark:bg-gray-800"
        >
          {Object.entries(SOURCE_LABELS).map(([k, v]) => (
            <option key={k} value={k}>{v}</option>
          ))}
        </select>
        <input
          type="number"
          step="0.01"
          placeholder="Amount (€)"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          className="rounded-lg border border-gray-300 dark:border-gray-700 px-3 py-2 dark:bg-gray-800"
        />
        <input
          type="text"
          placeholder="Label (optional)"
          value={label}
          onChange={(e) => setLabel(e.target.value)}
          className="rounded-lg border border-gray-300 dark:border-gray-700 px-3 py-2 dark:bg-gray-800"
        />
        <button
          type="submit"
          className="bg-blue-600 hover:bg-blue-700 text-white rounded-lg px-4 py-2 font-medium transition-colors"
        >
          Add
        </button>
      </div>
    </form>
  );
}
