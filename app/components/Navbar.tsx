"use client";

import { Menu, PanelLeft, LogOut } from "lucide-react";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

export default function Navbar({
  collapsed,
  setCollapsed,
  setMobileOpen,
}: any) {
  const [user, setUser] = useState<any>(null);
  const [showLogout, setShowLogout] = useState(false);
  const router = useRouter();

  useEffect(() => {
    fetchUser();
  }, []);

  const fetchUser = async () => {
    const token = localStorage.getItem("token");
    if (!token) return;

    const res = await fetch("/api/auth/me", {
       credentials: "include",
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    const data = await res.json();
    if (data.status) setUser(data.data);
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    router.push("/login");
  };

  return (
    <>
      <div className="flex items-center justify-between bg-white px-6 py-4 border-b">

        {/* LEFT */}
        <div className="flex items-center gap-3">
          <button className="md:hidden" onClick={() => setMobileOpen(true)}>
            <Menu />
          </button>

          <button
            className="hidden md:block"
            onClick={() => setCollapsed(!collapsed)}
          >
            <PanelLeft />
          </button>

          <h1 className="font-semibold text-gray-700">Dashboard</h1>
        </div>

        {/* RIGHT */}
        <div className="flex items-center gap-4">

          <span className="text-sm text-gray-600">
            {user?.name || "Loading..."}
          </span>

          <div className="w-8 h-8 bg-blue-600 rounded-full" />

          {/* LOGOUT BUTTON */}
          <button
            onClick={() => setShowLogout(true)}
            className="flex items-center gap-1 text-red-600 text-sm"
          >
            <LogOut size={16} />
            Logout
          </button>
        </div>
      </div>

      {/* 🔥 LOGOUT MODAL */}
      {showLogout && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">

          <div className="bg-white p-6 rounded-xl w-80 shadow-lg">

            <h2 className="text-lg font-semibold mb-2">
              Confirm Logout
            </h2>

            <p className="text-sm text-gray-600 mb-4">
              Are you sure you want to logout?
            </p>

            <div className="flex justify-end gap-2">

              <button
                onClick={() => setShowLogout(false)}
                className="px-3 py-1 border rounded"
              >
                Cancel
              </button>

              <button
                onClick={handleLogout}
                className="px-3 py-1 bg-red-600 text-white rounded"
              >
                Logout
              </button>

            </div>
          </div>
        </div>
      )}
    </>
  );
}