"use client";

import { useEffect, useState } from "react";
import {
  Building2,
  Mail,
  Phone,
  Pencil,
  Trash2,
  Search,
} from "lucide-react";
import { useApi } from "../../lib/api";
import { Eye, EyeOff } from "lucide-react";
import Swal from "sweetalert2";

export default function HostelPage() {
  const [hostels, setHostels] = useState<any[]>([]);
  const [showModal, setShowModal] = useState(false);
  const [editData, setEditData] = useState<any>(null);
  const [search, setSearch] = useState("");
  const [showPassword, setShowPassword] = useState(false);


  const [form, setForm] = useState({
    name: "",
    hostelName: "",
    email: "",
    password: "",
    phone: "",
    gstin: "",
    address: "",
  });
  const { apiFetch } = useApi();
  const filteredHostels = hostels.filter((h) =>
    h.hostelName.toLowerCase().includes(search.toLowerCase())
  );

  useEffect(() => {
    fetchHostels();
  }, []);

  const fetchHostels = async () => {
    const data = await apiFetch("/api/hostels");

    if (data?.status) {
      setHostels(data.data);
    }
  };

  // HANDLE INPUT
  const handleChange = (e: any) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // ADD / UPDATE
  const handleSubmit = async () => {
    const method = editData ? "PUT" : "POST";

    const data = await apiFetch("/api/hostels", {
      method,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(editData ? { ...form, id: editData.id } : form),
    });

    if (data?.status) {
      setShowModal(false);
      setEditData(null);
      setForm({
        name: "",
        hostelName: "",
        email: "",
        password: "",
        phone: "",
        gstin: "",
        address: "",
      });
      fetchHostels();
    }
  };

  // DELETE
  const handleDelete = async (id: number) => {
    await apiFetch(`/api/hostels?id=${id}`, {
      method: "DELETE",
    });

    fetchHostels();
  };

  // EDIT
  const handleEdit = (hostel: any) => {
    setEditData(hostel);
    setForm(hostel);
    setShowModal(true);
  };

  return (

    <div className="space-y-6">

      {/* HEADER */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">
            Hostel Management
          </h1>
          <p className="text-sm text-gray-500">
            Manage all hostels in one place
          </p>
        </div>

        <button
          onClick={() => setShowModal(true)}
          className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-xl shadow hover:bg-blue-700"
        >
          + Add Hostel
        </button>
      </div>

      {/* STATS */}
      <div className="grid grid-cols-3 gap-4">

        <div className="bg-white p-4 rounded-xl shadow border">
          <p className="text-sm text-gray-500">Total Hostels</p>
          <h2 className="text-xl font-bold">{hostels.length}</h2>
        </div>

        <div className="bg-white p-4 rounded-xl shadow border">
          <p className="text-sm text-gray-500">Active</p>
          <h2 className="text-xl font-bold text-green-600">
            {hostels.length}
          </h2>
        </div>

        <div className="bg-white p-4 rounded-xl shadow border">
          <p className="text-sm text-gray-500">New This Month</p>
          <h2 className="text-xl font-bold text-blue-600">
            {hostels.length}
          </h2>
        </div>
        <div className="bg-white p-4 rounded-xl shadow border flex items-center gap-3">
          <Search size={18} className="text-gray-400" />

          <input
            type="text"
            placeholder="Search hostel..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full outline-none text-sm"
          />
        </div>

      </div>
      {/* TABLE */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">

        {filteredHostels.map((h) => (
          <div
            key={h.id}
            className="bg-white p-5 rounded-2xl shadow border hover:shadow-lg transition"
          >

            {/* HEADER */}
            <div className="flex justify-between items-center mb-3">

              <div className="flex items-center gap-2">
                <div className="bg-blue-100 p-2 rounded-lg">
                  <Building2 className="text-blue-600" size={18} />
                </div>

                <h2 className="font-semibold text-gray-800">
                  {h.hostelName}
                </h2>
              </div>

              <span className="text-xs bg-green-100 text-green-600 px-2 py-1 rounded">
                Active
              </span>
            </div>

            {/* DETAILS */}
            <div className="space-y-2 text-sm text-gray-600">

              <div className="flex items-center gap-2">
                <Mail size={14} />
                {h.email}
              </div>

              <div className="flex items-center gap-2">
                <Phone size={14} />
                {h.phone}
              </div>

            </div>

            {/* ACTIONS */}
            <div className="flex justify-end gap-2 mt-4">

              <button
                onClick={() => handleEdit(h)}
                className="flex items-center gap-1 px-3 py-1 text-sm bg-blue-50 text-blue-600 rounded hover:bg-blue-100"
              >
                <Pencil size={14} /> Edit
              </button>

              <button
                onClick={() => handleDelete(h.id)}
                className="flex items-center gap-1 px-3 py-1 text-sm bg-red-50 text-red-600 rounded hover:bg-red-100"
              >
                <Trash2 size={14} /> Delete
              </button>

            </div>

          </div>
        ))}

      </div>
      {hostels.length === 0 && (
        <div className="text-center text-gray-500 py-10">
          No hostels found 😔
        </div>
      )}

      {/* MODAL */}
      {showModal && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center">

          <div className="bg-white p-6 rounded-2xl w-96 space-y-4 shadow-xl">

            <h2 className="text-lg font-bold">
              {editData ? "Edit Hostel" : "Add Hostel"}
            </h2>
            <input
              name="name"
              placeholder="Admin Name"
              value={form.name || ""}
              onChange={handleChange}
              className="input"
            />
            <input
              name="hostelName"
              placeholder="Hostel Name"
              value={form.hostelName}
              onChange={handleChange}
              className="w-full border border-gray-300 rounded-lg p-2 focus:ring-2 focus:ring-blue-500 outline-none"
            />

            <input
              name="email"
              placeholder="Email"
              value={form.email}
              onChange={handleChange}
              className="w-full border border-gray-300 rounded-lg p-2 focus:ring-2 focus:ring-blue-500 outline-none"
            />

            <div className="relative w-full">
              <input
                name="password"
                placeholder="Enter new password"
                type={showPassword ? "text" : "password"}

                onChange={handleChange}
                className="w-full border border-gray-300 rounded-lg p-2 pr-10 focus:ring-2 focus:ring-blue-500 outline-none"
              />

              {/*  ICON */}
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-2 top-2 text-gray-500"
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>

            <input
              name="phone"
              placeholder="Phone"
              value={form.phone}
              onChange={handleChange}
              className="w-full border border-gray-300 rounded-lg p-2 focus:ring-2 focus:ring-blue-500 outline-none"
            />

            <input
              name="gstin"
              placeholder="GST"
              value={form.gstin}
              onChange={handleChange}
              className="w-full border border-gray-300 rounded-lg p-2 focus:ring-2 focus:ring-blue-500 outline-none"
            />

            <textarea
              name="address"
              placeholder="Address"
              value={form.address}
              onChange={handleChange}
              className="w-full border border-gray-300 rounded-lg p-2 focus:ring-2 focus:ring-blue-500 outline-none"
            />

            <div className="flex justify-end gap-2 mt-3">
              <button
                onClick={() => setShowModal(false)}
                className="px-4 py-2 border rounded"
              >
                Cancel
              </button>

              <button
                onClick={handleSubmit}
                className="px-4 py-2 bg-blue-600 text-white rounded"
              >
                Save
              </button>
            </div>

          </div>
        </div>
      )}
    </div>
  );
}