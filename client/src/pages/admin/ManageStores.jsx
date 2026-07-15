import { useEffect, useMemo, useState } from "react";
import toast from "react-hot-toast";
import { FiSearch } from "react-icons/fi";

import { disableStore, enableStore, getAdminStores } from "../../services/adminService";
import LoadingState from "../../components/common/LoadingState";

const ManageStores = () => {
  const [stores, setStores] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");

  const loadStores = async () => {
    try {
      setLoading(true);
      const data = await getAdminStores();
      setStores(data.stores || []);
    } catch (err) {
      toast.error(err.response?.data?.message || "Unable to load stores");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadStores();
  }, []);

  const filteredStores = useMemo(() => {
    const query = search.trim().toLowerCase();

    return stores.filter((store) => {
      const matchesStatus = statusFilter === "all" || (statusFilter === "enabled" ? store.isEnabled : !store.isEnabled);
      const matchesSearch = !query || [store.storeName, store.vendor?.name, store.city, store.state].filter(Boolean).join(" ").toLowerCase().includes(query);
      return matchesStatus && matchesSearch;
    });
  }, [stores, search, statusFilter]);

  const handleToggle = async (storeId, isEnabled) => {
    try {
      if (isEnabled) {
        await disableStore(storeId);
        toast.success("Store disabled");
      } else {
        await enableStore(storeId);
        toast.success("Store enabled");
      }
      loadStores();
    } catch (err) {
      toast.error(err.response?.data?.message || "Unable to update store status");
    }
  };

  if (loading) {
    return <LoadingState message="Loading stores..." />;
  }

  return (
    <section className="space-y-6">
      <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-blue-600">Manage stores</p>
            <h1 className="text-3xl font-bold text-slate-900">Approve or suspend stores</h1>
          </div>
          <div className="rounded-2xl bg-slate-50 px-4 py-3 text-sm text-slate-600">
            <span className="font-semibold text-slate-800">{stores.length}</span> store{stores.length === 1 ? "" : "s"}
          </div>
        </div>

        <div className="mt-6 flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-slate-50 px-3 py-3 text-sm text-slate-500 lg:min-w-[320px]">
            <FiSearch />
            <input type="text" value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search by store or owner" className="w-full bg-transparent outline-none" />
          </div>
          <select value={statusFilter} onChange={(event) => setStatusFilter(event.target.value)} className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none focus:border-blue-500 lg:min-w-[220px]">
            <option value="all">All stores</option>
            <option value="enabled">Enabled</option>
            <option value="disabled">Disabled</option>
          </select>
        </div>
      </div>

      <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-slate-200">
            <thead className="bg-slate-50">
              <tr>
                <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">Store</th>
                <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">Owner</th>
                <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">Location</th>
                <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">Status</th>
                <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 bg-white">
              {filteredStores.map((store) => (
                <tr key={store._id} className="hover:bg-slate-50">
                  <td className="px-4 py-4">
                    <p className="font-semibold text-slate-900">{store.storeName}</p>
                    <p className="text-sm text-slate-500">{store.storeCategory?.categoryName || "Category"}</p>
                  </td>
                  <td className="px-4 py-4 text-sm text-slate-600">{store.vendor?.name || "Vendor"}</td>
                  <td className="px-4 py-4 text-sm text-slate-600">{store.city}, {store.state}</td>
                  <td className="px-4 py-4">
                    <span className={`rounded-full px-3 py-1 text-sm font-semibold ${store.isEnabled ? "bg-emerald-50 text-emerald-700" : "bg-amber-50 text-amber-700"}`}>{store.isEnabled ? "Enabled" : "Disabled"}</span>
                  </td>
                  <td className="px-4 py-4">
                    <button type="button" onClick={() => handleToggle(store._id, store.isEnabled)} className={`rounded-full px-3 py-2 text-sm font-semibold text-white transition ${store.isEnabled ? "bg-rose-600 hover:bg-rose-700" : "bg-emerald-600 hover:bg-emerald-700"}`}>
                      {store.isEnabled ? "Disable" : "Enable"}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
};

export default ManageStores;
