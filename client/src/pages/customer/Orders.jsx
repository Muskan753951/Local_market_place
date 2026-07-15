import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import { getMyOrders } from "../../services/orderService";
import LoadingState from "../../components/common/LoadingState";
import EmptyState from "../../components/common/EmptyState";
import { getProductFallback } from "../../utils/imageHelper";

const Orders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const loadOrders = async () => {
      try {
        setLoading(true);
        const data = await getMyOrders();
        setOrders(data.orders || []);
      } catch (err) {
        setError(err.response?.data?.message || "Unable to load orders");
      } finally {
        setLoading(false);
      }
    };

    loadOrders();
  }, []);

  if (loading) {
    return <LoadingState message="Loading your orders..." />;
  }

  if (error) {
    return <div className="min-h-screen bg-slate-50 px-6 py-16"><div className="mx-auto max-w-5xl rounded-3xl bg-white p-8 text-center shadow-sm"><p className="text-slate-600">{error}</p></div></div>;
  }

  return (
    <section className="min-h-screen bg-slate-50 px-4 py-14 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="mb-8">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-blue-600">Orders</p>
          <h1 className="text-3xl font-bold text-slate-900">Your purchase history</h1>
        </div>

        {orders.length === 0 ? (
          <EmptyState title="No orders yet" description="Your completed purchases will appear here." action={<Link to="/products" className="inline-flex items-center rounded-full bg-blue-600 px-5 py-3 text-white">Start shopping</Link>} />
        ) : (
          <div className="space-y-4">
            {orders.map((order) => (
              <div key={order._id} className="rounded-3xl bg-white p-6 shadow-sm">
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 pb-4">
                  <div>
                    <p className="text-sm font-semibold text-slate-500">Order ID</p>
                    <p className="font-semibold text-slate-900">{order._id}</p>
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-slate-500">Status</p>
                    <p className="font-semibold text-green-600">{order.orderStatus || "Placed"}</p>
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-slate-500">Total</p>
                    <p className="font-semibold text-slate-900">₹{order.totalAmount}</p>
                  </div>
                </div>

                <div className="mt-4 space-y-3">
                  <div className="rounded-2xl bg-slate-50 px-4 py-3 text-sm text-slate-600">
                    <p><span className="font-semibold text-slate-700">Delivery:</span> {order.deliveryAddress || "Address shared with seller"}</p>
                    <p className="mt-1"><span className="font-semibold text-slate-700">Payment:</span> Cash on delivery</p>
                  </div>
                  {order.items.map((item) => {
                    const imageUrl = item.product?.image
                      ? `http://https://local-market-place-dos0.onrender.com/uploads/${item.product.image}`
                      : getProductFallback(item.product);

                    return (
                      <div key={item._id} className="flex items-center justify-between rounded-2xl bg-slate-50 px-4 py-3 text-sm text-slate-600">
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
                            <p className="text-xs text-slate-500">₹{item.price}</p>
                          </div>
                        </div>
                        <span className="font-semibold">Qty {item.quantity}</span>
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default Orders;
