"use client";

import { useEffect, useState } from "react";
import {
  User,
  Mail,
  Phone,
  Shield,
  Pencil,
  Trash2,
  Search,
} from "lucide-react";


export default function Admin() {
  const [admins, setAdmins] = useState<any[]>([]);
  const [showModal, setShowModal] = useState(false);
  const [editData, setEditData] = useState<any>(null);
  const [editModal, setEditModal] = useState(false);
  const [deleteId, setDeleteId] = useState<number | null>(null);
  const [showSuccess, setShowSuccess] = useState(false);
  const [search, setSearch] = useState("");

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    phone: "",
    role: "super_admin",
  });

  useEffect(() => {
    fetchAdmins();
  }, []);

  const fetchAdmins = async () => {
    const res = await fetch("/api/admin");
    const data = await res.json();
    if (data.status) setAdmins(data.data);
  };
  const handleEdit = (admin: any) => {
    setEditData(admin);
    setEditModal(true);
  };
  const handleUpdate = async () => {
    const res = await fetch(`/api/admin/${editData.id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(editData),
    });

    const data = await res.json();

    if (data.status) {
      setEditModal(false);
      fetchAdmins();
    }
  };

  const handleChange = (e: any) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async () => {
    const res = await fetch("/api/admin", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(form),
    });

    const data = await res.json();

    if (data.status) {
      setShowModal(false);
      setForm({ name: "", email: "", password: "", phone: "", role: "super_admin" });
      fetchAdmins();
    }
  };
  const filteredAdmins = admins.filter((a) =>
    a.name.toLowerCase().includes(search.toLowerCase())
  );

  const confirmDelete = async () => {
    if (!deleteId) return;

    await fetch(`/api/admin/${deleteId}`, {
      method: "DELETE",
    });

    setDeleteId(null);
    setShowSuccess(true);
    fetchAdmins();

    // auto hide success popup
    setTimeout(() => setShowSuccess(false), 2000);
  };

  return (
    <div className="space-y-6">

      {/* HEADER */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">
            Admin Management
          </h1>
          <p className="text-sm text-gray-500">
            Manage all admins in one place
          </p>
        </div>

        <button
          onClick={() => setShowModal(true)}
          className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-xl shadow hover:bg-blue-700"
        >
          + Add Admin
        </button>
      </div>

      {/* STATS */}
      <div className="grid grid-cols-3 gap-4">
        <div className="bg-white p-4 rounded-xl shadow border">
          <p className="text-sm text-gray-500">Total Admins</p>
          <h2 className="text-xl font-bold">{admins.length}</h2>
        </div>

        <div className="bg-white p-4 rounded-xl shadow border">
          <p className="text-sm text-gray-500">Super Admin</p>
          <h2 className="text-xl font-bold text-blue-600">
            {admins.filter(a => a.role === "super_admin").length}
          </h2>
        </div>

        <div className="bg-white p-4 rounded-xl shadow border">
          <p className="text-sm text-gray-500">Total Staff</p>
          <h2 className="text-xl font-bold text-green-600">
            {admins.length}
          </h2>
        </div>
        <div className="bg-white p-4 rounded-xl shadow border flex items-center gap-3">
  <Search size={18} className="text-gray-400" />

        <input
          type="text"
          placeholder="Search admin..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full outline-none text-sm"
        />
      </div>
      </div>
       

      {/* TABLE */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">

        {filteredAdmins.map((a) => (
          <div
            key={a.id}
            className="bg-white p-5 rounded-2xl shadow border hover:shadow-lg transition"
          >

            {/* HEADER */}
            <div className="flex justify-between items-center mb-3">

              <div className="flex items-center gap-2">
                <div className="bg-blue-100 p-2 rounded-lg">
                  <User className="text-blue-600" size={18} />
                </div>

                <h2 className="font-semibold text-gray-800">
                  {a.name}
                </h2>
              </div>

              <span className="text-xs bg-blue-100 text-blue-600 px-2 py-1 rounded">
                {a.role}
              </span>
            </div>

            {/* DETAILS */}
            <div className="space-y-2 text-sm text-gray-600">

              <div className="flex items-center gap-2">
                <Mail size={14} />
                {a.email}
              </div>

              <div className="flex items-center gap-2">
                <Phone size={14} />
                {a.phone}
              </div>

            </div>

            {/* ACTIONS */}
            <div className="flex justify-end gap-2 mt-4">

              <button
                onClick={() => handleEdit(a)}
                className="flex items-center gap-1 px-3 py-1 text-sm bg-blue-50 text-blue-600 rounded hover:bg-blue-100"
              >
                <Pencil size={14} /> Edit
              </button>

              <button
                onClick={() => setDeleteId(a.id)}
                className="flex items-center gap-1 px-3 py-1 text-sm bg-red-50 text-red-600 rounded hover:bg-red-100"
              >
                <Trash2 size={14} /> Delete
              </button>

            </div>

          </div>
        ))}

      </div>

      {filteredAdmins.length === 0 && (
        <div className="text-center text-gray-400 py-10">
          No admins found 😔
        </div>
      )}

      {deleteId && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">

          <div className="bg-white p-6 rounded-xl w-80 shadow-lg">

            <h2 className="text-lg font-semibold mb-2">
              Delete Admin
            </h2>

            <p className="text-sm text-gray-600 mb-4">
              Are you sure you want to delete this admin?
            </p>

            <div className="flex justify-end gap-2">

              <button
                onClick={() => setDeleteId(null)}
                className="px-3 py-1 border rounded"
              >
                Cancel
              </button>

              <button
                onClick={confirmDelete}
                className="px-3 py-1 bg-red-600 text-white rounded"
              >
                Delete
              </button>

            </div>
          </div>
        </div>
      )}

      {showSuccess && (
        <div className="fixed top-5 right-5 bg-green-600 text-white px-4 py-2 rounded shadow-lg">
          Admin deleted successfully ✅
        </div>
      )}

      {editModal && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center">

          <div className="bg-white p-6 rounded-xl w-96 space-y-3">

            <h2 className="text-lg font-bold">Edit Admin</h2>

            <input
              className="input"
              placeholder="Name"
              value={editData.name}
              onChange={(e) =>
                setEditData({ ...editData, name: e.target.value })
              }
            />

            <input
              className="input"
              placeholder="Email"
              value={editData.email}
              onChange={(e) =>
                setEditData({ ...editData, email: e.target.value })
              }
            />

            <input
              className="input"
              placeholder="Phone"
              value={editData.phone || ""}
              onChange={(e) =>
                setEditData({ ...editData, phone: e.target.value })
              }
            />

            <input
              className="input"
              placeholder="New Password (optional)"
              type="password"
              onChange={(e) =>
                setEditData({ ...editData, password: e.target.value })
              }
            />

            <div className="flex justify-end gap-2">
              <button
                onClick={() => setEditModal(false)}
                className="border px-3 py-1 rounded"
              >
                Cancel
              </button>

              <button
                onClick={handleUpdate}
                className="bg-blue-600 text-white px-3 py-1 rounded"
              >
                Update
              </button>
            </div>
          </div>
        </div>
      )}
      {/* MODAL */}
      {showModal && (
        <div className="fixed inset-0 bg-black/40 flex justify-center items-center">
          <div className="bg-white p-6 rounded-xl w-96 space-y-3">

            <h2 className="text-lg font-bold">Add Admin</h2>

            <input
              name="name"
              placeholder="Name"
              value={form.name}
              onChange={handleChange}
              className="input"
            />

            <input
              name="email"
              placeholder="Email"
              value={form.email}
              onChange={handleChange}
              className="input"
            />

            <input
              name="password"
              placeholder="Password"
              type="password"
              value={form.password}
              onChange={handleChange}
              className="input"
            />

            <input
              name="phone"
              placeholder="Phone"
              value={form.phone}
              onChange={handleChange}
              className="input"
            />

            <div className="flex justify-end gap-2">
              <button
                onClick={() => setShowModal(false)}
                className="border px-3 py-1 rounded"
              >
                Cancel
              </button>

              <button
                onClick={handleSubmit}
                className="bg-blue-600 text-white px-3 py-1 rounded"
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