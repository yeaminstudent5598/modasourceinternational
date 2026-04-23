"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, Loader2, Plus, Trash2, Package } from "lucide-react";

interface Category {
  _id: string;
  name: string;
  slug: string;
}

export default function NewProductPage() {
  const router = useRouter();
  const [categories, setCategories] = useState<Category[]>([]);
  const [fetchingCats, setFetchingCats] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  // Form State
  const [formData, setFormData] = useState({
    name: "",
    slug: "",
    category: "",
    description: "",
    images: [""], // Shurute ekta faka image url er ghor thakbe
    isFeatured: false,
  });

  // Fetch Categories for Dropdown
  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const res = await fetch("/api/v1/categories");
        const data = await res.json();
        if (data.success) {
          setCategories(data.data);
          // Jodi category thake, tahole prothom category ta default select kore dibo
          if (data.data.length > 0) {
            setFormData((prev) => ({ ...prev, category: data.data[0].slug }));
          }
        }
      } catch (error) {
        console.error("Failed to fetch categories", error);
      } finally {
        setFetchingCats(false);
      }
    };
    fetchCategories();
  }, []);

  // Auto Generate Slug
  const handleNameChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const name = e.target.value;
    const slug = name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)+/g, "");
    setFormData({ ...formData, name, slug });
  };

  // Handle Dynamic Image Inputs
  const handleImageChange = (index: number, value: string) => {
    const newImages = [...formData.images];
    newImages[index] = value;
    setFormData({ ...formData, images: newImages });
  };

  const addImageField = () => {
    setFormData({ ...formData, images: [...formData.images, ""] });
  };

  const removeImageField = (index: number) => {
    const newImages = formData.images.filter((_, i) => i !== index);
    setFormData({ ...formData, images: newImages });
  };

  // Submit Form
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Faka image url gulo filter kore bad dibo
    const cleanImages = formData.images.filter((url) => url.trim() !== "");
    if (cleanImages.length === 0) {
      alert("Please add at least one valid image URL");
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch("/api/v1/products", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...formData, images: cleanImages }),
      });
      const data = await res.json();

      if (data.success) {
        // Success hole product list page e ferot pathabo
        router.push("/admin/products");
      } else {
        alert(data.message || "Failed to create product");
      }
    } catch (error) {
      console.error("Error creating product", error);
      alert("Something went wrong");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6 pb-12">
      {/* Header */}
      <div className="flex items-center gap-4 bg-white p-6 rounded-lg shadow-sm border border-neutral-100">
        <Link href="/admin/products" className="p-2 bg-neutral-100 hover:bg-neutral-200 rounded-full transition-colors">
          <ArrowLeft size={20} className="text-neutral-600" />
        </Link>
        <div>
          <h1 className="text-2xl font-semibold text-neutral-800 flex items-center gap-2">
            <Package size={24} className="text-amber-600" />
            Add New Product
          </h1>
          <p className="text-neutral-500 text-sm mt-1">Fill in the details below to add a product to your catalog.</p>
        </div>
      </div>

      {/* Form Container */}
      <form onSubmit={handleSubmit} className="bg-white p-8 rounded-lg shadow-sm border border-neutral-100 space-y-8">
        
        {/* Basic Info */}
        <div className="space-y-4">
          <h2 className="text-lg font-medium text-neutral-800 border-b pb-2">Basic Information</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-neutral-700 mb-1">Product Name</label>
              <input
                type="text"
                required
                value={formData.name}
                onChange={handleNameChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-amber-600 focus:border-amber-600"
                placeholder="e.g. Classic Denim Jacket"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-neutral-700 mb-1">Product Slug</label>
              <input
                type="text"
                required
                value={formData.slug}
                onChange={(e) => setFormData({ ...formData, slug: e.target.value })}
                className="w-full px-4 py-2 border border-gray-300 rounded-md bg-gray-50 focus:ring-amber-600 focus:border-amber-600"
                placeholder="classic-denim-jacket"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-neutral-700 mb-1">Category</label>
              {fetchingCats ? (
                <div className="w-full px-4 py-2 border border-gray-300 rounded-md bg-gray-50 text-neutral-500 flex items-center gap-2">
                  <Loader2 size={16} className="animate-spin" /> Loading categories...
                </div>
              ) : (
                <select
                  required
                  value={formData.category}
                  onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-amber-600 focus:border-amber-600 bg-white"
                >
                  <option value="" disabled>Select a category</option>
                  {categories.map((cat) => (
                    <option key={cat._id} value={cat.slug}>{cat.name}</option>
                  ))}
                </select>
              )}
            </div>
            <div className="flex items-center mt-6">
              <label className="flex items-center gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  checked={formData.isFeatured}
                  onChange={(e) => setFormData({ ...formData, isFeatured: e.target.checked })}
                  className="w-5 h-5 rounded border-gray-300 text-amber-600 focus:ring-amber-600"
                />
                <span className="text-sm font-medium text-neutral-700">Feature this product on homepage</span>
              </label>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-neutral-700 mb-1">Description</label>
            <textarea
              required
              rows={5}
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-amber-600 focus:border-amber-600"
              placeholder="Detailed description of the product..."
            />
          </div>
        </div>

        {/* Images */}
        <div className="space-y-4">
          <h2 className="text-lg font-medium text-neutral-800 border-b pb-2">Product Images</h2>
          <p className="text-sm text-neutral-500">Provide direct image URLs. You can add multiple images for a single product.</p>
          
          <div className="space-y-3">
            {formData.images.map((url, index) => (
              <div key={index} className="flex gap-2 items-center">
                <input
                  type="url"
                  required={index === 0} // First image is required
                  value={url}
                  onChange={(e) => handleImageChange(index, e.target.value)}
                  className="flex-1 px-4 py-2 border border-gray-300 rounded-md focus:ring-amber-600 focus:border-amber-600"
                  placeholder="https://images.unsplash.com/photo-..."
                />
                {formData.images.length > 1 && (
                  <button
                    type="button"
                    onClick={() => removeImageField(index)}
                    className="p-2 text-red-500 hover:bg-red-50 rounded-md transition-colors"
                  >
                    <Trash2 size={20} />
                  </button>
                )}
              </div>
            ))}
          </div>
          
          <button
            type="button"
            onClick={addImageField}
            className="flex items-center gap-2 text-sm text-amber-600 font-medium hover:text-amber-700"
          >
            <Plus size={16} /> Add another image
          </button>
        </div>

        {/* Submit */}
        <div className="pt-6 border-t flex justify-end gap-4">
          <Link
            href="/admin/products"
            className="px-6 py-2 border border-gray-300 text-neutral-600 font-medium rounded-md hover:bg-gray-50 transition-colors"
          >
            Cancel
          </Link>
          <button
            type="submit"
            disabled={submitting}
            className="flex items-center gap-2 px-8 py-2 bg-amber-600 text-white font-medium rounded-md hover:bg-amber-700 transition-colors disabled:opacity-50"
          >
            {submitting && <Loader2 size={18} className="animate-spin" />}
            Save Product
          </button>
        </div>
      </form>
    </div>
  );
}