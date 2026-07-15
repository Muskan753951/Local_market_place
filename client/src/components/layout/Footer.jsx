const Footer = () => {
  return (
    <footer className="mt-24 border-t border-slate-200 bg-slate-950 text-slate-300">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr_0.8fr_0.9fr]">
          <div>
            <h2 className="text-2xl font-semibold text-white">LocalMart</h2>
            <p className="mt-4 max-w-md text-sm leading-7 text-slate-400">
              Discover trusted local stores, shop smarter every day, and enjoy a polished marketplace experience built for modern buyers.
            </p>
          </div>

          <div>
            <h3 className="mb-4 font-semibold text-white">Company</h3>
            <ul className="space-y-2 text-sm text-slate-400">
              <li className="transition hover:text-white">About</li>
              <li className="transition hover:text-white">Stores</li>
              <li className="transition hover:text-white">Products</li>
              <li className="transition hover:text-white">Contact</li>
            </ul>
          </div>

          <div>
            <h3 className="mb-4 font-semibold text-white">Support</h3>
            <ul className="space-y-2 text-sm text-slate-400">
              <li className="transition hover:text-white">Help Center</li>
              <li className="transition hover:text-white">Privacy Policy</li>
              <li className="transition hover:text-white">Terms</li>
            </ul>
          </div>

          <div>
            <h3 className="mb-4 font-semibold text-white">Contact</h3>
            <p className="text-sm text-slate-400">📍 Agra, India</p>
            <p className="mt-2 text-sm text-slate-400">✉ support@localmart.com</p>
          </div>
        </div>

        <div className="mt-10 border-t border-slate-800 pt-6 text-center text-sm text-slate-500">
          © 2026 LocalMart. All Rights Reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;