import { useEffect, useMemo, useState } from "react";
import toast from "react-hot-toast";
import { FiCheckCircle, FiClock, FiPackage, FiXCircle } from "react-icons/fi";
import { getProductFallback } from "../../utils/imageHelper";

import { useAuth } from "../../context/AuthContext";
import { getVendorOrders, updateOrderStatus } from "../../services/orderService";
import LoadingState from "../../components/common/LoadingState";

const statusOptions = ["Pending", "Accepted", "Rejected", "Packed", "Out For Delivery", "Delivered"];

const VendorOrders = () => {
  const { user } = useAuth();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [updatingId, setUpdatingId] = useState("");

  const loadOrders = async () => {
    try {
      setLoading(true);
      const data = await getVendorOrders();
      setOrders(data.orders || []);
    } catch (err) {
      toast.error(err.response?.data?.message || "Unable to load orders");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadOrders();
  }, [user]);

  const summary = useMemo(() => {
    const counts = { Pending: 0, Accepted: 0, Rejected: 0, Delivered: 0 };

    orders.forEach((order) => {
      if (counts[order.orderStatus] !== undefined) {
        counts[order.orderStatus] += 1;
      }
    });

    return counts;
  }, [orders]);

  const handleStatusUpdate = async (orderId, status) => {
    try {
      setUpdatingId(orderId);
      await updateOrderStatus(orderId, status);
      toast.success(`Order marked as ${status}`);
      await loadOrders();
    } catch (err) {
      toast.error(err.response?.data?.message || "Unable to update order");
    } finally {
      setUpdatingId("");
    }
  };

  if (loading) {
    return <LoadingState message="Loading vendor orders..." />;
  }

  return (
    <section className="space-y-6">
      <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-blue-600">Vendor orders</p>
            <h1 className="text-3xl font-bold text-slate-900">Manage customer orders</h1>
          </div>
          <div className="rounded-2xl bg-slate-50 px-4 py-3 text-sm text-slate-600">
            <span className="font-semibold text-slate-800">{orders.length}</span> order{orders.length === 1 ? "" : "s"} received
          </div>
        </div>

        <div className="mt-6 grid gap-4 md:grid-cols-4">
          <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
            <p className="text-sm text-slate-500">Pending</p>
            <p className="mt-1 text-2xl font-semibold text-slate-900">{summary.Pending}</p>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
            <p className="text-sm text-slate-500">Accepted</p>
            <p className="mt-1 text-2xl font-semibold text-slate-900">{summary.Accepted}</p>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
            <p className="text-sm text-slate-500">Rejected</p>
            <p className="mt-1 text-2xl font-semibold text-slate-900">{summary.Rejected}</p>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
            <p className="text-sm text-slate-500">Delivered</p>
            <p className="mt-1 text-2xl font-semibold text-slate-900">{summary.Delivered}</p>
          </div>
        </div>
      </div>

      {orders.length === 0 ? (
        <div className="rounded-3xl border border-dashed border-slate-300 bg-white p-10 text-center text-slate-500">
          <FiPackage className="mx-auto mb-3 text-3xl text-slate-400" />
          <p className="text-lg font-semibold text-slate-700">No orders yet</p>
          <p className="mt-2">Customer orders will appear here as soon as they place purchases.</p>
        </div>
      ) : (
        <div className="space-y-4">
          {orders.map((order) => {
            const vendorItems = (order.items || []).filter((item) => {
              const sellerId = item.product?.vendor?._id || item.product?.vendor;
              return sellerId?.toString() === user?._id?.toString();
            });

            return (
              <div key={order._id} className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <p className="text-sm font-semibold text-slate-500">Order #{order._id.slice(-6).toUpperCase()}</p>
                    <h2 className="text-xl font-semibold text-slate-900">{order.customer?.name || "Customer"}</h2>
                  </div>
                  <div className="rounded-full bg-blue-50 px-3 py-1 text-sm font-semibold text-blue-700">
                    {order.orderStatus || "Pending"}
                  </div>
                </div>

                <div className="mt-5 grid gap-4 lg:grid-cols-[1.25fr_0.75fr]">
                  <div className="space-y-3">
                    {vendorItems.length === 0 ? (
                      <p className="text-sm text-slate-500">No items from your store in this order.</p>
                    ) : (
                      vendorItems.map((item) => {
                        const imageUrl = item.product?.image
                          ? `http://https://local-market-place-dos0.onrender.com/uploads/${item.product.image}`
                          : getProductFallback(item.product);

                        return (
                          <div key={item._id} className="flex flex-wrap items-center justify-between rounded-2xl bg-slate-50 px-4 py-3">
                            <div className="flex items-center gap-3">
                              <img
                                src={imageUrl}
                                alt={item.product?.productName || "Product"}
                                onError={(e) => {
                                  e.target.onerror = null;
                                  e.target.src = getProductFallback(item.product);
                                }}
                                className="h-12 w-12 rounded-xl object-cover shrink-0"
                              />
                              <div>
                                <p className="font-semibold text-slate-800">{item.product?.productName || "Product"}</p>
                                <p className="text-sm text-slate-500">Qty {item.quantity} • ₹{item.price}</p>
                              </div>
                            </div>
                            <p className="text-sm font-semibold text-slate-700">₹{(item.quantity * item.price).toLocaleString()}</p>
                          </div>
                        );
                      })
                    )}
                  </div>

                  <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
                    <p className="text-sm font-semibold text-slate-700">Customer details</p>
                    <p className="mt-2 text-sm text-slate-600">{order.customer?.email || "No email"}</p>
                    <p className="text-sm text-slate-600">{order.customer?.phone || "No phone"}</p>
                    <p className="mt-4 text-sm font-semibold text-slate-700">Delivery address</p>
                    <p className="mt-1 text-sm text-slate-600">{order.deliveryAddress}</p>
                    <p className="mt-4 text-sm font-semibold text-slate-700">Order total</p>
                    <p className="mt-1 text-lg font-semibold text-slate-900">₹{(order.totalAmount || 0).toLocaleString()}</p>

                    <div className="mt-4 flex flex-wrap gap-2">
                      <button
                        type="button"
                        onClick={() => handleStatusUpdate(order._id, "Accepted")}
                        disabled={updatingId === order._id}
                        className="inline-flex items-center gap-2 rounded-2xl bg-emerald-600 px-3 py-2 text-sm font-semibold text-white transition hover:bg-emerald-700 disabled:opacity-70"
                      >
                        <FiCheckCircle /> Accept
                      </button>
                      <button
                        type="button"
                        onClick={() => handleStatusUpdate(order._id, "Rejected")}
                        disabled={updatingId === order._id}
                        className="inline-flex items-center gap-2 rounded-2xl bg-rose-600 px-3 py-2 text-sm font-semibold text-white transition hover:bg-rose-700 disabled:opacity-70"
                      >
                        <FiXCircle /> Reject
                      </button>
                    </div>

                    <label className="mt-4 block text-sm font-semibold text-slate-700">
                      Update status
                      <select
                        value={order.orderStatus || "Pending"}
                        onChange={(event) => handleStatusUpdate(order._id, event.target.value)}
                        disabled={updatingId === order._id}
                        className="mt-2 w-full rounded-2xl border border-slate-200 bg-white px-3 py-2 text-sm outline-none focus:border-blue-500"
                      >
                        {statusOptions.map((status) => (
                          <option key={status} value={status}>
                            {status}
                          </option>
                        ))}
                      </select>
                    </label>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
};

export default VendorOrders;
