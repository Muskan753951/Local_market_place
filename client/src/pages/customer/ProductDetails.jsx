import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import toast from "react-hot-toast";
import { FiArrowLeft, FiMinus, FiPlus, FiShoppingCart, FiTruck, FiRotateCcw } from "react-icons/fi";

import { useAuth } from "../../context/AuthContext";
import { useCart } from "../../context/CartContext";
import { getProductById } from "../../services/productService";
import { getProductFallback } from "../../utils/imageHelper";
import LoadingState from "../../components/common/LoadingState";
import EmptyState from "../../components/common/EmptyState";

const ProductDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const { addToCart } = useCart();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [quantity, setQuantity] = useState(1);
  const [adding, setAdding] = useState(false);

  useEffect(() => {
    const loadProduct = async () => {
      try {
        setLoading(true);
        setError("");
        const data = await getProductById(id);
        setProduct(data.product || null);
      } catch (err) {
        setError(err.response?.data?.message || "Unable to load product details.");
      } finally {
        setLoading(false);
      }
    };

    if (id) {
      loadProduct();
    }
  }, [id]);

  const handleAddToCart = async () => {
    if (!user) {
      toast.error("Please log in to add items to your cart");
      navigate("/login");
      return;
    }

    try {
      setAdding(true);
      await addToCart(product._id, quantity);
      toast.success("Product added to cart");
    } catch (err) {
      toast.error(err.response?.data?.message || "Unable to add item");
    } finally {
      setAdding(false);
    }
  };

  if (loading) {
    return <LoadingState message="Loading product details..." />;
  }

  if (error || !product) {
    return (
      <div className="min-h-screen bg-slate-50 px-6 py-16">
        <div className="mx-auto max-w-5xl">
          <EmptyState
            title="Product unavailable"
            description={error || "This product is not available right now."}
            action={
              <Link to="/products" className="inline-flex items-center rounded-full bg-blue-600 px-5 py-3 text-white">
                Browse products
              </Link>
            }
          />
        </div>
      </div>
    );
  }

  const imageUrl = product.image
    ? `http://https://local-market-place-dos0.onrender.com/uploads/${product.image}`
    : getProductFallback(product);

  const handleImageError = (e) => {
    e.target.onerror = null;
    e.target.src = getProductFallback(product);
  };

  const inStock = product.stock > 0;

  return (
    <section className="min-h-screen bg-slate-50 px-4 py-14 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <Link to="/products" className="inline-flex items-center gap-2 text-sm font-semibold text-blue-600">
          <FiArrowLeft /> Back to products
        </Link>

        <div className="mt-8 grid gap-10 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="overflow-hidden rounded-3xl bg-white p-4 shadow-lg">
            <img
              src={imageUrl}
              alt={product.productName}
              onError={handleImageError}
              className="h-[420px] w-full rounded-2xl object-cover"
            />
          </div>

          <div className="rounded-3xl bg-white p-8 shadow-lg">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-blue-600">
              {product.category?.categoryName || "Category"}
            </p>
            <h1 className="mt-3 text-3xl font-bold text-slate-900">{product.productName}</h1>
            <p className="mt-4 text-lg leading-8 text-slate-600">{product.description}</p>

            <div className="mt-8 flex items-end justify-between rounded-2xl bg-slate-50 p-5">
              <div>
                <p className="text-sm text-slate-500">Price</p>
                <p className="text-3xl font-bold text-blue-600">₹{product.price}</p>
              </div>
              <div className="text-right">
                <p className="text-sm text-slate-500">Stock</p>
                <p className={`text-lg font-semibold ${inStock ? "text-emerald-600" : "text-rose-600"}`}>
                  {inStock ? `${product.stock} available` : "Out of stock"}
                </p>
              </div>
            </div>

            <div className="mt-8 flex items-center gap-4">
              <p className="text-sm font-semibold text-slate-700">Quantity</p>
              <div className="flex items-center rounded-full border border-slate-200 p-1">
                <button
                  type="button"
                  onClick={() => setQuantity((prev) => Math.max(1, prev - 1))}
                  disabled={!inStock || quantity === 1}
                  className="rounded-full p-2 text-slate-600 hover:bg-slate-100"
                >
                  <FiMinus />
                </button>
                <span className="w-10 text-center font-semibold">{quantity}</span>
                <button
                  type="button"
                  onClick={() => setQuantity((prev) => Math.min(product.stock, prev + 1))}
                  disabled={!inStock || quantity >= product.stock}
                  className="rounded-full p-2 text-slate-600 hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-40"
                >
                  <FiPlus />
                </button>
              </div>
            </div>

            <button
              type="button"
              onClick={handleAddToCart}
              disabled={adding || !inStock}
              className="mt-8 flex w-full items-center justify-center gap-3 rounded-2xl bg-blue-600 px-5 py-4 font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-70"
            >
              <FiShoppingCart /> {adding ? "Adding..." : inStock ? "Add to cart" : "Out of stock"}
            </button>

            <div className="mt-8 grid gap-3 sm:grid-cols-2">
              <div className="flex items-center gap-3 rounded-2xl border border-slate-200 p-4">
                <FiTruck className="text-blue-600" />
                <div>
                  <p className="font-semibold text-slate-800">Fast delivery</p>
                  <p className="text-sm text-slate-500">Reliable local shipping</p>
                </div>
              </div>
              <div className="flex items-center gap-3 rounded-2xl border border-slate-200 p-4">
                <FiRotateCcw className="text-blue-600" />
                <div>
                  <p className="font-semibold text-slate-800">Easy returns</p>
                  <p className="text-sm text-slate-500">{product.returnEligible ? "Return eligible" : "Check policy"}</p>
                </div>
              </div>
            </div>

            <div className="mt-8 border-t border-slate-200 pt-6">
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-500">Sold by</p>
              {product.store?._id ? (
                <Link to={`/store/${product.store._id}`} className="mt-2 inline-block text-lg font-semibold text-slate-800 transition hover:text-blue-600">
                  {product.store.storeName}
                </Link>
              ) : (
                <p className="mt-2 text-lg font-semibold text-slate-800">Local store</p>
              )}
              <p className="text-sm text-slate-500">{product.vendor?.name || "Verified vendor"}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProductDetails;
