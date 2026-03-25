"use client";

import { useEffect, useState } from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts";

// const data = [
//   { name: "Jan", users: 30 },
//   { name: "Feb", users: 45 },
//   { name: "Mar", users: 60 },
//   { name: "Apr", users: 40 },
//   { name: "May", users: 80 },
// ];

export default function DashboardPage() {
  const [dashboard, setDashboard] = useState<any>(null);
  const [range, setRange] = useState("30");
  const fetchDashboard = async () => {
    const res = await fetch(`/api/dashboard?range=${range}`);
    const data = await res.json();

    if (data.status) {
      setDashboard(data.data);
    }
  };

  useEffect(() => {
    fetchDashboard();
  }, [range]);
  return (
    <div className="space-y-8">

      {/* 🔥 HEADER */}
      <div>
        <h1 className="text-2xl font-bold text-gray-800">Dashboard</h1>
        <p className="text-gray-500 text-sm">
          Welcome back 👋 Here's what's happening today
        </p>
      </div>

      {/* 🔥 STATS CARDS */}
      <div className="grid grid-cols-4 gap-6">
        <Card
          title="Total Hostels"
          value={dashboard?.totalHostels || 0}
          change="+2 this month"
        />

        <Card
          title="Admins"
          value={dashboard?.totalAdmins || 0}
          change="+1 new"
        />

        <Card
          title="New Hostels"
          value={dashboard?.newHostels || 0}
          change="this month"
        />

        <Card
          title="Active Hostels"
          value={dashboard?.activeHostels || 0}
          change="last 7 days"
        />
      </div>

      {/* 🔥 CHART + TABLE GRID */}
      <div className="grid grid-cols-3 gap-6">

        {/* 📈 CHART */}
        <div className="col-span-2 bg-white p-5 rounded-2xl shadow-sm border">
          <h2 className="mb-4 font-semibold text-gray-800">
            User Growth
          </h2>

          <ResponsiveContainer width="100%" height={260}>
            <LineChart data={dashboard?.chartData || []}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" stroke="#9ca3af" />
              <YAxis stroke="#9ca3af" />
              <Tooltip />
              <Line
                type="monotone"
                dataKey="hostels" 
              stroke="#2563eb"
              strokeWidth={3}
              dot={{ r: 4 }}
/>
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* 🧾 TABLE */}
        <div className="bg-white p-5 rounded-2xl shadow-sm border">
          <h2 className="mb-4 font-semibold text-gray-800">
            Recent Admins
          </h2>

          <table className="w-full text-sm">
            <thead>
              <tr className="text-gray-500 border-b">
                <th className="py-2 text-left">Name</th>
                <th className="py-2 text-left">Role</th>
              </tr>
            </thead>

            <tbody>
              {dashboard?.recentAdmins?.map((admin: any, i: number) => (
                <tr key={i} className="border-b hover:bg-gray-50">
                  <td className="py-2">{admin.name}</td>
                  <td className="py-2 text-blue-600">{admin.role}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

      </div>
    </div>
  );
}

function Card({
  title,
  value,
  change,
}: {
  title: string;
  value: string;
  change: string;
}) {
  return (
    <div className="bg-white p-5 rounded-2xl shadow-sm border hover:shadow-md transition">
      <h2 className="text-sm text-gray-500">{title}</h2>

      <p className="text-2xl font-bold text-gray-800 mt-1">
        {value}
      </p>

      <p className="text-xs text-green-600 mt-1">{change}</p>
    </div>
  );
}