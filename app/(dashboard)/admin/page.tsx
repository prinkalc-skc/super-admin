"use client";

import { useEffect, useState } from "react";


export default function Admin() {
  const [admins, setAdmins] = useState<any[]>([]);
  const [showModal, setShowModal] = useState(false);
  const [editData, setEditData] = useState<any>(null);
  const [editModal, setEditModal] = useState(false);
  const [deleteId, setDeleteId] = useState<number | null>(null);
  const [showSuccess, setShowSuccess] = useState(false);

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
    <div className="p-6 space-y-6">

      {/* HEADER */}
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold">Admin Management</h1>

        <button
          onClick={() => setShowModal(true)}
          className="bg-blue-600 text-white px-4 py-2 rounded-lg"
        >
          + Add Admin
        </button>
      </div>

      {/* TABLE */}
      <div className="bg-white p-5 rounded-2xl shadow border">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b text-gray-500">
              <th className="text-left py-2">Name</th>
              <th className="text-left py-2">Email</th>
              <th className="text-left py-2">Phone</th>
              <th className="text-left py-2">Role</th>
              <th className="text-left py-2">Action</th>
            </tr>
          </thead>

          <tbody>
            {admins.map((a) => (
              <tr key={a.id} className="border-b hover:bg-gray-50">
                <td className="py-2">{a.name}</td>
                <td>{a.email}</td>
                <td>{a.phone}</td>
                <td className="text-blue-600">{a.role}</td>

                <td className="flex gap-2">
                  <button
                    onClick={() => handleEdit(a)}
                    className="text-blue-600"
                  >
                    Edit
                  </button>

                  <button
                    onClick={() => setDeleteId(a.id)}
                    className="text-red-600"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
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