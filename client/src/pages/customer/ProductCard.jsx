import { Link, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { FiHeart, FiShoppingCart, FiStar } from "react-icons/fi";
import { getProductFallback } from "../../utils/imageHelper";

import { useAuth } from "../../context/AuthContext";
import { useCart } from "../../context/CartContext";

const ProductCard = ({ product }) => {
  const { user } = useAuth();
  const { addToCart } = useCart();
  const navigate = useNavigate();

  const imageUrl = product.image
    ? `http://localhost:5000/uploads/${product.image}`
    : getProductFallback(product);

  const handleImageError = (e) => {
    e.target.onerror = null; // Prevent infinite loop
    e.target.src = getProductFallback(product);
  };

  const handleAddToCart = async () => {
    if (!user) {
      toast.error("Please log in to add items");
      navigate("/login");
      return;
    }

    try {
      await addToCart(product._id, 1);
      toast.success("Added to cart");
    } catch (error) {
      toast.error(error.response?.data?.message || "Unable to add item");
    }
  };

  return (
    <div className="group overflow-hidden rounded-[28px] border border-slate-200 bg-white/90 shadow-[0_12px_40px_rgba(15,23,42,0.08)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_20px_60px_rgba(15,23,42,0.12)]">
      <div className="relative overflow-hidden">
        <img 
          src={imageUrl} 
          alt={product.productName} 
          onError={handleImageError}
          className="h-64 w-full object-cover transition duration-500 group-hover:scale-110" 
        />
        <button type="button" className="absolute right-4 top-4 rounded-full bg-white p-2.5 shadow transition hover:bg-rose-500 hover:text-white">
          <FiHeart size={18} />
        </button>
      </div>

      <div className="p-5">
        <p className="text-sm font-semibold text-blue-600">{product.category?.categoryName || "Category"}</p>
        <h2 className="mt-2 line-clamp-1 text-xl font-semibold text-slate-800">{product.productName}</h2>
        <p className="mt-2 line-clamp-2 text-sm text-slate-500">{product.description}</p>

        <div className="mt-5 flex items-center justify-between">
          <span className="text-2xl font-bold text-blue-600">₹{product.price}</span>
          <div className="flex items-center gap-1 text-sm font-semibold text-amber-500">
            <FiStar />
            <span>4.8</span>
          </div>
        </div>

        <div className="mt-4 text-sm text-slate-500">
          Store:
          <span className="ml-1 font-semibold text-slate-700">{product.store?.storeName || "N/A"}</span>
        </div>

        <div className="mt-6 flex gap-3">
          <Link to={`/product/${product._id}`} className="flex-1 rounded-2xl border border-blue-600 py-3 text-center text-sm font-semibold text-blue-600 transition hover:bg-blue-50">
            View
          </Link>
          <button type="button" onClick={handleAddToCart} className="flex flex-1 items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-blue-600 to-cyan-500 py-3 text-sm font-semibold text-white transition hover:brightness-110">
            <FiShoppingCart /> Add
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
