"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { loginApi } from "../../services/auth.api";
import Swal from "sweetalert2";

export default function LoginPage() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e: any) => {
  e.preventDefault();
  setLoading(true);

  try {
    const res = await loginApi({ email, password });

    if (res.status) {
      await Swal.fire({
        title: "Login Successful 🎉",
        text: "Redirecting to dashboard...",
        icon: "success",
        timer: 1500,
        showConfirmButton: false,
      });

      localStorage.setItem("token", res.token);

      router.replace("/dashboard");
    } else {
      await Swal.fire({
        title: "Login Failed ❌",
        text: res.message,
        icon: "error",
        confirmButtonColor: "#dc2626",
      });
    }
  } catch (error) {
    await Swal.fire({
      title: "Error ⚠️",
      text: "Something went wrong",
      icon: "error",
    });
  } finally {
    setLoading(false);
  }
};

  return (
    <div className="flex items-center justify-center h-screen">
      <form
        onSubmit={handleLogin}
        className="bg-white p-6 rounded shadow w-80"
      >
        <h2 className="text-xl mb-4 text-center">Super Admin Login</h2>

        <input
          type="email"
          placeholder="Email"
          className="w-full mb-3 p-2 border"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          placeholder="Password"
          className="w-full mb-3 p-2 border"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button
          type="submit"
          disabled={loading}
          className={`w-full p-2 rounded text-white ${loading ? "bg-gray-400" : "bg-blue-600"
            }`}
        >
          {loading ? "Logging in..." : "Login"}
        </button>
      </form>
    </div>
  );
}