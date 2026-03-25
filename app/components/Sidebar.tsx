"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Building2,
  Users,
  Settings,
} from "lucide-react";

const menu = [
  { name: "Dashboard", path: "/dashboard", icon: LayoutDashboard },
  { name: "Hostels", path: "/hostel", icon: Building2 },
  { name: "Admin", path: "/admin", icon: Users },
  { name: "Settings", path: "/settings", icon: Settings },
];

export default function Sidebar({ collapsed }: { collapsed: boolean }) {
  const pathname = usePathname();

  return (
    <div className="h-full flex flex-col">

      {/* 🔥 LOGO */}
      <div className="p-5 font-bold text-blue-600 border-b text-lg">
        {collapsed ? "SA" : "Super Admin"}
      </div>

      {/* 🔥 MENU */}
      <div className="flex-1 p-3 space-y-2">
        {menu.map((item) => {
          const isActive = pathname === item.path;
          const Icon = item.icon;

          return (
            <Link
              key={item.name}
              href={item.path}
              className={`
                flex items-center gap-3 p-3 rounded-xl transition-all duration-200
                ${isActive
                  ? "bg-blue-100 text-blue-600"
                  : "text-gray-600 hover:bg-gray-100"}
              `}
            >
              <Icon size={20} />

              {!collapsed && <span>{item.name}</span>}
            </Link>
          );
        })}
      </div>
    </div>
  );
}