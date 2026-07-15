import { useEffect, useMemo, useState } from "react";
import toast from "react-hot-toast";
import { FiCheckCircle, FiSearch, FiXCircle } from "react-icons/fi";

import { approveVendor, getAllVendors, rejectVendor } from "../../services/adminService";
import LoadingState from "../../components/common/LoadingState";

const VendorApproval = () => {
  const [vendors, setVendors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");

  const loadVendors = async () => {
    try {
      setLoading(true);
      const data = await getAllVendors();
      setVendors(data.vendors || []);
    } catch (err) {
      toast.error(err.response?.data?.message || "Unable to load vendors");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadVendors();
  }, []);

  const filteredVendors = useMemo(() => {
    const query = search.trim().toLowerCase();

    return vendors.filter((vendor) => {
      const matchesStatus = statusFilter === "all" || (statusFilter === "approved" ? vendor.isApproved : !vendor.isApproved);
      const matchesSearch = !query || [vendor.name, vendor.email, vendor.phone].filter(Boolean).join(" ").toLowerCase().includes(query);
      return matchesStatus && matchesSearch;
    });
  }, [vendors, search, statusFilter]);

  const handleApprove = async (vendorId) => {
    try {
      await approveVendor(vendorId);
      toast.success("Vendor approved");
      loadVendors();
    } catch (err) {
      toast.error(err.response?.data?.message || "Unable to approve vendor");
    }
  };

  const handleReject = async (vendorId) => {
    try {
      await rejectVendor(vendorId);
      toast.success("Vendor rejected");
      loadVendors();
    } catch (err) {
      toast.error(err.response?.data?.message || "Unable to reject vendor");
    }
  };

  if (loading) {
    return <LoadingState message="Loading vendor requests..." />;
  }

  return (
    <section className="space-y-6">
      <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-blue-600">Vendor approval</p>
            <h1 className="text-3xl font-bold text-slate-900">Review seller accounts</h1>
          </div>
          <div className="rounded-2xl bg-slate-50 px-4 py-3 text-sm text-slate-600">
            <span className="font-semibold text-slate-800">{vendors.length}</span> vendor{vendors.length === 1 ? "" : "s"}
          </div>
        </div>

        <div className="mt-6 flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-slate-50 px-3 py-3 text-sm text-slate-500 lg:min-w-[320px]">
            <FiSearch />
            <input type="text" value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search by name, email, or phone" className="w-full bg-transparent outline-none" />
          </div>
          <select value={statusFilter} onChange={(event) => setStatusFilter(event.target.value)} className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none focus:border-blue-500 lg:min-w-[220px]">
            <option value="all">All vendors</option>
            <option value="pending">Pending review</option>
            <option value="approved">Approved</option>
          </select>
        </div>
      </div>

      <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-slate-200">
            <thead className="bg-slate-50">
              <tr>
                <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">Vendor</th>
                <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">Contact</th>
                <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">Status</th>
                <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">Actions</th>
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
                    <span className={`rounded-full px-3 py-1 text-sm font-semibold ${vendor.isApproved ? "bg-emerald-50 text-emerald-700" : "bg-amber-50 text-amber-700"}`}>
                      {vendor.isApproved ? "Approved" : "Pending"}
                    </span>
                  </td>
                  <td className="px-4 py-4">
                    <div className="flex flex-wrap gap-2">
                      <button type="button" onClick={() => handleApprove(vendor._id)} className="inline-flex items-center gap-2 rounded-full bg-emerald-600 px-3 py-2 text-sm font-semibold text-white transition hover:bg-emerald-700">
                        <FiCheckCircle /> Approve
                      </button>
                      <button type="button" onClick={() => handleReject(vendor._id)} className="inline-flex items-center gap-2 rounded-full bg-rose-600 px-3 py-2 text-sm font-semibold text-white transition hover:bg-rose-700">
                        <FiXCircle /> Reject
                      </button>
                    </div>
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

export default VendorApproval;
