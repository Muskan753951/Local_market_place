import { useEffect, useMemo, useState } from "react";
import toast from "react-hot-toast";
import { FiPackage } from "react-icons/fi";

import { getAdminOrders } from "../../services/adminService";
import LoadingState from "../../components/common/LoadingState";

const statusOptions = ["All", "Pending", "Accepted", "Rejected", "Packed", "Out For Delivery", "Delivered"];

const AdminOrders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");

  const loadOrders = async () => {
    try {
      setLoading(true);
      const data = await getAdminOrders();
      setOrders(data.orders || []);
    } catch (err) {
      toast.error(err.response?.data?.message || "Unable to load orders");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadOrders();
  }, []);

  const filteredOrders = useMemo(() => {
    const query = search.trim().toLowerCase();

    return orders.filter((order) => {
      const matchesStatus = statusFilter === "All" || order.orderStatus === statusFilter;
      const matchesSearch = !query || [order.customer?.name, order.customer?.email, order.deliveryAddress, order.orderStatus]
        .filter(Boolean)
        .join(" ")
        .toLowerCase()
        .includes(query);

      return matchesStatus && matchesSearch;
    });
  }, [orders, search, statusFilter]);

  if (loading) {
    return <LoadingState message="Loading orders..." />;
  }

  return (
    <section className="space-y-6">
      <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-blue-600">Orders</p>
            <h1 className="text-3xl font-bold text-slate-900">Oversight for all marketplace orders</h1>
          </div>
          <div className="rounded-2xl bg-slate-50 px-4 py-3 text-sm text-slate-600">
            <span className="font-semibold text-slate-800">{orders.length}</span> total order{orders.length === 1 ? "" : "s"}
          </div>
        </div>

        <div className="mt-6 flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          <input
            type="text"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search by customer, email, or address"
            className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none focus:border-blue-500 lg:max-w-md"
          />
          <select value={statusFilter} onChange={(event) => setStatusFilter(event.target.value)} className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none focus:border-blue-500 lg:min-w-[220px]">
            {statusOptions.map((status) => (
              <option key={status} value={status}>
                {status === "All" ? "All statuses" : status}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-slate-200">
            <thead className="bg-slate-50">
              <tr>
                <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">Order</th>
                <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">Customer</th>
                <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">Items</th>
                <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">Amount</th>
                <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 bg-white">
              {filteredOrders.length === 0 ? (
                <tr>
                  <td colSpan="5" className="px-4 py-10 text-center text-slate-500">
                    <div className="flex flex-col items-center justify-center">
                      <FiPackage className="mb-3 text-3xl text-slate-300" />
                      <p className="text-lg font-semibold text-slate-700">No matching orders</p>
                    </div>
                  </td>
                </tr>
              ) : (
                filteredOrders.map((order) => (
                  <tr key={order._id} className="hover:bg-slate-50">
                    <td className="px-4 py-4 text-sm text-slate-700">#{order._id.slice(-6).toUpperCase()}</td>
                    <td className="px-4 py-4">
                      <p className="font-semibold text-slate-900">{order.customer?.name || "Customer"}</p>
                      <p className="text-sm text-slate-500">{order.customer?.email || "No email"}</p>
                    </td>
                    <td className="px-4 py-4 text-sm text-slate-600">{order.items?.length || 0} item{(order.items?.length || 0) === 1 ? "" : "s"}</td>
                    <td className="px-4 py-4 text-sm font-semibold text-slate-800">₹{(order.totalAmount || 0).toLocaleString()}</td>
                    <td className="px-4 py-4">
                      <span className="rounded-full bg-blue-50 px-3 py-1 text-sm font-semibold text-blue-700">{order.orderStatus || "Pending"}</span>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
};

export default AdminOrders;
