import { useEffect, useState } from "react";
import { FiGrid, FiShoppingBag, FiTv, FiTag, FiHome, FiAward, FiLoader } from "react-icons/fi";

import { getCategories } from "../../services/categoryService";

const CategorySection = () => {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadCategories();
  }, []);

  const loadCategories = async () => {
    try {
      const data = await getCategories();
      setCategories(data.categories || []);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  const getCategoryIcon = (categoryName) => {
    const name = categoryName.toLowerCase();
    if (name.includes("grocery") || name.includes("staple")) return <FiShoppingBag size={20} />;
    if (name.includes("electronic") || name.includes("appliance")) return <FiTv size={20} />;
    if (name.includes("fashion") || name.includes("apparel") || name.includes("clothing")) return <FiTag size={20} />;
    if (name.includes("furniture") || name.includes("decor") || name.includes("home")) return <FiHome size={20} />;
    if (name.includes("sport") || name.includes("fitness")) return <FiAward size={20} />;
    return <FiGrid size={20} />;
  };

  const getCategoryImage = (categoryName) => {
    const name = categoryName.toLowerCase();
    if (name.includes("grocery") || name.includes("staple")) {
      return "https://images.unsplash.com/photo-1542838132-92c53300491e?w=600&auto=format&fit=crop&q=60";
    }
    if (name.includes("electronic") || name.includes("appliance")) {
      return "https://images.unsplash.com/photo-1498049794561-7780e7231661?w=600&auto=format&fit=crop&q=60";
    }
    if (name.includes("fashion") || name.includes("apparel") || name.includes("clothing")) {
      return "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=600&auto=format&fit=crop&q=60";
    }
    if (name.includes("furniture") || name.includes("decor") || name.includes("home")) {
      return "https://images.unsplash.com/photo-1524758631624-e2822e304c36?w=600&auto=format&fit=crop&q=60";
    }
    if (name.includes("sport") || name.includes("fitness")) {
      return "https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=600&auto=format&fit=crop&q=60";
    }
    return "https://images.unsplash.com/photo-1542838132-92c53300491e?w=600&auto=format&fit=crop&q=60";
  };

  if (loading) {
    return (
      <section className="bg-white py-20">
        <div className="mx-auto flex max-w-7xl items-center justify-center px-6">
          <div className="glass-card rounded-[28px] border border-slate-200 px-8 py-10 text-center shadow-sm">
            <FiLoader className="mx-auto animate-spin text-2xl text-blue-600" />
            <h2 className="mt-4 text-2xl font-semibold text-slate-900">Loading categories...</h2>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="bg-white py-20">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-14 text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-blue-600">Shop by category</p>
          <h2 className="mt-3 text-3xl font-bold text-slate-900 sm:text-4xl">Explore what matters most</h2>
          <p className="mx-auto mt-4 max-w-2xl text-base text-slate-500">Browse curated product groups and discover local favorites that fit your everyday needs.</p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
          {categories.map((category) => (
            <div key={category._id} className="soft-card group cursor-pointer overflow-hidden rounded-[28px] bg-slate-50 transition-all duration-300 hover:-translate-y-1 hover:bg-white">
              <div className="relative h-40 overflow-hidden">
                <img 
                  src={getCategoryImage(category.categoryName)} 
                  alt={category.categoryName} 
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-slate-900/10 transition group-hover:bg-slate-900/20" />
                <div className="absolute bottom-4 left-4 flex h-10 w-10 items-center justify-center rounded-full bg-white text-blue-600 shadow-md">
                  {getCategoryIcon(category.categoryName)}
                </div>
              </div>
              <div className="p-5 text-left">
                <h3 className="text-lg font-bold text-slate-800">{category.categoryName}</h3>
                <p className="mt-2 line-clamp-2 text-sm text-slate-500 leading-relaxed">{category.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CategorySection;