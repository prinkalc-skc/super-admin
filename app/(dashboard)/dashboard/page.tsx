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

import {
  Building2,
  Users,
  UserPlus,
  Activity,
} from "lucide-react";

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

      {/* HEADER */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
            Dashboard
          </h1>
          <p className="text-gray-500 text-sm">
            Welcome back 👋 Here's what's happening today
          </p>
        </div>

        {/* FILTER */}
        <select
          value={range}
          onChange={(e) => setRange(e.target.value)}
          className="px-3 py-2 border rounded-lg text-sm bg-white dark:bg-gray-800"
        >
          <option value="7">Last 7 Days</option>
          <option value="30">Last 30 Days</option>
          <option value="90">Last 3 Months</option>
        </select>
      </div>

      {/* STATS */}
      <div className="grid grid-cols-4 gap-6">

        <Card
          icon={<Building2 size={20} />}
          title="Total Hostels"
          value={dashboard?.totalHostels || 0}
          change="+2 this month"
          color="blue"
        />

        <Card
          icon={<Users size={20} />}
          title="Admins"
          value={dashboard?.totalAdmins || 0}
          change="+1 new"
          color="green"
        />

        <Card
          icon={<UserPlus size={20} />}
          title="New Hostels"
          value={dashboard?.newHostels || 0}
          change="this month"
          color="purple"
        />

        <Card
          icon={<Activity size={20} />}
          title="Active Hostels"
          value={dashboard?.activeHostels || 0}
          change="last 7 days"
          color="orange"
        />

      </div>

      {/* CHART + TABLE */}
      <div className="grid grid-cols-3 gap-6">

        {/* CHART */}
        <div className="col-span-2 bg-white dark:bg-gray-900 p-6 rounded-2xl shadow border">
          <h2 className="mb-4 font-semibold text-gray-800 dark:text-white">
            Hostel Growth
          </h2>

          <ResponsiveContainer width="100%" height={260}>
            <LineChart data={dashboard?.chartData || []}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis dataKey="name" stroke="#9ca3af" />
              <YAxis stroke="#9ca3af" />
              <Tooltip />

              <Line
                type="monotone"
                dataKey="hostels"
                stroke="#3b82f6"
                strokeWidth={3}
                dot={{ r: 4 }}
                activeDot={{ r: 6 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* TABLE */}
        <div className="bg-white dark:bg-gray-900 p-6 rounded-2xl shadow border">
          <h2 className="mb-4 font-semibold text-gray-800 dark:text-white">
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
                <tr
                  key={i}
                  className="border-b hover:bg-gray-50 dark:hover:bg-gray-800 transition"
                >
                  <td className="py-2 font-medium">
                    {admin.name}
                  </td>
                  <td className="py-2 text-blue-600">
                    {admin.role}
                  </td>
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
  icon,
  title,
  value,
  change,
  color,
}: any) {
  const colors: any = {
    blue: "bg-blue-100 text-blue-600",
    green: "bg-green-100 text-green-600",
    purple: "bg-purple-100 text-purple-600",
    orange: "bg-orange-100 text-orange-600",
  };

  return (
    <div className="bg-white dark:bg-gray-900 p-5 rounded-2xl shadow border hover:shadow-md transition flex items-center gap-4">

      <div className={`p-3 rounded-xl ${colors[color]}`}>
        {icon}
      </div>

      <div>
        <p className="text-sm text-gray-500">{title}</p>

        <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
          {value}
        </h2>

        <p className="text-xs text-green-600 mt-1">
          {change}
        </p>
      </div>
    </div>
  );
}