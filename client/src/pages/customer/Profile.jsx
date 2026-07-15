import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { FiUser, FiMail, FiPhone } from "react-icons/fi";

import { getProfile, updateProfile } from "../../services/profileService";
import LoadingState from "../../components/common/LoadingState";

const Profile = () => {
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [errors, setErrors] = useState({});
  const [formData, setFormData] = useState({ name: "", phone: "" });

  useEffect(() => {
    const loadProfile = async () => {
      try {
        setLoading(true);
        const data = await getProfile();
        setProfile(data.user);
        setFormData({ name: data.user?.name || "", phone: data.user?.phone || "" });
      } catch (err) {
        toast.error(err.response?.data?.message || "Unable to load profile");
      } finally {
        setLoading(false);
      }
    };

    loadProfile();
  }, []);

  const validate = () => {
    const nextErrors = {};

    if (!formData.name.trim()) {
      nextErrors.name = "Name is required.";
    } else if (formData.name.trim().length < 2) {
      nextErrors.name = "Name should be at least 2 characters.";
    }

    if (!formData.phone.trim()) {
      nextErrors.phone = "Phone number is required.";
    } else if (!/^[0-9]{10}$/.test(formData.phone)) {
      nextErrors.phone = "Phone number must be 10 digits.";
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: "" }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validate()) return;

    try {
      setSaving(true);
      const data = await updateProfile({ name: formData.name.trim(), phone: formData.phone.trim() });
      setProfile(data.user);
      toast.success("Profile updated");
    } catch (err) {
      toast.error(err.response?.data?.message || "Unable to update profile");
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return <LoadingState message="Loading profile..." />;
  }

  return (
    <section className="min-h-screen bg-slate-50 px-4 py-14 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-5xl rounded-3xl bg-white p-8 shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-blue-600">Profile</p>
            <h1 className="text-3xl font-bold text-slate-900">Manage your account</h1>
          </div>
          <div className="rounded-2xl bg-blue-50 px-4 py-3 text-sm font-semibold text-blue-700">{profile?.role || "customer"}</div>
        </div>

        <div className="mt-8 grid gap-8 lg:grid-cols-[0.8fr_1.2fr]">
          <div className="rounded-3xl bg-slate-50 p-6">
            <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-600 text-2xl font-semibold text-white">{profile?.name?.charAt(0) || "U"}</div>
            <h2 className="mt-6 text-xl font-semibold text-slate-900">{profile?.name}</h2>
            <div className="mt-4 space-y-3 text-sm text-slate-600">
              <div className="flex items-center gap-3"><FiMail /> {profile?.email}</div>
              <div className="flex items-center gap-3"><FiPhone /> {profile?.phone}</div>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="text-sm font-semibold text-slate-700">Full name</label>
              <div className={`mt-2 flex items-center rounded-2xl border px-4 py-3 ${errors.name ? "border-red-400" : "border-slate-200"}`}>
                <FiUser className="mr-3 text-slate-400" />
                <input type="text" name="name" value={formData.name} onChange={handleChange} className="w-full outline-none" />
              </div>
              {errors.name && <p className="mt-2 text-sm text-red-500">{errors.name}</p>}
            </div>

            <div>
              <label className="text-sm font-semibold text-slate-700">Phone</label>
              <div className={`mt-2 flex items-center rounded-2xl border px-4 py-3 ${errors.phone ? "border-red-400" : "border-slate-200"}`}>
                <FiPhone className="mr-3 text-slate-400" />
                <input type="text" name="phone" value={formData.phone} onChange={handleChange} className="w-full outline-none" />
              </div>
              {errors.phone && <p className="mt-2 text-sm text-red-500">{errors.phone}</p>}
            </div>

            <button type="submit" disabled={saving} className="rounded-2xl bg-blue-600 px-5 py-3 font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-70">
              {saving ? "Updating..." : "Save profile"}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Profile;
