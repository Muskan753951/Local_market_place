import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { FiArrowLeft, FiMapPin, FiPhone } from "react-icons/fi";

import EmptyState from "../../components/common/EmptyState";
import LoadingState from "../../components/common/LoadingState";
import ProductCard from "./ProductCard";
import { searchStoreProducts } from "../../services/productService";
import { getStores } from "../../services/storeService";
import { getStoreFallback } from "../../utils/imageHelper";

const StoreDetails = () => {
  const { id } = useParams();
  const [store, setStore] = useState(null);
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const loadStore = async () => {
      try {
        const storeData = await getStores();
        const selectedStore = (storeData.stores || []).find((item) => item._id === id);

        if (!selectedStore) {
          setError("This store is unavailable or has been disabled.");
          return;
        }

        setStore(selectedStore);

        const productData = await searchStoreProducts(selectedStore.storeName);
        setProducts((productData.products || []).filter((product) => product.store?._id === selectedStore._id));
      } catch (err) {
        setError(err.response?.data?.message || "Unable to load store details.");
      } finally {
        setLoading(false);
      }
    };

    loadStore();
  }, [id]);

  if (loading) {
    return <LoadingState message="Loading store details..." />;
  }

  if (error || !store) {
    return (
      <section className="min-h-screen bg-slate-50 px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-5xl">
          <EmptyState
            title="Store unavailable"
            description={error || "This store is not available right now."}
            action={<Link to="/products" className="inline-flex rounded-full bg-blue-600 px-5 py-3 text-white">Browse products</Link>}
          />
        </div>
      </section>
    );
  }

  const imageUrl = store.image
    ? `http://https://local-market-place-dos0.onrender.com/uploads/${store.image}`
    : getStoreFallback(store);

  const handleImageError = (e) => {
    e.target.onerror = null;
    e.target.src = getStoreFallback(store);
  };

  return (
    <section className="min-h-screen bg-slate-50 px-4 py-12 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <Link to="/" className="inline-flex items-center gap-2 text-sm font-semibold text-blue-600">
          <FiArrowLeft /> Back to home
        </Link>

        <div className="mt-6 overflow-hidden rounded-[32px] bg-white shadow-sm">
          <img
            src={imageUrl}
            alt={store.storeName}
            onError={handleImageError}
            className="h-64 w-full object-cover sm:h-80"
          />
          <div className="grid gap-8 p-6 sm:p-8 lg:grid-cols-[1fr_auto] lg:items-end">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-blue-600">{store.storeCategory?.categoryName || "Local store"}</p>
              <h1 className="mt-2 text-3xl font-bold text-slate-900 sm:text-4xl">{store.storeName}</h1>
              <p className="mt-4 max-w-3xl leading-7 text-slate-600">{store.description}</p>
            </div>
            <div className="space-y-3 rounded-2xl bg-slate-50 p-5 text-sm text-slate-600">
              <p className="flex items-start gap-2"><FiMapPin className="mt-0.5 shrink-0 text-blue-600" /> {[store.address, store.city, store.state, store.pincode].filter(Boolean).join(", ")}</p>
              <p className="flex items-center gap-2"><FiPhone className="shrink-0 text-blue-600" /> {store.phone}</p>
            </div>
          </div>
        </div>

        <div className="mt-12">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-blue-600">Store catalogue</p>
          <h2 className="mt-2 text-3xl font-bold text-slate-900">Products from {store.storeName}</h2>

          {products.length === 0 ? (
            <div className="mt-6"><EmptyState title="No products listed" description="This store has no available products at the moment." /></div>
          ) : (
            <div className="mt-6 grid gap-8 md:grid-cols-2 lg:grid-cols-4">
              {products.map((product) => <ProductCard key={product._id} product={product} />)}
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default StoreDetails;
