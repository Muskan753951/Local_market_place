import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import { getMyStore } from "../../services/vendorService";
import LoadingState from "../../components/common/LoadingState";
import EmptyState from "../../components/common/EmptyState";
import { getStoreFallback } from "../../utils/imageHelper";

const MyStore = () => {
  const [store, setStore] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadStore = async () => {
      try {
        setLoading(true);
        const data = await getMyStore();
        setStore(data.store);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    loadStore();
  }, []);

  if (loading) {
    return <LoadingState message="Loading your store..." />;
  }

  if (!store) {
    return (
      <section className="min-h-screen bg-slate-50 px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-5xl">
          <EmptyState title="No store created yet" description="Open your storefront and start selling locally." action={<Link to="/vendor/create-store" className="inline-flex items-center rounded-full bg-blue-600 px-5 py-3 text-white" style={{ color: "#ffffff" }}>Create store</Link>} />
        </div>
      </section>
    );
  }

  const imageUrl = store.image ? `http://localhost:5000/uploads/${store.image}` : getStoreFallback(store);

  const handleImageError = (e) => {
    e.target.onerror = null;
    e.target.src = getStoreFallback(store);
  };

  return (
    <section className="min-h-screen bg-slate-50 px-4 py-14 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl rounded-3xl bg-white p-8 shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-blue-600">My store</p>
            <h1 className="text-3xl font-bold text-slate-900">{store.storeName}</h1>
          </div>
          <Link to="/vendor/update-store" className="rounded-full bg-blue-600 px-5 py-3 font-semibold text-white" style={{ color: "#ffffff" }}>Update store</Link>
        </div>

        <div className="mt-8 grid gap-8 lg:grid-cols-[0.95fr_1.05fr]">
          <img 
            src={imageUrl} 
            alt={store.storeName} 
            onError={handleImageError}
            className="h-72 w-full rounded-3xl object-cover" 
          />
          <div className="space-y-4 text-slate-600">
            <p>{store.description}</p>
            <div className="grid gap-3 sm:grid-cols-2">
              <div className="rounded-2xl bg-slate-50 p-4"><p className="text-sm font-semibold text-slate-500">Category</p><p className="mt-1 font-semibold text-slate-800">{store.storeCategory?.categoryName || "N/A"}</p></div>
              <div className="rounded-2xl bg-slate-50 p-4"><p className="text-sm font-semibold text-slate-500">Phone</p><p className="mt-1 font-semibold text-slate-800">{store.phone}</p></div>
              <div className="rounded-2xl bg-slate-50 p-4"><p className="text-sm font-semibold text-slate-500">Address</p><p className="mt-1 font-semibold text-slate-800">{store.address}</p></div>
              <div className="rounded-2xl bg-slate-50 p-4"><p className="text-sm font-semibold text-slate-500">Location</p><p className="mt-1 font-semibold text-slate-800">{store.city}, {store.state}</p></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default MyStore;
