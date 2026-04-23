"use client";

import { useState, useEffect } from "react";
import { Plus, Trash2, Edit, Loader2, X, Tags } from "lucide-react";

interface Category {
  _id: string;
  name: string;
  slug: string;
  image?: string;
}

export default function CategoryAdminPage() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [formData, setFormData] = useState({ name: "", slug: "", image: "" });
  const [submitting, setSubmitting] = useState(false);
  const [editId, setEditId] = useState<string | null>(null);

  // Fetch Categories
  const fetchCategories = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/v1/categories");
      const data = await res.json();
      if (data.success) {
        setCategories(data.data);
      }
    } catch (error) {
      console.error("Failed to fetch categories", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCategories();
  }, []);

  // Open form for Add
  const handleAddNew = () => {
    setEditId(null);
    setFormData({ name: "", slug: "", image: "" });
    setIsFormOpen(!isFormOpen);
  };

  // Open form for Edit
  const handleEdit = (category: Category) => {
    setEditId(category._id);
    setFormData({
      name: category.name || "",
      slug: category.slug || "",
      image: category.image || "",
    });
    setIsFormOpen(true);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // Auto Generate Slug from Name
  const handleNameChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const name = e.target.value;
    const slug = name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)+/g, "");
    setFormData({ ...formData, name, slug });
  };

  // Add or Update Category
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      const url = editId ? `/api/v1/categories/${editId}` : "/api/v1/categories";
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
        setFormData({ name: "", slug: "", image: "" });
        fetchCategories(); // Refresh list
      } else {
        alert(data.message || "Something went wrong!");
      }
    } catch (error) {
      console.error("Error saving category", error);
    } finally {
      setSubmitting(false);
    }
  };

  // Delete Category
  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure you want to delete this category? All products under this category might be affected.")) return;
    try {
      const res = await fetch(`/api/v1/categories/${id}`, { method: "DELETE" });
      const data = await res.json();
      if (data.success) {
        fetchCategories(); // Refresh list
      } else {
        alert(data.message || "Failed to delete");
      }
    } catch (error) {
      console.error("Error deleting category", error);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center bg-white p-6 rounded-lg shadow-sm border border-neutral-100">
        <div>
          <h1 className="text-2xl font-semibold text-neutral-800 flex items-center gap-2">
            <Tags size={24} className="text-amber-600" />
            Manage Categories
          </h1>
          <p className="text-neutral-500 text-sm mt-1">Add, edit, or remove product categories (e.g., Menswear, Womenswear).</p>
        </div>
        <button
          onClick={handleAddNew}
          className="flex items-center gap-2 bg-neutral-900 text-white px-4 py-2 rounded-md hover:bg-amber-600 transition-colors"
        >
          {isFormOpen && !editId ? <X size={18} /> : <Plus size={18} />}
          {isFormOpen && !editId ? "Cancel" : "Add New Category"}
        </button>
      </div>

      {/* Form (Add/Edit) */}
      {isFormOpen && (
        <div className="bg-white p-6 rounded-lg shadow-sm border border-neutral-100 animate-in fade-in slide-in-from-top-4">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-lg font-medium text-neutral-800">
              {editId ? "Edit Category" : "Create New Category"}
            </h2>
            {editId && (
              <button onClick={handleAddNew} className="text-neutral-400 hover:text-neutral-800">
                <X size={20} />
              </button>
            )}
          </div>
          
          <form onSubmit={handleSubmit} className="space-y-4 max-w-2xl">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-neutral-700 mb-1">Category Name</label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={handleNameChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-amber-600 focus:border-amber-600"
                  placeholder="e.g. Menswear"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-neutral-700 mb-1">URL Slug</label>
                <input
                  type="text"
                  required
                  value={formData.slug}
                  onChange={(e) => setFormData({ ...formData, slug: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md bg-gray-50 focus:ring-amber-600 focus:border-amber-600"
                  placeholder="e.g. menswear"
                />
                <p className="text-[11px] text-neutral-400 mt-1">This will be used in the URL: /products/menswear</p>
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-neutral-700 mb-1">Cover Image URL (Optional)</label>
              <input
                type="url"
                value={formData.image}
                onChange={(e) => setFormData({ ...formData, image: e.target.value })}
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
              {editId ? "Update Category" : "Save Category"}
            </button>
          </form>
        </div>
      )}

      {/* Category List Table */}
      <div className="bg-white rounded-lg shadow-sm border border-neutral-100 overflow-hidden">
        {loading ? (
          <div className="p-8 flex justify-center text-neutral-400">
            <Loader2 size={32} className="animate-spin" />
          </div>
        ) : categories.length === 0 ? (
          <div className="p-8 text-center text-neutral-500">No categories found. Create your first category!</div>
        ) : (
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-neutral-50 border-b border-neutral-200">
                <th className="p-4 font-medium text-neutral-600 w-24">Image</th>
                <th className="p-4 font-medium text-neutral-600">Name</th>
                <th className="p-4 font-medium text-neutral-600">Slug</th>
                <th className="p-4 font-medium text-neutral-600 text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {categories.map((category) => (
                <tr key={category._id} className="border-b border-neutral-100 hover:bg-neutral-50">
                  <td className="p-4">
                    {category.image ? (
                      <img src={category.image} alt={category.name} className="w-12 h-12 object-cover rounded-md border border-gray-200" />
                    ) : (
                      <div className="w-12 h-12 bg-neutral-100 rounded-md flex items-center justify-center text-neutral-400 border border-gray-200">
                        <Tags size={16} />
                      </div>
                    )}
                  </td>
                  <td className="p-4 font-medium text-neutral-800">{category.name}</td>
                  <td className="p-4 text-neutral-500 font-mono text-sm">/{category.slug}</td>
                  <td className="p-4 flex justify-end gap-2">
                    <button 
                      onClick={() => handleEdit(category)}
                      className="p-2 text-blue-600 hover:bg-blue-50 rounded transition-colors"
                    >
                      <Edit size={18} />
                    </button>
                    <button 
                      onClick={() => handleDelete(category._id)} 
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