import { useEffect, useMemo, useState } from "react";
import toast from "react-hot-toast";
import { FiSearch, FiTag } from "react-icons/fi";

import { createCategory, deleteCategory, getCategories, updateCategory } from "../../services/categoryService";
import LoadingState from "../../components/common/LoadingState";

const CategoryCRUD = () => {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [formData, setFormData] = useState({ categoryName: "", description: "" });
  const [editingId, setEditingId] = useState("");
  const [search, setSearch] = useState("");

  const loadCategories = async () => {
    try {
      setLoading(true);
      const data = await getCategories();
      setCategories(data.categories || []);
    } catch (err) {
      toast.error(err.response?.data?.message || "Unable to load categories");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadCategories();
  }, []);

  const filteredCategories = useMemo(() => {
    const query = search.trim().toLowerCase();
    return categories.filter((category) => !query || [category.categoryName, category.description].filter(Boolean).join(" ").toLowerCase().includes(query));
  }, [categories, search]);

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      if (editingId) {
        await updateCategory(editingId, formData);
        toast.success("Category updated");
      } else {
        await createCategory(formData);
        toast.success("Category created");
      }
      setFormData({ categoryName: "", description: "" });
      setEditingId("");
      loadCategories();
    } catch (err) {
      toast.error(err.response?.data?.message || "Unable to save category");
    }
  };

  const handleEdit = (category) => {
    setEditingId(category._id);
    setFormData({ categoryName: category.categoryName, description: category.description || "" });
  };

  const handleDelete = async (categoryId) => {
    try {
      await deleteCategory(categoryId);
      toast.success("Category deleted");
      loadCategories();
    } catch (err) {
      toast.error(err.response?.data?.message || "Unable to delete category");
    }
  };

  if (loading) {
    return <LoadingState message="Loading categories..." />;
  }

  return (
    <section className="space-y-6">
      <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-blue-600">Categories</p>
            <h1 className="text-3xl font-bold text-slate-900">Manage product categories</h1>
          </div>
          <div className="rounded-2xl bg-slate-50 px-4 py-3 text-sm text-slate-600">
            <span className="font-semibold text-slate-800">{categories.length}</span> category{categories.length === 1 ? "" : "ies"}
          </div>
        </div>
      </div>

      <div className="grid gap-8 xl:grid-cols-[0.8fr_1.2fr]">
        <form onSubmit={handleSubmit} className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="text-xl font-semibold text-slate-900">{editingId ? "Update category" : "Create category"}</h2>
          <div className="mt-5 space-y-4">
            <div>
              <label className="text-sm font-semibold text-slate-700">Category name</label>
              <input type="text" name="categoryName" value={formData.categoryName} onChange={handleChange} required className="mt-2 w-full rounded-2xl border border-slate-200 px-4 py-3 outline-none focus:border-blue-500" />
            </div>
            <div>
              <label className="text-sm font-semibold text-slate-700">Description</label>
              <textarea name="description" rows="4" value={formData.description} onChange={handleChange} className="mt-2 w-full rounded-2xl border border-slate-200 px-4 py-3 outline-none focus:border-blue-500" />
            </div>
          </div>
          <button type="submit" className="mt-6 w-full rounded-2xl bg-blue-600 px-5 py-3 font-semibold text-white">{editingId ? "Update category" : "Create category"}</button>
        </form>

        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-slate-50 px-3 py-3 text-sm text-slate-500">
              <FiSearch />
              <input type="text" value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search categories" className="w-full bg-transparent outline-none" />
            </div>
            <div className="rounded-2xl bg-slate-50 px-3 py-2 text-sm font-semibold text-slate-600">{filteredCategories.length} result{filteredCategories.length === 1 ? "" : "s"}</div>
          </div>

          <div className="mt-6 space-y-4">
            {filteredCategories.map((category) => (
              <div key={category._id} className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-start gap-3">
                    <div className="rounded-2xl bg-white p-2 text-blue-600">
                      <FiTag size={18} />
                    </div>
                    <div>
                      <h2 className="text-lg font-semibold text-slate-900">{category.categoryName}</h2>
                      <p className="text-sm text-slate-500">{category.description || "No description provided"}</p>
                    </div>
                  </div>
                  <div className="flex gap-3">
                    <button type="button" onClick={() => handleEdit(category)} className="rounded-full border border-blue-600 px-4 py-2 text-sm font-semibold text-blue-600">Edit</button>
                    <button type="button" onClick={() => handleDelete(category._id)} className="rounded-full bg-red-500 px-4 py-2 text-sm font-semibold text-white">Delete</button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default CategoryCRUD;
