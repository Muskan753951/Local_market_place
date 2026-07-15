import { useEffect, useMemo, useState } from "react";
import toast from "react-hot-toast";
import { FiSearch } from "react-icons/fi";

import { deleteAdminProduct, getAdminProducts } from "../../services/adminService";
import LoadingState from "../../components/common/LoadingState";

const ManageProducts = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");

  const loadProducts = async () => {
    try {
      setLoading(true);
      const data = await getAdminProducts();
      setProducts(data.products || []);
    } catch (err) {
      toast.error(err.response?.data?.message || "Unable to load products");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadProducts();
  }, []);

  const filteredProducts = useMemo(() => {
    const query = search.trim().toLowerCase();
    return products.filter((product) => !query || [product.productName, product.vendor?.name, product.store?.storeName, product.category?.categoryName].filter(Boolean).join(" ").toLowerCase().includes(query));
  }, [products, search]);

  const handleDelete = async (productId) => {
    try {
      await deleteAdminProduct(productId);
      toast.success("Product deleted");
      loadProducts();
    } catch (err) {
      toast.error(err.response?.data?.message || "Unable to delete product");
    }
  };

  if (loading) {
    return <LoadingState message="Loading products..." />;
  }

  return (
    <section className="space-y-6">
      <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-blue-600">Manage products</p>
            <h1 className="text-3xl font-bold text-slate-900">Review all marketplace listings</h1>
          </div>
          <div className="rounded-2xl bg-slate-50 px-4 py-3 text-sm text-slate-600">
            <span className="font-semibold text-slate-800">{products.length}</span> listing{products.length === 1 ? "" : "s"}
          </div>
        </div>

        <div className="mt-6 flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-slate-50 px-3 py-3 text-sm text-slate-500 lg:min-w-[320px]">
            <FiSearch />
            <input type="text" value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search by product, vendor, or store" className="w-full bg-transparent outline-none" />
          </div>
          <div className="rounded-2xl bg-slate-50 px-3 py-2 text-sm font-semibold text-slate-600">{filteredProducts.length} matched</div>
        </div>
      </div>

      <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-slate-200">
            <thead className="bg-slate-50">
              <tr>
                <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">Product</th>
                <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">Vendor</th>
                <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">Store</th>
                <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">Price</th>
                <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 bg-white">
              {filteredProducts.map((product) => (
                <tr key={product._id} className="hover:bg-slate-50">
                  <td className="px-4 py-4">
                    <p className="font-semibold text-slate-900">{product.productName}</p>
                    <p className="text-sm text-slate-500">{product.category?.categoryName || "Uncategorized"}</p>
                  </td>
                  <td className="px-4 py-4 text-sm text-slate-600">{product.vendor?.name || "N/A"}</td>
                  <td className="px-4 py-4 text-sm text-slate-600">{product.store?.storeName || "N/A"}</td>
                  <td className="px-4 py-4 text-sm font-semibold text-slate-800">₹{(product.price || 0).toLocaleString()}</td>
                  <td className="px-4 py-4">
                    <button type="button" onClick={() => handleDelete(product._id)} className="rounded-full bg-rose-600 px-3 py-2 text-sm font-semibold text-white transition hover:bg-rose-700">Delete</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
};

export default ManageProducts;
