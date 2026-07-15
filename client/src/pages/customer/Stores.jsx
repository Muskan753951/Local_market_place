import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { FiArrowLeft, FiMapPin, FiPhone, FiSearch, FiStar } from "react-icons/fi";
import toast from "react-hot-toast";
import { getStoreFallback } from "../../utils/imageHelper";

import { getStores } from "../../services/storeService";
import LoadingState from "../../components/common/LoadingState";
import EmptyState from "../../components/common/EmptyState";

const Stores = () => {
  const [stores, setStores] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCity, setSelectedCity] = useState("");

  const handleImageError = (e, store) => {
    e.target.onerror = null;
    e.target.src = getStoreFallback(store);
  };

  useEffect(() => {
    const loadStores = async () => {
      try {
        setLoading(true);
        const data = await getStores();
        setStores(data.stores || []);
      } catch (err) {
        setError(err.response?.data?.message || "Unable to load stores directory.");
        toast.error("Error loading stores");
      } finally {
        setLoading(false);
      }
    };

    loadStores();
  }, []);

  // Compute unique cities for the proximity/city filter dropdown
  const cities = useMemo(() => {
    const uniqueCities = new Set(
      stores.map((store) => store.city).filter(Boolean)
    );
    return Array.from(uniqueCities).sort();
  }, [stores]);

  // Filter stores based on search query and city selection
  const filteredStores = useMemo(() => {
    return stores.filter((store) => {
      const matchesSearch =
        !searchTerm.trim() ||
        store.storeName.toLowerCase().includes(searchTerm.toLowerCase().trim()) ||
        store.description.toLowerCase().includes(searchTerm.toLowerCase().trim());

      const matchesCity = !selectedCity || store.city === selectedCity;

      return matchesSearch && matchesCity;
    });
  }, [stores, searchTerm, selectedCity]);

  if (loading) {
    return <LoadingState message="Loading local stores..." />;
  }

  return (
    <section className="min-h-screen bg-transparent py-14">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Back Link */}
        <div className="mb-6">
          <Link to="/" className="inline-flex items-center gap-2 text-sm font-semibold text-blue-600 transition hover:text-blue-700">
            <FiArrowLeft /> Back to home
          </Link>
        </div>

        {/* Page Header and Filters */}
        <div className="mb-8 rounded-[32px] border border-slate-200 bg-white/80 p-6 shadow-sm backdrop-blur sm:p-8 lg:flex lg:items-end lg:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-blue-600">Directory</p>
            <h1 className="mt-2 text-3xl font-bold text-slate-900 sm:text-4xl">Local stores</h1>
            <p className="mt-2 text-slate-500">Discover and support neighborhood vendors near you.</p>
          </div>

          <div className="mt-6 flex w-full flex-col gap-3 sm:flex-row lg:mt-0 lg:max-w-xl">
            {/* Search Input */}
            <div className="flex flex-1 items-center rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 transition focus-within:border-blue-500">
              <FiSearch className="mr-3 text-slate-400" />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search stores..."
                className="w-full bg-transparent text-sm outline-none"
              />
            </div>

            {/* City/Proximity Filter */}
            <select
              value={selectedCity}
              onChange={(e) => setSelectedCity(e.target.value)}
              className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm shadow-sm outline-none focus:border-blue-500 sm:w-48"
              aria-label="Filter by City"
            >
              <option value="">All cities (Nearby)</option>
              {cities.map((city) => (
                <option key={city} value={city}>
                  {city}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Store Grid */}
        {error ? (
          <EmptyState title="Stores unavailable" description={error} />
        ) : filteredStores.length === 0 ? (
          <EmptyState
            title="No stores found"
            description="Try modifying your search or choosing a different city filter."
          />
        ) : (
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {filteredStores.map((store) => {
              const imageUrl = store.image
                ? `http://https://local-market-place-dos0.onrender.com/uploads/${store.image}`
                : getStoreFallback(store);

              return (
                <div
                  key={store._id}
                  className="soft-card overflow-hidden rounded-[28px] bg-white transition-all duration-300 hover:-translate-y-1"
                >
                  <img
                    src={imageUrl}
                    alt={store.storeName}
                    onError={(e) => handleImageError(e, store)}
                    className="h-52 w-full object-cover"
                  />

                  <div className="p-6">
                    <div className="flex items-center justify-between gap-3">
                      <h3 className="line-clamp-1 text-xl font-semibold text-slate-800">
                        {store.storeName}
                      </h3>
                      <div className="flex shrink-0 items-center gap-1 text-sm font-semibold text-amber-500">
                        <FiStar />
                        Local
                      </div>
                    </div>

                    <p className="mt-1 text-xs font-semibold text-blue-600 uppercase tracking-wider">
                      {store.storeCategory?.categoryName || "Marketplace Store"}
                    </p>

                    <p className="mt-3 line-clamp-2 text-sm text-slate-500">
                      {store.description}
                    </p>

                    <div className="mt-4 space-y-2 border-t border-slate-100 pt-4 text-sm text-slate-500">
                      <div className="flex items-start gap-2">
                        <FiMapPin className="mt-0.5 shrink-0 text-blue-600" />
                        <span className="line-clamp-1">
                          {[store.address, store.city, store.state].filter(Boolean).join(", ")}
                        </span>
                      </div>
                      <div className="flex items-center gap-2">
                        <FiPhone className="shrink-0 text-blue-600" />
                        <span>{store.phone}</span>
                      </div>
                    </div>

                    <Link
                      to={`/store/${store._id}`}
                      className="mt-6 block w-full rounded-2xl bg-gradient-to-r from-blue-600 to-cyan-500 py-3.5 text-center font-semibold text-white transition hover:brightness-110"
                    >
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

export default Stores;
