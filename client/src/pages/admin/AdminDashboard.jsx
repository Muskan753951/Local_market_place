import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { FiBox, FiPackage, FiShoppingBag, FiUsers, FiLayers } from "react-icons/fi";

import { getAdminDashboard } from "../../services/adminService";
import LoadingState from "../../components/common/LoadingState";

const AdminDashboard = () => {
  const [dashboard, setDashboard] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadDashboard = async () => {
      try {
        setLoading(true);
        const data = await getAdminDashboard();
        setDashboard(data.dashboard);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    loadDashboard();
  }, []);

  if (loading) {
    return <LoadingState message="Loading admin dashboard..." />;
  }

  const cards = [
    { title: "Customers", value: dashboard?.totalCustomers || 0, icon: FiUsers, accent: "bg-blue-50 text-blue-600" },
    { title: "Vendors", value: dashboard?.totalVendors || 0, icon: FiShoppingBag, accent: "bg-emerald-50 text-emerald-600" },
    { title: "Stores", value: dashboard?.totalStores || 0, icon: FiBox, accent: "bg-violet-50 text-violet-600" },
    { title: "Products", value: dashboard?.totalProducts || 0, icon: FiLayers, accent: "bg-indigo-50 text-indigo-600" },
    { title: "Orders", value: dashboard?.totalOrders || 0, icon: FiPackage, accent: "bg-amber-50 text-amber-600" },
  ];

  return (
    <section className="space-y-6">
      <div className="rounded-3xl border border-slate-200 bg-gradient-to-r from-blue-600 via-cyan-600 to-sky-500 p-6 text-white shadow-sm sm:p-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-blue-100">Admin dashboard</p>
            <h1 className="mt-2 text-3xl font-bold">Marketplace control center</h1>
            <p className="mt-3 max-w-2xl text-sm text-blue-50">Approve sellers, manage product categories and stores, and keep order operations running smoothly.</p>
          </div>
          <Link to="/admin/vendor-approval" className="rounded-full bg-white px-5 py-3 font-semibold text-blue-700 transition hover:bg-slate-100" style={{ color: "#1d4ed8" }}>Review approvals</Link>
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-5">
        {cards.map((card) => {
          const Icon = card.icon;
          return (
            <div key={card.title} className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
              <div className={`inline-flex rounded-2xl p-3 ${card.accent}`}>
                <Icon size={22} />
              </div>
              <p className="mt-5 text-sm font-semibold uppercase tracking-[0.2em] text-slate-500">{card.title}</p>
              <p className="mt-3 text-3xl font-bold text-slate-900">{card.value}</p>
            </div>
          );
        })}
      </div>

      <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="text-xl font-semibold text-slate-900">Quick actions</h2>
          <div className="mt-5 grid gap-3 sm:grid-cols-2">
            <Link to="/admin/vendor-approval" className="rounded-2xl border border-slate-200 bg-slate-50 p-4 text-sm font-semibold text-slate-700 transition hover:border-blue-300 hover:bg-blue-50">Approve vendors</Link>
            <Link to="/admin/categories" className="rounded-2xl border border-slate-200 bg-slate-50 p-4 text-sm font-semibold text-slate-700 transition hover:border-blue-300 hover:bg-blue-50">Manage categories</Link>
            <Link to="/admin/manage-products" className="rounded-2xl border border-slate-200 bg-slate-50 p-4 text-sm font-semibold text-slate-700 transition hover:border-blue-300 hover:bg-blue-50">Review products</Link>
            <Link to="/admin/manage-stores" className="rounded-2xl border border-slate-200 bg-slate-50 p-4 text-sm font-semibold text-slate-700 transition hover:border-blue-300 hover:bg-blue-50">Manage stores</Link>
            <Link to="/admin/manage-users" className="rounded-2xl border border-slate-200 bg-slate-50 p-4 text-sm font-semibold text-slate-700 transition hover:border-blue-300 hover:bg-blue-50">View users</Link>
            <Link to="/admin/orders" className="rounded-2xl border border-slate-200 bg-slate-50 p-4 text-sm font-semibold text-slate-700 transition hover:border-blue-300 hover:bg-blue-50">Monitor orders</Link>
          </div>
        </div>

        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="text-xl font-semibold text-slate-900">Operational overview</h2>
          <ul className="mt-4 space-y-3 text-sm text-slate-600">
            <li className="rounded-2xl bg-slate-50 px-4 py-3">Approve or review vendor onboarding requests.</li>
            <li className="rounded-2xl bg-slate-50 px-4 py-3">Keep categories and product listings consistent.</li>
            <li className="rounded-2xl bg-slate-50 px-4 py-3">Enable or disable stores and monitor order activity.</li>
          </ul>
        </div>
      </div>
    </section>
  );
};

export default AdminDashboard;
