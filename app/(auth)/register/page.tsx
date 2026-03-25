"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { registerApi } from "@/app/services/auth.api";

export default function RegisterPage() {
  const router = useRouter();

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    phone: "",
    address: "",
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e: any) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // 🔥 VALIDATION
  const validate = () => {
    if (!form.name || !form.email || !form.password) {
      return "All required fields must be filled";
    }

    if (!/\S+@\S+\.\S+/.test(form.email)) {
      return "Invalid email format";
    }

    if (form.password.length < 6) {
      return "Password must be at least 6 characters";
    }

    if (form.phone && !/^[0-9]{10}$/.test(form.phone)) {
      return "Phone must be 10 digits";
    }

    return null;
  };

  // 🔥 SUBMIT
  const handleSubmit = async (e: any) => {
    e.preventDefault();

    const error = validate();
    if (error) {
      alert(error); // simple toast alternative
      return;
    }

    setLoading(true);

    try {
      const res = await registerApi(form);

      if (res.status) {
        alert("✅ Registration successful!");

        //  REDIRECT TO LOGIN
        router.push("/login");
      } else {
        alert(res.message);
      }
    } catch (err) {
      alert("Something went wrong");
    }

    setLoading(false);
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100">

      <form
        onSubmit={handleSubmit}
        className="bg-white p-8 rounded-2xl shadow-lg w-full max-w-md"
      >
        <h2 className="text-2xl font-bold text-center mb-6">
          Register Hostel
        </h2>

        <div className="space-y-4">

          <input
            name="name"
            placeholder="Full Name"
            onChange={handleChange}
            className="input"
          />

          <input
            name="email"
            placeholder="Email"
            onChange={handleChange}
            className="input"
          />

          <input
            name="password"
            type="password"
            placeholder="Password"
            onChange={handleChange}
            className="input"
          />

          <input
            name="phone"
            placeholder="Phone"
            onChange={handleChange}
            className="input"
          />

          {/* <input
            name="hostelName"
            placeholder="Hostel Name"
            onChange={handleChange}
            className="input"
          /> */}

          {/* <input
            name="gstin"
            placeholder="GST (optional)"
            onChange={handleChange}
            className="input"
          /> */}

          <input
            name="address"
            placeholder="Address"
            onChange={handleChange}
            className="input"
          />

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white p-3 rounded-lg"
          >
            {loading ? "Registering..." : "Register"}
          </button>
        </div>

        <p className="text-center text-sm mt-4">
          Already have account?{" "}
          <span
            onClick={() => router.push("/login")}
            className="text-blue-600 cursor-pointer"
          >
            Login
          </span>
        </p>
      </form>
    </div>
  );
}