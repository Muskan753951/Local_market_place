import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import toast from "react-hot-toast";

import { getCategories } from "../../services/categoryService";
import { getProductById, updateProduct } from "../../services/productService";
import LoadingState from "../../components/common/LoadingState";

const UpdateProduct = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [formData, setFormData] = useState({
    productName: "",
    description: "",
    category: "",
    price: "",
    stock: "",
    returnEligible: false,
    image: null,
  });

  useEffect(() => {
    const loadData = async () => {
      try {
        const [categoryData, productData] = await Promise.all([getCategories(), getProductById(id)]);
        setCategories(categoryData.categories || []);
        setFormData({
          productName: productData.product?.productName || "",
          description: productData.product?.description || "",
          category: productData.product?.category?._id || productData.product?.category || "",
          price: productData.product?.price || "",
          stock: productData.product?.stock || "",
          returnEligible: productData.product?.returnEligible || false,
          image: null,
        });
      } catch (err) {
        toast.error(err.response?.data?.message || "Unable to load product");
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, [id]);

  const handleChange = (e) => {
    const value = e.target.type === "file" ? e.target.files[0] : e.target.type === "checkbox" ? e.target.checked : e.target.value;
    setFormData((prev) => ({ ...prev, [e.target.name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setSaving(true);
      await updateProduct(id, formData);
      toast.success("Product updated successfully");
      navigate("/vendor/my-products");
    } catch (err) {
      toast.error(err.response?.data?.message || "Unable to update product");
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return <LoadingState message="Loading product details..." />;
  }

  return (
    <section className="min-h-screen bg-slate-50 px-4 py-14 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-5xl rounded-3xl bg-white p-8 shadow-sm">
        <div className="mb-8">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-blue-600">Update product</p>
          <h1 className="text-3xl font-bold text-slate-900">Edit your product listing</h1>
        </div>

        <form onSubmit={handleSubmit} className="grid gap-5 md:grid-cols-2">
          <div className="md:col-span-2">
            <label className="text-sm font-semibold text-slate-700">Product name</label>
            <input type="text" name="productName" value={formData.productName} onChange={handleChange} required className="mt-2 w-full rounded-2xl border border-slate-200 px-4 py-3 outline-none focus:border-blue-500" />
          </div>

          <div className="md:col-span-2">
            <label className="text-sm font-semibold text-slate-700">Description</label>
            <textarea name="description" rows="4" value={formData.description} onChange={handleChange} required className="mt-2 w-full rounded-2xl border border-slate-200 px-4 py-3 outline-none focus:border-blue-500" />
          </div>

          <div>
            <label className="text-sm font-semibold text-slate-700">Category</label>
            <select name="category" value={formData.category} onChange={handleChange} required className="mt-2 w-full rounded-2xl border border-slate-200 px-4 py-3 outline-none focus:border-blue-500">
              <option value="">Select category</option>
              {categories.map((category) => (
                <option key={category._id} value={category._id}>{category.categoryName}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="text-sm font-semibold text-slate-700">Price</label>
            <input type="number" name="price" value={formData.price} onChange={handleChange} required className="mt-2 w-full rounded-2xl border border-slate-200 px-4 py-3 outline-none focus:border-blue-500" />
          </div>

          <div>
            <label className="text-sm font-semibold text-slate-700">Stock</label>
            <input type="number" name="stock" value={formData.stock} onChange={handleChange} required className="mt-2 w-full rounded-2xl border border-slate-200 px-4 py-3 outline-none focus:border-blue-500" />
          </div>

          <div className="flex items-center gap-3 rounded-2xl border border-slate-200 px-4 py-3">
            <input type="checkbox" name="returnEligible" checked={formData.returnEligible} onChange={handleChange} className="h-4 w-4" />
            <label className="text-sm font-semibold text-slate-700">Return eligible</label>
          </div>

          <div>
            <label className="text-sm font-semibold text-slate-700">Product image</label>
            <input type="file" name="image" accept="image/*" onChange={handleChange} className="mt-2 block w-full rounded-2xl border border-slate-200 px-3 py-3 text-sm" />
          </div>

          <div className="md:col-span-2">
            <button type="submit" disabled={saving} className="w-full rounded-2xl bg-blue-600 px-5 py-3 font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-70">
              {saving ? "Updating..." : "Update product"}
            </button>
          </div>
        </form>
      </div>
    </section>
  );
};

export default UpdateProduct;
