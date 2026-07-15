import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { FiUser, FiMail, FiLock, FiPhone, FiEye, FiEyeOff, FiArrowRight } from "react-icons/fi";

import { registerUser } from "../../services/authService";

const Register = () => {
  const navigate = useNavigate();

  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState({});

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
    role: "customer",
  });

  const validate = () => {
    const nextErrors = {};

    if (!formData.name.trim()) {
      nextErrors.name = "Name is required.";
    } else if (formData.name.trim().length < 2) {
      nextErrors.name = "Name should be at least 2 characters.";
    }

    if (!formData.email.trim()) {
      nextErrors.email = "Email is required.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      nextErrors.email = "Please enter a valid email.";
    }

    if (!formData.phone.trim()) {
      nextErrors.phone = "Phone number is required.";
    } else if (!/^[0-9]{10}$/.test(formData.phone)) {
      nextErrors.phone = "Phone number must be 10 digits.";
    }

    if (!formData.password) {
      nextErrors.password = "Password is required.";
    } else if (!/^(?=.*[A-Za-z])(?=.*\d).{6,}$/.test(formData.password)) {
      nextErrors.password = "Password should be at least 6 characters and contain both letters and numbers.";
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: "" }));
  };

  const submitHandler = async (e) => {
    e.preventDefault();

    if (!validate()) return;

    try {
      setLoading(true);
      const data = await registerUser({
        ...formData,
        name: formData.name.trim(),
        email: formData.email.trim(),
        phone: formData.phone.trim(),
      });

      toast.success(data.message || "Account created successfully");
      navigate("/login");
    } catch (error) {
      toast.error(error.response?.data?.message || "Registration failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-100 via-blue-50 to-cyan-50 px-4 py-8 sm:px-6 lg:px-8">
      <div className="mx-auto flex min-h-[calc(100vh-4rem)] max-w-6xl flex-col overflow-hidden rounded-[32px] bg-white shadow-2xl lg:flex-row">
        <div className="flex flex-1 flex-col justify-center bg-gradient-to-br from-blue-600 to-cyan-500 p-8 text-white sm:p-10 lg:p-12">
          <div className="max-w-md">
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-blue-100">Create account</p>
            <h1 className="mt-4 text-3xl font-bold sm:text-4xl">Join Local Marketplace and start selling or shopping locally</h1>
            <p className="mt-4 text-sm leading-7 text-blue-50 sm:text-base">
              Build your account in seconds and access tailored customer or vendor features instantly.
            </p>
          </div>
        </div>

        <div className="flex flex-1 items-center justify-center p-6 sm:p-8 lg:p-10">
          <div className="w-full max-w-md">
            <div className="mb-8 text-center lg:text-left">
              <h2 className="text-3xl font-bold text-slate-900">Register</h2>
              <p className="mt-2 text-sm text-slate-500">Fill out a few details to get started.</p>
            </div>

            <form onSubmit={submitHandler} className="space-y-5">
              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-700">Full name</label>
                <div className={`flex items-center rounded-2xl border bg-slate-50 px-4 py-3 transition ${errors.name ? "border-red-400" : "border-slate-200 focus-within:border-blue-500"}`}>
                  <FiUser className="mr-3 text-slate-400" />
                  <input type="text" name="name" placeholder="Enter your name" value={formData.name} onChange={handleChange} className="w-full bg-transparent text-sm outline-none" />
                </div>
                {errors.name && <p className="mt-2 text-sm text-red-500">{errors.name}</p>}
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-700">Email address</label>
                <div className={`flex items-center rounded-2xl border bg-slate-50 px-4 py-3 transition ${errors.email ? "border-red-400" : "border-slate-200 focus-within:border-blue-500"}`}>
                  <FiMail className="mr-3 text-slate-400" />
                  <input type="email" name="email" placeholder="you@example.com" value={formData.email} onChange={handleChange} className="w-full bg-transparent text-sm outline-none" />
                </div>
                {errors.email && <p className="mt-2 text-sm text-red-500">{errors.email}</p>}
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-700">Phone number</label>
                <div className={`flex items-center rounded-2xl border bg-slate-50 px-4 py-3 transition ${errors.phone ? "border-red-400" : "border-slate-200 focus-within:border-blue-500"}`}>
                  <FiPhone className="mr-3 text-slate-400" />
                  <input type="tel" name="phone" placeholder="9876543210" value={formData.phone} onChange={handleChange} className="w-full bg-transparent text-sm outline-none" />
                </div>
                {errors.phone && <p className="mt-2 text-sm text-red-500">{errors.phone}</p>}
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-700">Password</label>
                <div className={`flex items-center rounded-2xl border bg-slate-50 px-4 py-3 transition ${errors.password ? "border-red-400" : "border-slate-200 focus-within:border-blue-500"}`}>
                  <FiLock className="mr-3 text-slate-400" />
                  <input type={showPassword ? "text" : "password"} name="password" placeholder="Create a password" value={formData.password} onChange={handleChange} className="w-full bg-transparent text-sm outline-none" />
                  <button type="button" onClick={() => setShowPassword((prev) => !prev)} className="ml-2 text-slate-400 transition hover:text-slate-600" aria-label={showPassword ? "Hide password" : "Show password"}>
                    {showPassword ? <FiEyeOff /> : <FiEye />}
                  </button>
                </div>
                {errors.password && <p className="mt-2 text-sm text-red-500">{errors.password}</p>}
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-700">I want to join as</label>
                <select name="role" className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none focus:border-blue-500" value={formData.role} onChange={handleChange}>
                  <option value="customer">Customer</option>
                  <option value="vendor">Vendor</option>
                </select>
              </div>

              <button type="submit" disabled={loading} className="flex w-full items-center justify-center gap-2 rounded-2xl bg-blue-600 px-5 py-3.5 font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-70">
                {loading ? "Creating account..." : "Create account"}
                <FiArrowRight />
              </button>
            </form>

            <p className="mt-8 text-center text-sm text-slate-500">
              Already have an account?
              <Link to="/login" className="ml-2 font-semibold text-blue-600 transition hover:text-blue-700">
                Sign in
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Register;