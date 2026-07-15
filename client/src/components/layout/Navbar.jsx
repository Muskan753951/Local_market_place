
import { motion } from "framer-motion";
import { useState } from "react";
import { useAuth } from "../../context/AuthContext";
import { useCart } from "../../context/CartContext";
import { Link, useNavigate } from "react-router-dom";

import {
  FiSearch,
  FiShoppingCart,
  FiUser,
  FiMenu,
  FiX,
} from "react-icons/fi";

const Navbar = () => {
  const { user, logout } = useAuth();
  const { cartCount } = useCart();
  const navigate = useNavigate();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navLinks = [
    { to: "/", label: "Home" },
    { to: "/stores", label: "Stores" },
    { to: "/products", label: "Products" },
    ...(user?.role === "vendor" ? [{ to: "/vendor", label: "Vendor" }] : []),
    ...(user?.role === "admin" ? [{ to: "/admin", label: "Admin" }] : []),
  ];

  return (
    <motion.header
      initial={{ y: -80 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
      className="sticky top-0 z-50 border-b border-slate-200/80 bg-white/90 backdrop-blur-xl shadow-sm"
    >
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link to="/" className="flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-600 via-cyan-500 to-sky-400 text-lg font-bold text-white shadow-lg shadow-blue-600/20">
            LM
          </div>
          <div>
            <h1 className="text-lg font-semibold text-slate-900 sm:text-xl">LocalMart</h1>
            <p className="text-[11px] uppercase tracking-[0.3em] text-slate-500">Shop Nearby</p>
          </div>
        </Link>

        <nav className="hidden items-center gap-7 font-medium text-slate-700 lg:flex">
          {navLinks.map((link) => (
            <Link key={link.to} to={link.to} className="transition hover:text-blue-600">
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="hidden w-[320px] items-center overflow-hidden rounded-full border border-slate-200 bg-slate-50 xl:flex">
          <input
            type="text"
            placeholder="Search products..."
            className="flex-1 bg-transparent px-4 py-3 text-sm outline-none"
          />
          <button className="bg-gradient-to-r from-blue-600 to-cyan-500 px-4 py-3 text-white transition hover:brightness-110">
            <FiSearch size={18} />
          </button>
        </div>

        <div className="flex items-center gap-3 sm:gap-4">
          {user ? (
            <>
              <Link to="/cart" className="relative rounded-full border border-slate-200 bg-white p-2.5 text-slate-700 shadow-sm transition hover:border-blue-300 hover:text-blue-600">
                <FiShoppingCart size={20} />
                {cartCount > 0 && (
                  <span className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-rose-500 text-[10px] font-semibold text-white">
                    {cartCount}
                  </span>
                )}
              </Link>
              <Link to="/orders" className="hidden text-sm font-semibold text-slate-700 transition hover:text-blue-600 md:block">
                Orders
              </Link>
              <Link to="/profile" className="hidden text-sm font-semibold text-slate-700 transition hover:text-blue-600 md:block">
                Profile
              </Link>
              <div className="hidden items-center gap-3 md:flex">
                <span className="text-sm font-semibold text-slate-700">Hi, {user.name}</span>
                <button onClick={() => { logout(); navigate("/login"); }} className="rounded-full bg-rose-500 px-4 py-2 text-sm font-semibold text-white transition hover:bg-rose-600">
                  Logout
                </button>
              </div>
            </>
          ) : (
            <Link to="/login" className="hidden items-center gap-2 rounded-full bg-gradient-to-r from-blue-600 to-cyan-500 px-4 py-2.5 text-sm font-semibold text-white shadow-lg shadow-blue-600/20 transition hover:brightness-110 sm:flex">
              <FiUser size={16} />
              Login
            </Link>
          )}

          <button onClick={() => setIsMobileMenuOpen((prev) => !prev)} className="inline-flex rounded-full border border-slate-200 bg-white p-2.5 text-slate-700 shadow-sm lg:hidden">
            {isMobileMenuOpen ? <FiX size={20} /> : <FiMenu size={20} />}
          </button>
        </div>
      </div>

      {isMobileMenuOpen && (
        <div className="border-t border-slate-200 bg-white/95 px-4 py-4 shadow-sm lg:hidden sm:px-6">
          <div className="flex flex-col gap-3">
            {navLinks.map((link) => (
              <Link key={link.to} to={link.to} className="rounded-2xl px-3 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 hover:text-blue-600" onClick={() => setIsMobileMenuOpen(false)}>
                {link.label}
              </Link>
            ))}
            {user ? (
              <>
                <Link to="/orders" className="rounded-2xl px-3 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 hover:text-blue-600" onClick={() => setIsMobileMenuOpen(false)}>
                  Orders
                </Link>
                <Link to="/profile" className="rounded-2xl px-3 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 hover:text-blue-600" onClick={() => setIsMobileMenuOpen(false)}>
                  Profile
                </Link>
                <button onClick={() => { logout(); navigate("/login"); setIsMobileMenuOpen(false); }} className="rounded-2xl bg-rose-500 px-3 py-2 text-left text-sm font-semibold text-white">
                  Logout
                </button>
              </>
            ) : (
              <Link to="/login" className="rounded-2xl bg-gradient-to-r from-blue-600 to-cyan-500 px-3 py-2 text-center text-sm font-semibold text-white" onClick={() => setIsMobileMenuOpen(false)}>
                Login
              </Link>
            )}
          </div>
        </div>
      )}
    </motion.header>
  );
};

export default Navbar;