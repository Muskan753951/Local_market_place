import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

import { getCategories } from "../../services/categoryService";
import { getMyStore, updateStore } from "../../services/vendorService";
import LoadingState from "../../components/common/LoadingState";

const UpdateStore = () => {
  const navigate = useNavigate();
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [formData, setFormData] = useState({
    storeName: "",
    description: "",
    address: "",
    storeCategory: "",
    city: "",
    state: "",
    pincode: "",
    phone: "",
    image: null,
  });

  useEffect(() => {
    const loadData = async () => {
      try {
        const [categoryData, storeData] = await Promise.all([getCategories(), getMyStore()]);
        const store = storeData.store;
        setCategories(categoryData.categories || []);
        if (store) {
          setFormData({
            storeName: store.storeName || "",
            description: store.description || "",
            address: store.address || "",
            storeCategory: store.storeCategory?._id || store.storeCategory || "",
            city: store.city || "",
            state: store.state || "",
            pincode: store.pincode || "",
            phone: store.phone || "",
            image: null,
          });
        }
      } catch (err) {
        toast.error(err.response?.data?.message || "Unable to load store");
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, []);

  const handleChange = (e) => {
    const value = e.target.type === "file" ? e.target.files[0] : e.target.value;
    setFormData((prev) => ({ ...prev, [e.target.name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setSaving(true);
      await updateStore(formData);
      toast.success("Store updated successfully");
      navigate("/vendor/my-store");
    } catch (err) {
      toast.error(err.response?.data?.message || "Unable to update store");
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return <LoadingState message="Loading store details..." />;
  }

  return (
    <section className="min-h-screen bg-slate-50 px-4 py-14 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-5xl rounded-3xl bg-white p-8 shadow-sm">
        <div className="mb-8">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-blue-600">Update store</p>
          <h1 className="text-3xl font-bold text-slate-900">Refresh your storefront details</h1>
        </div>

        <form onSubmit={handleSubmit} className="grid gap-5 md:grid-cols-2">
          <div className="md:col-span-2">
            <label className="text-sm font-semibold text-slate-700">Store name</label>
            <input type="text" name="storeName" value={formData.storeName} onChange={handleChange} required className="mt-2 w-full rounded-2xl border border-slate-200 px-4 py-3 outline-none focus:border-blue-500" />
          </div>

          <div className="md:col-span-2">
            <label className="text-sm font-semibold text-slate-700">Description</label>
            <textarea name="description" rows="4" value={formData.description} onChange={handleChange} required className="mt-2 w-full rounded-2xl border border-slate-200 px-4 py-3 outline-none focus:border-blue-500" />
          </div>

          <div className="md:col-span-2">
            <label className="text-sm font-semibold text-slate-700">Address</label>
            <input type="text" name="address" value={formData.address} onChange={handleChange} required className="mt-2 w-full rounded-2xl border border-slate-200 px-4 py-3 outline-none focus:border-blue-500" />
          </div>

          <div>
            <label className="text-sm font-semibold text-slate-700">Category</label>
            <select name="storeCategory" value={formData.storeCategory} onChange={handleChange} required className="mt-2 w-full rounded-2xl border border-slate-200 px-4 py-3 outline-none focus:border-blue-500">
              <option value="">Select category</option>
              {categories.map((category) => (
                <option key={category._id} value={category._id}>{category.categoryName}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="text-sm font-semibold text-slate-700">Phone</label>
            <input type="text" name="phone" value={formData.phone} onChange={handleChange} required className="mt-2 w-full rounded-2xl border border-slate-200 px-4 py-3 outline-none focus:border-blue-500" />
          </div>

          <div>
            <label className="text-sm font-semibold text-slate-700">City</label>
            <input type="text" name="city" value={formData.city} onChange={handleChange} required className="mt-2 w-full rounded-2xl border border-slate-200 px-4 py-3 outline-none focus:border-blue-500" />
          </div>

          <div>
            <label className="text-sm font-semibold text-slate-700">State</label>
            <input type="text" name="state" value={formData.state} onChange={handleChange} required className="mt-2 w-full rounded-2xl border border-slate-200 px-4 py-3 outline-none focus:border-blue-500" />
          </div>

          <div>
            <label className="text-sm font-semibold text-slate-700">Pincode</label>
            <input type="text" name="pincode" value={formData.pincode} onChange={handleChange} required className="mt-2 w-full rounded-2xl border border-slate-200 px-4 py-3 outline-none focus:border-blue-500" />
          </div>

          <div>
            <label className="text-sm font-semibold text-slate-700">Store image</label>
            <input type="file" name="image" accept="image/*" onChange={handleChange} className="mt-2 w-full rounded-2xl border border-slate-200 px-3 py-3 text-sm" />
          </div>

          <div className="md:col-span-2">
            <button type="submit" disabled={saving} className="w-full rounded-2xl bg-blue-600 px-5 py-3 font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-70">
              {saving ? "Updating..." : "Update store"}
            </button>
          </div>
        </form>
      </div>
    </section>
  );
};

export default UpdateStore;
