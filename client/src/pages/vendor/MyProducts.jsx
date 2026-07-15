import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import toast from "react-hot-toast";

import { useAuth } from "../../context/AuthContext";
import { deleteProduct, getProducts } from "../../services/productService";
import LoadingState from "../../components/common/LoadingState";
import EmptyState from "../../components/common/EmptyState";
import { getProductFallback } from "../../utils/imageHelper";

const MyProducts = () => {
  const { user } = useAuth();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  const loadProducts = async () => {
    try {
      setLoading(true);
      const data = await getProducts();
      const vendorProducts = (data.products || []).filter((product) => {
        const vendorId = product.vendor?._id || product.vendor;
        return vendorId?.toString() === user?._id?.toString();
      });
      setProducts(vendorProducts);
    } catch (err) {
      toast.error(err.response?.data?.message || "Unable to load products");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadProducts();
  }, [user]);

  const handleDelete = async (productId) => {
    try {
      await deleteProduct(productId);
      toast.success("Product removed");
      loadProducts();
    } catch (err) {
      toast.error(err.response?.data?.message || "Unable to remove product");
    }
  };

  if (loading) {
    return <LoadingState message="Loading your products..." />;
  }

  return (
    <section className="min-h-screen bg-slate-50 px-4 py-14 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-blue-600">My products</p>
            <h1 className="text-3xl font-bold text-slate-900">Manage your catalog</h1>
          </div>
          <Link to="/vendor/create-product" className="rounded-full bg-blue-600 px-5 py-3 font-semibold text-white" style={{ color: "#ffffff" }}>Create product</Link>
        </div>

        {products.length === 0 ? (
          <EmptyState title="No products yet" description="Create your first product to start selling." action={<Link to="/vendor/create-product" className="inline-flex items-center rounded-full bg-blue-600 px-5 py-3 text-white">Create product</Link>} />
        ) : (
          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
             {products.map((product) => {
               const imageUrl = product.image
                 ? `http://localhost:5000/uploads/${product.image}`
                 : getProductFallback(product);

               return (
                 <div key={product._id} className="rounded-3xl bg-white p-5 shadow-sm">
                   <img 
                     src={imageUrl} 
                     alt={product.productName} 
                     onError={(e) => {
                       e.target.onerror = null;
                       e.target.src = getProductFallback(product);
                     }}
                     className="h-44 w-full rounded-2xl object-cover" 
                   />
                   <h2 className="mt-4 text-xl font-semibold text-slate-900">{product.productName}</h2>
                <p className="mt-2 text-sm text-slate-500">{product.description}</p>
                <div className="mt-4 flex items-center justify-between text-sm text-slate-600">
                  <span>₹{product.price}</span>
                  <span>Stock {product.stock}</span>
                </div>
                <div className="mt-6 flex gap-3">
                  <Link to={`/vendor/update-product/${product._id}`} className="flex-1 rounded-2xl border border-blue-600 px-4 py-2 text-center text-sm font-semibold text-blue-600">Edit</Link>
                  <button type="button" onClick={() => handleDelete(product._id)} className="flex-1 rounded-2xl bg-red-500 px-4 py-2 text-sm font-semibold text-white">Delete</button>
                </div>
              </div>
            );
          })}
          </div>
        )}
      </div>
    </section>
  );
};

export default MyProducts;
