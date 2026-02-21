"use client";

import { useState, useEffect, useCallback } from "react";
import { RevenueEntry } from "@/lib/types";
import {
  getEntries,
  addEntry,
  deleteEntry,
  getMonthlyRevenue,
  exportCSV,
  importCSV,
  saveEntries,
} from "@/lib/storage";
import { StatsCards } from "@/components/StatsCards";
import { RevenueChart } from "@/components/RevenueChart";
import { AddEntryForm } from "@/components/AddEntryForm";
import { EntryTable } from "@/components/EntryTable";

export default function Home() {
  const [entries, setEntries] = useState<RevenueEntry[]>([]);

  useEffect(() => {
    setEntries(getEntries());
  }, []);

  const refresh = useCallback(() => setEntries(getEntries()), []);

  const handleAdd = (entry: Omit<RevenueEntry, "id">) => {
    addEntry(entry);
    refresh();
  };

  const handleDelete = (id: string) => {
    deleteEntry(id);
    refresh();
  };

  const handleExport = () => {
    const csv = exportCSV(entries);
    const blob = new Blob([csv], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `revenue-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
  };

  const handleImport = () => {
    const input = document.createElement("input");
    input.type = "file";
    input.accept = ".csv";
    input.onchange = (e) => {
      const file = (e.target as HTMLInputElement).files?.[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        const imported = importCSV(reader.result as string);
        const current = getEntries();
        const newEntries = imported.map((e) => ({ ...e, id: crypto.randomUUID() }));
        saveEntries([...current, ...newEntries]);
        refresh();
      };
      reader.readAsText(file);
    };
    input.click();
  };

  const monthlyData = getMonthlyRevenue(entries);

  return (
    <main className="min-h-screen bg-gray-50 dark:bg-gray-950 p-6 md:p-10">
      <div className="max-w-7xl mx-auto space-y-6">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold">Revenue Tracker</h1>
            <p className="text-gray-500">
              Consolidated revenue from App Store, Google Play, Shopify & Skool
            </p>
          </div>
          <div className="flex gap-2">
            <button
              onClick={handleImport}
              className="px-4 py-2 text-sm border border-gray-300 dark:border-gray-700 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
            >
              Import CSV
            </button>
            <button
              onClick={handleExport}
              className="px-4 py-2 text-sm bg-gray-900 dark:bg-white text-white dark:text-gray-900 rounded-lg hover:opacity-90 transition-colors"
            >
              Export CSV
            </button>
          </div>
        </div>

        <StatsCards entries={entries} />
        <AddEntryForm onAdd={handleAdd} />
        {monthlyData.length > 0 && <RevenueChart data={monthlyData} />}
        <EntryTable entries={entries} onDelete={handleDelete} />
      </div>
    </main>
  );
}
