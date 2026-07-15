import { Link } from "react-router-dom";
import { FiArrowLeft, FiCompass } from "react-icons/fi";

const NotFound = () => {
  return (
    <div className="flex min-h-screen items-center justify-center bg-transparent px-4 py-10 sm:px-6 lg:px-8">
      <div className="glass-card w-full max-w-4xl overflow-hidden rounded-[36px] border border-slate-200 shadow-xl">
        <div className="grid gap-0 lg:grid-cols-[1.05fr_0.95fr]">
          <div className="bg-gradient-to-br from-blue-600 via-cyan-600 to-sky-500 p-8 text-white sm:p-10 lg:p-14">
            <div className="inline-flex rounded-full bg-white/15 p-3 backdrop-blur">
              <FiCompass className="text-2xl" />
            </div>
            <h1 className="mt-6 text-4xl font-bold sm:text-5xl">Page not found</h1>
            <p className="mt-4 max-w-lg text-sm leading-7 text-blue-50 sm:text-base">
              The page you are looking for may have moved, been removed, or never existed. Let’s get you back to the marketplace.
            </p>
            <Link to="/" className="mt-8 inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 font-semibold text-blue-700 transition hover:bg-slate-100">
              <FiArrowLeft />
              Take me home
            </Link>
          </div>

          <div className="flex flex-col justify-center bg-white p-8 sm:p-10 lg:p-14">
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-blue-600">404</p>
            <h2 className="mt-3 text-3xl font-bold text-slate-900">Oops, this route is empty.</h2>
            <p className="mt-4 text-base leading-7 text-slate-500">
              Explore featured products, browse the catalog, or head back to the home page to continue shopping.
            </p>
            <div className="mt-8 rounded-[24px] border border-slate-200 bg-slate-50 p-5">
              <p className="text-sm font-semibold text-slate-800">Popular destinations</p>
              <div className="mt-4 flex flex-wrap gap-3">
                <Link to="/products" className="rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700 transition hover:border-blue-300 hover:text-blue-600">
                  Browse products
                </Link>
                <Link to="/login" className="rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700 transition hover:border-blue-300 hover:text-blue-600">
                  Sign in
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NotFound;
