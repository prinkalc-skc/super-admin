"use client";

import { useState } from "react";
import {
    User,
    Mail,
    Phone,
    Lock,
    Save,
    ShieldCheck,
} from "lucide-react";

import {
    updateProfile,
    changePassword,
} from "@/app/services/settings.api";

export default function SettingsPage() {
    const [form, setForm] = useState({
        name: "",
        email: "",
        phone: "",
        currentPassword: "",
        newPassword: "",
    });

    const [loading, setLoading] = useState(false);
    const [errors, setErrors] = useState({
        email: "",
        phone: "",
    });
    const handleChange = (e: any) => {
        const { name, value } = e.target;

        let newErrors = { ...errors };

        // EMAIL VALIDATION
        if (name === "email") {
            if (!/\S+@\S+\.\S+/.test(value)) {
                newErrors.email = "Invalid email format";
            } else {
                newErrors.email = "";
            }
        }

        // 📱 PHONE VALIDATION
        if (name === "phone") {
            if (value && !/^[0-9]{10}$/.test(value)) {
                newErrors.phone = "Phone must be 10 digits";
            } else {
                newErrors.phone = "";
            }
        }

        setErrors(newErrors);
        setForm({ ...form, [name]: value });
    };
    // PROFILE UPDATE
    const handleProfileUpdate = async () => {
        setLoading(true);

        if (!form.name || !form.email) {
            alert("Name & Email required");
            setLoading(false);
            return;
        }
        if (errors.email || errors.phone) {
            alert("Fix validation errors first");
            return;
        }

        const res = await updateProfile({
            name: form.name,
            email: form.email,
            phone: form.phone,
        });

        setLoading(false);

        if (res.status) {
            alert("Profile updated successfully");
        } else {
            alert(res.message);
        }
    };

    // PASSWORD UPDATE
    const handlePasswordUpdate = async () => {
        setLoading(true);

        const res = await changePassword({
            currentPassword: form.currentPassword,
            newPassword: form.newPassword,
        });

        setLoading(false);

        if (res.status) {
            alert("Password updated successfully");
            setForm({ ...form, currentPassword: "", newPassword: "" });
        } else {
            alert(res.message);
        }
    };

    return (
        <div className="p-6 space-y-6 bg-gray-100 min-h-screen">

            {/* HEADER */}
            <div>
                <h1 className="text-3xl font-bold text-gray-800">
                    ⚙️ Settings
                </h1>
                <p className="text-gray-500">
                    Manage your account and preferences
                </p>
            </div>

            {/* PROFILE CARD */}
            <div className="bg-white rounded-2xl shadow p-6 border">

                <div className="flex items-center gap-2 mb-4">
                    <User className="text-blue-600" />
                    <h2 className="text-lg font-semibold">
                        Profile Information
                    </h2>
                </div>

                <div className="grid grid-cols-2 gap-4">

                    <div className="input-box">
                        <User size={16} />
                        <input
                            name="name"
                            value={form.name}
                            onChange={handleChange}
                            placeholder="Full Name"
                        />
                    </div>

                    <div className="input-box col-span-2">
                        <Mail size={16} />

                        <input
                            name="email"
                            value={form.email}
                            onChange={handleChange}
                            placeholder="Email"
                            className={errors.email ? "border-red-500" : ""}
                        />
                    </div>

                    {errors.email && (
                        <p className="text-red-500 text-xs mt-1">
                            {errors.email}
                        </p>
                    )}

                    <div className="input-box col-span-2">
                        <Phone size={16} />

                        <input
                            name="phone"
                            value={form.phone}
                            onChange={handleChange}
                            placeholder="Phone Number"
                            className={errors.phone ? "border-red-500" : ""}
                        />
                    </div>

                    {errors.phone && (
                        <p className="text-red-500 text-xs mt-1">
                            {errors.phone}
                        </p>
                    )}

                </div>

                <button
                    onClick={handleProfileUpdate}
                    className="btn-primary mt-5 flex items-center gap-2"
                >
                    <Save size={16} />
                    {loading ? "Saving..." : "Save Changes"}
                </button>
            </div>

            {/* PASSWORD CARD */}
            <div className="bg-white rounded-2xl shadow p-6 border">

                <div className="flex items-center gap-2 mb-4">
                    <Lock className="text-green-600" />
                    <h2 className="text-lg font-semibold">
                        Security Settings
                    </h2>
                </div>

                <div className="grid grid-cols-2 gap-4">

                    <div className="input-box">
                        <Lock size={16} />
                        <input
                            type="password"
                            name="currentPassword"
                            value={form.currentPassword}
                            onChange={handleChange}
                            placeholder="Current Password"
                        />
                    </div>

                    <div className="input-box">
                        <Lock size={16} />
                        <input
                            type="password"
                            name="newPassword"
                            value={form.newPassword}
                            onChange={handleChange}
                            placeholder="New Password"
                        />
                    </div>

                </div>

                <button
                    onClick={handlePasswordUpdate}
                    className="btn-success mt-5 flex items-center gap-2"
                >
                    <ShieldCheck size={16} />
                    {loading ? "Updating..." : "Update Password"}
                </button>
            </div>

            {/* SYSTEM CARD */}
            <div className="bg-white rounded-2xl shadow p-6 border">

                <h2 className="text-lg font-semibold mb-4">
                    System Preferences
                </h2>

                <div className="flex justify-between items-center">
                    <span className="text-gray-700">
                        Enable Notifications
                    </span>
                    <input type="checkbox" className="toggle" />
                </div>

            </div>
        </div>
    );
}