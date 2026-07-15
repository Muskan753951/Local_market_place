import { useEffect, useMemo, useState } from "react";
import toast from "react-hot-toast";
import { FiSearch } from "react-icons/fi";

import { getAllVendors } from "../../services/adminService";
import LoadingState from "../../components/common/LoadingState";

const ManageUsers = () => {
  const [vendors, setVendors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");

  useEffect(() => {
    const loadVendors = async () => {
      try {
        setLoading(true);
        const data = await getAllVendors();
        setVendors(data.vendors || []);
      } catch (err) {
        toast.error(err.response?.data?.message || "Unable to load users");
      } finally {
        setLoading(false);
      }
    };

    loadVendors();
  }, []);

  const filteredVendors = useMemo(() => {
    const query = search.trim().toLowerCase();
    return vendors.filter((vendor) => !query || [vendor.name, vendor.email, vendor.phone].filter(Boolean).join(" ").toLowerCase().includes(query));
  }, [vendors, search]);

  if (loading) {
    return <LoadingState message="Loading user accounts..." />;
  }

  return (
    <section className="space-y-6">
      <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-blue-600">Manage users</p>
            <h1 className="text-3xl font-bold text-slate-900">Track vendor accounts</h1>
          </div>
          <div className="rounded-2xl bg-slate-50 px-4 py-3 text-sm text-slate-600">
            <span className="font-semibold text-slate-800">{vendors.length}</span> account{vendors.length === 1 ? "" : "s"}
          </div>
        </div>

        <div className="mt-6 flex items-center gap-3 rounded-2xl border border-slate-200 bg-slate-50 px-3 py-3 text-sm text-slate-500 lg:max-w-md">
          <FiSearch />
          <input type="text" value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search users" className="w-full bg-transparent outline-none" />
        </div>
      </div>

      <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-slate-200">
            <thead className="bg-slate-50">
              <tr>
                <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">User</th>
                <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">Contact</th>
                <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 bg-white">
              {filteredVendors.map((vendor) => (
                <tr key={vendor._id} className="hover:bg-slate-50">
                  <td className="px-4 py-4">
                    <p className="font-semibold text-slate-900">{vendor.name}</p>
                    <p className="text-sm text-slate-500">{vendor.role || "vendor"}</p>
                  </td>
                  <td className="px-4 py-4 text-sm text-slate-600">
                    <p>{vendor.email}</p>
                    <p>{vendor.phone || "No phone provided"}</p>
                  </td>
                  <td className="px-4 py-4">
                    <span className={`rounded-full px-3 py-1 text-sm font-semibold ${vendor.isApproved ? "bg-emerald-50 text-emerald-700" : "bg-amber-50 text-amber-700"}`}>{vendor.isApproved ? "Approved" : "Pending"}</span>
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

export default ManageUsers;
