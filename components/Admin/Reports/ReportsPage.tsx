"use client";

import { useEffect, useState } from "react";
import apiClient from "@/utils/api";
import {
  FileText,
  Users,
  FolderKanban,
  IndianRupee,
  TrendingUp,
  Download,
} from "lucide-react";

export default function ReportsPage() {
  const [stats, setStats] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  // 🔥 API CALL
  useEffect(() => {
    console.log("🚀 Reports Page Mounted");

    const fetchStats = async () => {
      try {
        console.log("📡 Calling API...");

        const res = await apiClient.get("/admin/dashboard-stats");

        console.log("✅ STATUS:", res.status);
        console.log("📦 RESPONSE DATA:", res.data);

        setStats(res.data);
      } catch (error: any) {
        console.log("❌ API ERROR:", error.message);
        console.log("❌ RESPONSE:", error.response?.data);
        console.log("❌ STATUS:", error.response?.status);
      } finally {
        setLoading(false);
      }
    };

    fetchStats();
  }, []);

  // ---------------- LOADING ----------------
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <h2 className="text-xl font-semibold">Loading Reports...</h2>
      </div>
    );
  }

  // ---------------- ERROR ----------------
  if (!stats) {
    return (
      <div className="min-h-screen flex items-center justify-center text-red-500">
        ❌ No data received from API
      </div>
    );
  }

  // ---------------- CARDS ----------------
  const cards = [
    {
      title: "Total Projects",
      value: stats.projects?.total || 0,
      icon: FolderKanban,
    },
    {
      title: "Team Members",
      value: stats.team?.total || 0,
      icon: Users,
    },
    {
      title: "Pending Dues",
      value: `₹${stats.dues?.pending?.amount || 0}`,
      icon: IndianRupee,
    },
    {
      title: "KPI Completion",
      value: `${stats.kpiCompletion || 0}%`,
      icon: TrendingUp,
    },
  ];

  return (
    <div className="min-h-screen bg-slate-50 p-6">

      {/* HEADER */}
      <div className="mb-6 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-3xl font-bold text-slate-800">Reports</h1>
          <p className="text-sm text-slate-500">
            Analytics and performance overview
          </p>
        </div>

        <div className="flex gap-3">
          <button className="flex items-center gap-2 rounded-lg bg-white px-4 py-2 shadow">
            <Download size={18} />
            PDF
          </button>

          <button className="flex items-center gap-2 rounded-lg bg-indigo-600 px-4 py-2 text-white">
            <Download size={18} />
            Excel
          </button>
        </div>
      </div>

      {/* DEBUG PANEL */}
      <div className="bg-white p-4 mb-6 rounded shadow">
        <h3 className="font-bold mb-2">API DEBUG</h3>
        <pre className="text-xs overflow-auto">
          {JSON.stringify(stats, null, 2)}
        </pre>
      </div>

      {/* CARDS */}
      <div className="mb-6 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
        {cards.map((card) => {
          const Icon = card.icon;

          return (
            <div key={card.title} className="bg-white p-5 rounded shadow">
              <div className="flex justify-between">
                <div>
                  <p className="text-gray-500">{card.title}</p>
                  <h2 className="text-2xl font-bold">{card.value}</h2>
                </div>

                <div className="bg-indigo-100 p-3 rounded">
                  <Icon className="text-indigo-600" />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* PROJECT STATUS */}
      <div className="bg-white p-6 rounded shadow mb-6">
        <h2 className="font-semibold mb-3">Project Status</h2>

        {["active", "pending", "completed", "rejected"].map((key) => (
          <div key={key} className="flex justify-between py-1">
            <span className="capitalize">{key}</span>
            <span>{stats.projects?.[key] || 0}</span>
          </div>
        ))}
      </div>

      {/* TEAM */}
      <div className="bg-white p-6 rounded shadow mb-6">
        <h2 className="font-semibold mb-3">Team Distribution</h2>

        {Object.entries(stats.team?.byRole || {}).map(
          ([role, count]: any) => (
            <div key={role} className="flex justify-between">
              <span>{role}</span>
              <span>{count}</span>
            </div>
          )
        )}
      </div>

      {/* TASK */}
      <div className="bg-white p-6 rounded shadow">
        <h2 className="font-semibold mb-3">Task Performance</h2>

        <div className="grid md:grid-cols-4 gap-4">
          <div>Completed: {stats.taskPerformance?.complete || 0}</div>
          <div>Pending: {stats.taskPerformance?.pending || 0}</div>
          <div>In Progress: {stats.taskPerformance?.inProgress || 0}</div>
          <div>Cancelled: {stats.taskPerformance?.cancelled || 0}</div>
        </div>
      </div>

      {/* FOOTER */}
      <div className="text-center text-sm text-gray-500 mt-6">
        Last Updated:{" "}
        {stats.generatedAt
          ? new Date(stats.generatedAt).toLocaleString()
          : "-"}
      </div>
    </div>
  );
}