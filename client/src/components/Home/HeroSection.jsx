import { motion } from "framer-motion";
import {
  FiArrowRight,
  FiCheckCircle,
  FiStar,
  FiShoppingBag,
} from "react-icons/fi";

import HeroStats from "./HeroStats";

import { Link } from "react-router-dom";
import heroImage from "../../assets/hero.png";

const HeroSection = () => {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-slate-50 via-blue-50 to-cyan-50">

      {/* Background Blur */}

      <div className="absolute -top-44 -left-44 h-[500px] w-[500px] rounded-full bg-blue-300/20 blur-[140px]" />

      <div className="absolute bottom-0 right-0 h-[500px] w-[500px] rounded-full bg-cyan-300/20 blur-[140px]" />

      <div className="relative max-w-7xl mx-auto px-6 min-h-screen pb-24 flex items-center">

        <div className="grid lg:grid-cols-2 gap-28 items-center w-full">

          {/* LEFT */}

          <motion.div
            initial={{ opacity: 0, x: -70 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: .8 }}
          >

            <div className="inline-flex items-center gap-2 bg-blue-100 text-blue-700 px-4 py-2 rounded-full font-medium">

              <FiStar />

              Trusted By 50K+ Customers

            </div>

            <h1 className="mt-8 text-6xl xl:text-7xl font-extrabold text-slate-900 leading-tight">

              Shop Smart

              <br />

              With Local

              <span className="text-blue-600">

                {" "}Businesses

              </span>

            </h1>

            <p className="mt-8 text-xl leading-9 text-slate-600 max-w-lg">

              Buy fresh groceries, fashion, electronics,
              pharmacy products and daily essentials from
              verified nearby stores.

            </p>

            <div className="mt-10 space-y-3">

              <div className="flex items-center gap-3">

                <FiCheckCircle className="text-green-500"/>

                Same Day Delivery

              </div>

              <div className="flex items-center gap-3">

                <FiCheckCircle className="text-green-500"/>

                Secure Payments

              </div>

              <div className="flex items-center gap-3">

                <FiCheckCircle className="text-green-500"/>

                Verified Sellers

              </div>

            </div>

            <div className="flex gap-5 mt-12">

              <Link 
                to="/products" 
                className="bg-blue-600 hover:bg-blue-700 transition text-white px-8 py-4 rounded-2xl text-lg font-semibold shadow-xl flex items-center justify-center hover:scale-[1.02] active:scale-[0.98]"
                style={{ color: "#ffffff" }}
              >
                Shop Now
              </Link>

              <Link 
                to="/stores" 
                className="border-2 border-blue-600 hover:bg-blue-50 transition px-8 py-4 rounded-2xl text-lg font-semibold flex items-center justify-center gap-2 hover:scale-[1.02] active:scale-[0.98]"
                style={{ color: "#2563eb", borderColor: "#2563eb" }}
              >
                Explore
                <FiArrowRight/>
              </Link>

            </div>

            <HeroStats/>

          </motion.div>

          {/* RIGHT */}

          <motion.div
            initial={{ opacity:0, y:70 }}
            animate={{ opacity:1, y:0 }}
            transition={{ duration:1 }}
            className="relative hidden lg:block"
          >

            <img
              src={heroImage}
              alt="Local Marketplace Shopping"
              className="w-[100%] max-w-[500px] mx-auto filter drop-shadow-xl"
            />

            {/* Floating Card */}

            <div className="absolute top-8 left-0 bg-white rounded-2xl shadow-xl p-5">

              <FiShoppingBag
                className="text-blue-600 text-3xl"
              />

              <h2 className="mt-3 font-bold">

                2500+

              </h2>

              <p className="text-sm text-slate-500">

                Daily Orders

              </p>

            </div>

            <div className="absolute bottom-10 right-0 bg-white rounded-2xl shadow-xl p-5">

              ⭐⭐⭐⭐⭐

              <h2 className="mt-2 font-bold">

                4.9 Rating

              </h2>

            </div>

          </motion.div>

        </div>

      </div>

    </section>
  );
};

export default HeroSection;