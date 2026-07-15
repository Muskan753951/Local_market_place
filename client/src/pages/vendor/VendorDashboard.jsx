import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { FiBox, FiPackage, FiPlusCircle, FiShoppingBag, FiTruck } from "react-icons/fi";

import { useAuth } from "../../context/AuthContext";
import { getProducts } from "../../services/productService";
import { getVendorOrders } from "../../services/orderService";
import { getMyStore } from "../../services/vendorService";
import LoadingState from "../../components/common/LoadingState";

const VendorDashboard = () => {
  const { user } = useAuth();
  const [store, setStore] = useState(null);
  const [products, setProducts] = useState([]);
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const loadData = async () => {
      try {
        setLoading(true);
        const [storeData, productData, orderData] = await Promise.all([getMyStore(), getProducts(), getVendorOrders()]);
        setStore(storeData.store);

        const vendorProducts = (productData.products || []).filter((product) => {
          const vendorId = product.vendor?._id || product.vendor;
          return vendorId?.toString() === user?._id?.toString();
        });

        setProducts(vendorProducts);
        setOrders(orderData.orders || []);
      } catch (err) {
        setError(err.response?.data?.message || "Unable to load dashboard");
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, [user]);

  if (loading) {
    return <LoadingState message="Loading vendor dashboard..." />;
  }

  return (
    <section className="space-y-6">
      <div className="rounded-3xl border border-slate-200 bg-gradient-to-r from-blue-600 via-cyan-600 to-sky-500 p-6 text-white shadow-sm sm:p-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-blue-100">Vendor dashboard</p>
            <h1 className="mt-2 text-3xl font-bold">Welcome back, {user?.name || "Vendor"}</h1>
            <p className="mt-3 max-w-2xl text-sm text-blue-50">Keep your storefront, inventory, and customer orders in sync from one place.</p>
          </div>
          <Link to="/vendor/create-product" className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 font-semibold text-blue-700 transition hover:bg-slate-100" style={{ color: "#1d4ed8" }}>
            <FiPlusCircle /> Create product
          </Link>
        </div>
      </div>

      {error ? (
        <div className="rounded-3xl border border-slate-200 bg-white p-6 text-slate-600 shadow-sm">{error}</div>
      ) : (
        <div className="grid gap-6 xl:grid-cols-3">
          <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
            <div className="flex items-center gap-3 text-blue-600">
              <FiShoppingBag size={22} />
              <h2 className="text-lg font-semibold">Store status</h2>
            </div>
            <p className="mt-4 text-sm text-slate-500">{store ? "Your storefront is live and ready to receive customers." : "Create your store to start selling."}</p>
            <Link to={store ? "/vendor/my-store" : "/vendor/create-store"} className="mt-6 inline-flex text-sm font-semibold text-blue-600">{store ? "View store" : "Create store"}</Link>
          </div>

          <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
            <div className="flex items-center gap-3 text-blue-600">
              <FiPackage size={22} />
              <h2 className="text-lg font-semibold">Products</h2>
            </div>
            <p className="mt-4 text-sm text-slate-500">You currently have {products.length} active product{products.length === 1 ? "" : "s"} listed.</p>
            <Link to="/vendor/my-products" className="mt-6 inline-flex text-sm font-semibold text-blue-600">Manage products</Link>
          </div>

          <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
            <div className="flex items-center gap-3 text-blue-600">
              <FiTruck size={22} />
              <h2 className="text-lg font-semibold">Orders</h2>
            </div>
            <p className="mt-4 text-sm text-slate-500">{orders.length} order{orders.length === 1 ? "" : "s"} from your customers are available for review.</p>
            <Link to="/vendor/orders" className="mt-6 inline-flex text-sm font-semibold text-blue-600">Review orders</Link>
          </div>
        </div>
      )}

      <div className="grid gap-6 lg:grid-cols-2">
        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-semibold text-slate-900">Quick actions</h2>
            <FiBox className="text-blue-600" />
          </div>
          <div className="mt-5 grid gap-3 sm:grid-cols-2">
            <Link to="/vendor/my-store" className="rounded-2xl border border-slate-200 bg-slate-50 p-4 text-sm font-semibold text-slate-700 transition hover:border-blue-300 hover:bg-blue-50">View store</Link>
            <Link to="/vendor/create-product" className="rounded-2xl border border-slate-200 bg-slate-50 p-4 text-sm font-semibold text-slate-700 transition hover:border-blue-300 hover:bg-blue-50">Create product</Link>
            <Link to="/vendor/my-products" className="rounded-2xl border border-slate-200 bg-slate-50 p-4 text-sm font-semibold text-slate-700 transition hover:border-blue-300 hover:bg-blue-50">Manage catalog</Link>
            <Link to="/vendor/orders" className="rounded-2xl border border-slate-200 bg-slate-50 p-4 text-sm font-semibold text-slate-700 transition hover:border-blue-300 hover:bg-blue-50">Update orders</Link>
          </div>
        </div>

        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="text-lg font-semibold text-slate-900">What you can manage</h2>
          <ul className="mt-4 space-y-3 text-sm text-slate-600">
            <li className="rounded-2xl bg-slate-50 px-4 py-3">Create or update your store profile and details.</li>
            <li className="rounded-2xl bg-slate-50 px-4 py-3">Add, edit, and remove products from your catalog.</li>
            <li className="rounded-2xl bg-slate-50 px-4 py-3">Accept, reject, or update order statuses for your customers.</li>
          </ul>
        </div>
      </div>
    </section>
  );
};

export default VendorDashboard;
