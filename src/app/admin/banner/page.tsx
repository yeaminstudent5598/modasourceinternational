"use client";

import { useState, useEffect } from "react";
import { Plus, Trash2, Edit, Loader2, X } from "lucide-react";

interface Banner {
  _id: string;
  title: string;
  subtitle: string;
  imageUrl: string;
  isActive: boolean;
}

export default function BannerAdminPage() {
  const [banners, setBanners] = useState<Banner[]>([]);
  const [loading, setLoading] = useState(true);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [formData, setFormData] = useState({ title: "", subtitle: "", imageUrl: "" });
  const [submitting, setSubmitting] = useState(false);
  const [editId, setEditId] = useState<string | null>(null);

  // Fetch Banners
  const fetchBanners = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/v1/banners");
      const data = await res.json();
      if (data.success) {
        setBanners(data.data);
      }
    } catch (error) {
      console.error("Failed to fetch banners", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBanners();
  }, []);

  // Open form for Add
  const handleAddNew = () => {
    setEditId(null);
    setFormData({ title: "", subtitle: "", imageUrl: "" });
    setIsFormOpen(!isFormOpen);
  };

  // Open form for Edit
  const handleEdit = (banner: Banner) => {
    setEditId(banner._id);
    setFormData({
      title: banner.title || "",
      subtitle: banner.subtitle || "",
      imageUrl: banner.imageUrl || "",
    });
    setIsFormOpen(true);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // Add or Update Banner
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      const url = editId ? `/api/v1/banners/${editId}` : "/api/v1/banners";
      const method = editId ? "PUT" : "POST";

      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      const data = await res.json();

      if (data.success) {
        setIsFormOpen(false);
        setEditId(null);
        setFormData({ title: "", subtitle: "", imageUrl: "" });
        fetchBanners(); // Refresh list
      } else {
        alert(data.message || "Something went wrong!");
      }
    } catch (error) {
      console.error("Error saving banner", error);
    } finally {
      setSubmitting(false);
    }
  };

  // Delete Banner
  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure you want to delete this banner?")) return;
    try {
      const res = await fetch(`/api/v1/banners/${id}`, { method: "DELETE" });
      const data = await res.json();
      if (data.success) {
        fetchBanners(); // Refresh list
      } else {
        alert(data.message || "Failed to delete");
      }
    } catch (error) {
      console.error("Error deleting banner", error);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center bg-white p-6 rounded-lg shadow-sm border border-neutral-100">
        <div>
          <h1 className="text-2xl font-semibold text-neutral-800">Manage Banners</h1>
          <p className="text-neutral-500 text-sm mt-1">Add, edit, or remove homepage hero banners.</p>
        </div>
        <button
          onClick={handleAddNew}
          className="flex items-center gap-2 bg-neutral-900 text-white px-4 py-2 rounded-md hover:bg-amber-600 transition-colors"
        >
          {isFormOpen && !editId ? <X size={18} /> : <Plus size={18} />}
          {isFormOpen && !editId ? "Cancel" : "Add New Banner"}
        </button>
      </div>

      {/* Form (Add/Edit) */}
      {isFormOpen && (
        <div className="bg-white p-6 rounded-lg shadow-sm border border-neutral-100 animate-in fade-in slide-in-from-top-4">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-lg font-medium text-neutral-800">
              {editId ? "Edit Banner" : "Create New Banner"}
            </h2>
            {editId && (
              <button onClick={handleAddNew} className="text-neutral-400 hover:text-neutral-800">
                <X size={20} />
              </button>
            )}
          </div>
          
          <form onSubmit={handleSubmit} className="space-y-4 max-w-2xl">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-neutral-700 mb-1">Title</label>
                <input
                  type="text"
                  required
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-amber-600 focus:border-amber-600"
                  placeholder="Global Reach, Local Expertise."
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-neutral-700 mb-1">Subtitle</label>
                <input
                  type="text"
                  value={formData.subtitle}
                  onChange={(e) => setFormData({ ...formData, subtitle: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-amber-600 focus:border-amber-600"
                  placeholder="Solution provider in apparel design..."
                />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-neutral-700 mb-1">Image URL</label>
              <input
                type="url"
                required
                value={formData.imageUrl}
                onChange={(e) => setFormData({ ...formData, imageUrl: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-amber-600 focus:border-amber-600"
                placeholder="https://images.unsplash.com/photo-..."
              />
            </div>
            
            <button
              type="submit"
              disabled={submitting}
              className="flex items-center gap-2 bg-amber-600 text-white px-6 py-2 rounded-md hover:bg-amber-700 transition-colors disabled:opacity-50"
            >
              {submitting && <Loader2 size={16} className="animate-spin" />}
              {editId ? "Update Banner" : "Save Banner"}
            </button>
          </form>
        </div>
      )}

      {/* Banner List Table */}
      <div className="bg-white rounded-lg shadow-sm border border-neutral-100 overflow-hidden">
        {loading ? (
          <div className="p-8 flex justify-center text-neutral-400">
            <Loader2 size={32} className="animate-spin" />
          </div>
        ) : banners.length === 0 ? (
          <div className="p-8 text-center text-neutral-500">No banners found. Add your first banner!</div>
        ) : (
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-neutral-50 border-b border-neutral-200">
                <th className="p-4 font-medium text-neutral-600">Image</th>
                <th className="p-4 font-medium text-neutral-600">Title</th>
                <th className="p-4 font-medium text-neutral-600">Status</th>
                <th className="p-4 font-medium text-neutral-600 text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {banners.map((banner) => (
                <tr key={banner._id} className="border-b border-neutral-100 hover:bg-neutral-50">
                  <td className="p-4">
                    <img src={banner.imageUrl} alt={banner.title} className="w-24 h-12 object-cover rounded" />
                  </td>
                  <td className="p-4 font-medium text-neutral-800">{banner.title || "No Title"}</td>
                  <td className="p-4">
                    <span className="px-2 py-1 text-xs rounded-full bg-green-100 text-green-700 font-medium">
                      Active
                    </span>
                  </td>
                  <td className="p-4 flex justify-end gap-2">
                    <button 
                      onClick={() => handleEdit(banner)}
                      className="p-2 text-blue-600 hover:bg-blue-50 rounded transition-colors"
                    >
                      <Edit size={18} />
                    </button>
                    <button 
                      onClick={() => handleDelete(banner._id)} 
                      className="p-2 text-red-600 hover:bg-red-50 rounded transition-colors"
                    >
                      <Trash2 size={18} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}