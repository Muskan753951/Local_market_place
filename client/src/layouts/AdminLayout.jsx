import { useState } from "react";
import { NavLink, Outlet, useNavigate } from "react-router-dom";
import { FiBarChart2, FiBox, FiCheckSquare, FiGrid, FiLogOut, FiMenu, FiPackage, FiShoppingCart, FiTag, FiUsers } from "react-icons/fi";

import { useAuth } from "../context/AuthContext";

const navigation = [
  { label: "Dashboard", to: "/admin", icon: FiGrid },
  { label: "Vendor Approval", to: "/admin/vendor-approval", icon: FiCheckSquare },
  { label: "Categories", to: "/admin/categories", icon: FiTag },
  { label: "Products", to: "/admin/manage-products", icon: FiPackage },
  { label: "Stores", to: "/admin/manage-stores", icon: FiBox },
  { label: "Users", to: "/admin/manage-users", icon: FiUsers },
  { label: "Orders", to: "/admin/orders", icon: FiShoppingCart },
];

const AdminLayout = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <div className="min-h-screen bg-slate-50">
      <div className="lg:hidden">
        <div className="flex items-center justify-between border-b border-slate-200 bg-white px-4 py-4 shadow-sm">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-blue-600">Admin panel</p>
            <p className="text-base font-semibold text-slate-900">{user?.name || "Admin"}</p>
          </div>
          <button onClick={() => setSidebarOpen((prev) => !prev)} className="rounded-xl border border-slate-200 p-2 text-slate-700">
            <FiMenu size={20} />
          </button>
        </div>
      </div>

      <div className="flex">
        <aside className={`fixed inset-y-0 left-0 z-40 w-72 border-r border-slate-200 bg-slate-950 px-5 py-6 text-slate-100 transition-transform duration-200 lg:translate-x-0 ${sidebarOpen ? "translate-x-0" : "-translate-x-full"}`}>
          <div className="flex items-center justify-between lg:justify-start">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-blue-400">LocalMart</p>
              <h2 className="mt-1 text-xl font-semibold text-white">Admin Console</h2>
            </div>
            <button onClick={() => setSidebarOpen(false)} className="rounded-xl border border-slate-700 p-2 text-slate-300 lg:hidden">
              <FiMenu size={18} />
            </button>
          </div>

          <div className="mt-8 rounded-2xl border border-slate-800 bg-slate-900/80 p-4">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-blue-600 text-lg font-semibold text-white">
                {user?.name?.charAt(0)?.toUpperCase() || "A"}
              </div>
              <div>
                <p className="font-semibold text-white">{user?.name || "Admin"}</p>
                <p className="text-sm text-slate-400">{user?.email || "admin@example.com"}</p>
              </div>
            </div>
          </div>

          <nav className="mt-8 space-y-2">
            {navigation.map((item) => {
              const Icon = item.icon;
              return (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.to === "/admin"}
                  onClick={() => setSidebarOpen(false)}
                  className={({ isActive }) => `flex items-center gap-3 rounded-2xl px-4 py-3 text-sm font-medium transition ${isActive ? "bg-blue-600 text-white" : "text-slate-300 hover:bg-slate-800 hover:text-white"}`}
                >
                  <Icon size={18} />
                  {item.label}
                </NavLink>
              );
            })}
          </nav>

          <div className="mt-8 rounded-2xl border border-slate-800 bg-slate-900/70 p-4">
            <div className="flex items-center gap-2 text-slate-300">
              <FiBarChart2 size={18} />
              <span className="text-sm font-medium">Marketplace control center</span>
            </div>
            <p className="mt-2 text-sm text-slate-400">Review approvals, manage catalogs, and oversee all orders from one place.</p>
          </div>

          <button onClick={handleLogout} className="mt-8 flex w-full items-center justify-center gap-2 rounded-2xl border border-slate-800 px-4 py-3 text-sm font-semibold text-slate-300 transition hover:bg-slate-800 hover:text-white">
            <FiLogOut size={18} />
            Logout
          </button>
        </aside>

        <div className="flex-1 lg:ml-72">
          <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/80 px-4 py-4 backdrop-blur sm:px-6 lg:px-8">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.2em] text-blue-600">Administration</p>
                <h1 className="text-xl font-semibold text-slate-900">Monitor the marketplace</h1>
              </div>
              <div className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-slate-50 px-3 py-2">
                <FiBarChart2 className="text-blue-600" />
                <span className="text-sm font-semibold text-slate-700">{user?.role || "admin"}</span>
              </div>
            </div>
          </header>

          <main className="px-4 py-6 sm:px-6 lg:px-8">
            <Outlet />
          </main>
        </div>
      </div>
    </div>
  );
};

export default AdminLayout;
