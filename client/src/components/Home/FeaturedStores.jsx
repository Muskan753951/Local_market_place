import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { FiArrowRight, FiMapPin, FiStar } from "react-icons/fi";
import { getStoreFallback, getImageUrl } from "../../utils/imageHelper";

import { getStores } from "../../services/storeService";

const FeaturedStores = () => {
  const [stores, setStores] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const handleImageError = (e, store) => {
    e.target.onerror = null;
    e.target.src = getStoreFallback(store);
  };

  useEffect(() => {
    const loadStores = async () => {
      try {
        const data = await getStores();
        const sortedStores = (data.stores || []).sort((a, b) => b._id.localeCompare(a._id));
        setStores(sortedStores.slice(0, 3));
      } catch (err) {
        setError(err.response?.data?.message || "Unable to load featured stores.");
      } finally {
        setLoading(false);
      }
    };

    loadStores();
  }, []);

  return (
    <section className="bg-slate-50/70 py-20">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-12 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-blue-600">Featured stores</p>
            <h2 className="mt-2 text-3xl font-bold text-slate-900 sm:text-4xl">Popular local stores</h2>
          </div>

          <Link to="/stores" className="hidden items-center gap-2 text-sm font-semibold text-blue-600 hover:underline md:flex">
            View all
            <FiArrowRight />
          </Link>
        </div>

        {loading ? (
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {[0, 1, 2].map((index) => (
              <div key={index} className="soft-card animate-pulse overflow-hidden rounded-[28px] bg-white">
                <div className="h-52 bg-slate-200" />
                <div className="space-y-4 p-6">
                  <div className="h-6 w-2/3 rounded bg-slate-200" />
                  <div className="h-4 w-1/2 rounded bg-slate-200" />
                  <div className="h-4 w-1/3 rounded bg-slate-200" />
                  <div className="h-12 rounded-2xl bg-slate-200" />
                </div>
              </div>
            ))}
          </div>
        ) : error ? (
          <p className="rounded-2xl border border-rose-100 bg-rose-50 px-5 py-4 text-sm text-rose-700">{error}</p>
        ) : stores.length === 0 ? (
          <p className="rounded-2xl border border-slate-200 bg-white px-5 py-4 text-sm text-slate-500">No featured stores are available yet.</p>
        ) : (
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {stores.map((store) => {
              const imageUrl = getImageUrl(store.image, getStoreFallback(store));

              return (
                <div key={store._id} className="soft-card overflow-hidden rounded-[28px] bg-white transition-all duration-300 hover:-translate-y-1">
                  <img 
                    src={imageUrl} 
                    alt={store.storeName} 
                    onError={(e) => handleImageError(e, store)}
                    className="h-52 w-full object-cover" 
                  />

                  <div className="p-6">
                    <div className="flex items-center justify-between gap-3">
                      <h3 className="line-clamp-1 text-xl font-semibold text-slate-800">{store.storeName}</h3>
                      <div className="flex shrink-0 items-center gap-1 text-sm font-semibold text-amber-500">
                        <FiStar />
                        Local
                      </div>
                    </div>

                    <p className="mt-2 line-clamp-1 text-slate-500">{store.storeCategory?.categoryName || "Local store"}</p>

                    <div className="mt-4 flex items-center gap-2 text-sm text-slate-500">
                      <FiMapPin />
                      {[store.city, store.state].filter(Boolean).join(", ") || "Location not specified"}
                    </div>

                    <Link to={`/store/${store._id}`} className="mt-6 block w-full rounded-2xl bg-gradient-to-r from-blue-600 to-cyan-500 py-3 text-center font-semibold text-white transition hover:brightness-110">
                      Visit store
                    </Link>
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

export default FeaturedStores;
