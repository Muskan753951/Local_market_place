import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { FiHeart, FiShoppingCart, FiStar } from "react-icons/fi";
import { getProductFallback, getImageUrl } from "../../utils/imageHelper";

import { getProducts } from "../../services/productService";

const TrendingProducts = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const handleImageError = (e, product) => {
    e.target.onerror = null;
    e.target.src = getProductFallback(product);
  };

  useEffect(() => {
    const loadProducts = async () => {
      try {
        const data = await getProducts();
        const sortedProducts = (data.products || []).sort((a, b) => b._id.localeCompare(a._id));
        setProducts(sortedProducts.filter((product) => product.isAvailable).slice(0, 4));
      } catch (err) {
        setError(err.response?.data?.message || "Unable to load trending products.");
      } finally {
        setLoading(false);
      }
    };

    loadProducts();
  }, []);

  return (
    <section className="bg-white py-20">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-14 text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-blue-600">Trending products</p>
          <h2 className="mt-3 text-3xl font-bold text-slate-900 sm:text-4xl">Best-selling picks</h2>
          <p className="mx-auto mt-4 max-w-2xl text-base text-slate-500">Discover the most loved products from trusted local stores and bring quality home in a few taps.</p>
        </div>

        {loading ? (
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            {[0, 1, 2, 3].map((index) => (
              <div key={index} className="soft-card animate-pulse overflow-hidden rounded-[28px] bg-white">
                <div className="h-64 bg-slate-200" />
                <div className="space-y-4 p-6">
                  <div className="h-4 w-1/3 rounded bg-slate-200" />
                  <div className="h-6 w-3/4 rounded bg-slate-200" />
                  <div className="h-5 w-1/2 rounded bg-slate-200" />
                  <div className="h-12 rounded-2xl bg-slate-200" />
                </div>
              </div>
            ))}
          </div>
        ) : error ? (
          <p className="rounded-2xl border border-rose-100 bg-rose-50 px-5 py-4 text-sm text-rose-700">{error}</p>
        ) : products.length === 0 ? (
          <p className="rounded-2xl border border-slate-200 bg-slate-50 px-5 py-4 text-sm text-slate-500">No products are available right now.</p>
        ) : (
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            {products.map((product) => {
              const imageUrl = getImageUrl(product.image, getProductFallback(product));
              const inStock = product.stock > 0;

              return (
                <Link key={product._id} to={`/product/${product._id}`} className="soft-card group overflow-hidden rounded-[28px] bg-white transition-all duration-300 hover:-translate-y-1">
                  <div className="relative overflow-hidden">
                    <img 
                      src={imageUrl} 
                      alt={product.productName} 
                      onError={(e) => handleImageError(e, product)}
                      className="h-64 w-full object-cover transition duration-500 group-hover:scale-110" 
                    />
                    <span className="absolute right-4 top-4 rounded-full bg-white p-2.5 text-slate-600 shadow-md">
                      <FiHeart />
                    </span>
                  </div>

                  <div className="p-6">
                    <span className="text-sm font-semibold text-blue-600">{product.category?.categoryName || "Category"}</span>
                    <h3 className="mt-2 line-clamp-1 text-xl font-semibold text-slate-800">{product.productName}</h3>

                    <div className="mt-3 flex items-center justify-between gap-3 text-sm">
                      <span className={inStock ? "font-semibold text-emerald-600" : "font-semibold text-rose-600"}>
                        {inStock ? `${product.stock} in stock` : "Out of stock"}
                      </span>
                      <span className="line-clamp-1 text-slate-500">{product.store?.storeName || "Local store"}</span>
                    </div>

                    <div className="mt-5 flex items-center justify-between">
                      <h2 className="text-2xl font-bold text-blue-600">₹{Number(product.price).toLocaleString("en-IN")}</h2>
                      <div className="flex items-center gap-1 text-sm font-semibold text-amber-500">
                        <FiStar />
                        Local
                      </div>
                    </div>

                    <span className="mt-6 flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-blue-600 to-cyan-500 py-3 font-semibold text-white transition group-hover:brightness-110">
                      <FiShoppingCart />
                      View product
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
};

export default TrendingProducts;
