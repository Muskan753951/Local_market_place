import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

import { getCart } from "../../services/cartService";
import { placeOrder } from "../../services/orderService";
import LoadingState from "../../components/common/LoadingState";
import EmptyState from "../../components/common/EmptyState";
import { useCart } from "../../context/CartContext";
import { getProductFallback } from "../../utils/imageHelper";

const Checkout = () => {
  const navigate = useNavigate();
  const { refreshCart } = useCart();
  const [cart, setCart] = useState(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    deliveryAddress: "",
  });

  useEffect(() => {
    const loadCart = async () => {
      try {
        setLoading(true);
        const data = await getCart();
        setCart(data.cart);
      } catch (err) {
        toast.error(err.response?.data?.message || "Unable to load checkout summary");
      } finally {
        setLoading(false);
      }
    };

    loadCart();
  }, []);

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const address = formData.deliveryAddress.trim();

    if (!address) {
      toast.error("Please provide a delivery address");
      return;
    }

    if (address.length < 10) {
      toast.error("Please enter a complete delivery address");
      return;
    }

    try {
      setSubmitting(true);
      await placeOrder(address);
      await refreshCart();
      toast.success("Order placed successfully");
      navigate("/orders");
    } catch (err) {
      toast.error(err.response?.data?.message || "Unable to place order");
    } finally {
      setSubmitting(false);
    }
  };

  const subtotal = cart?.items?.reduce((sum, item) => sum + item.price * item.quantity, 0) || 0;

  if (loading) {
    return <LoadingState message="Preparing checkout..." />;
  }

  if (!cart?.items?.length) {
    return (
      <section className="min-h-screen bg-slate-50 px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-5xl">
          <EmptyState 
            title="Cart is empty" 
            description="Add items before checkout." 
            action={
              <button 
                type="button" 
                onClick={() => navigate("/products")} 
                className="rounded-full bg-blue-600 px-5 py-3 text-white"
              >
                Browse products
              </button>
            } 
          />
        </div>
      </section>
    );
  }

  return (
    <section className="min-h-screen bg-slate-50 px-4 py-14 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="mb-8">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-blue-600">Checkout</p>
          <h1 className="text-3xl font-bold text-slate-900">Complete your order</h1>
        </div>

        <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
          <form onSubmit={handleSubmit} className="rounded-3xl bg-white p-8 shadow-sm">
            <h2 className="text-xl font-semibold text-slate-900">Delivery details</h2>
            
            <div className="mt-4 rounded-2xl border border-blue-100 bg-blue-50 px-4 py-3 text-sm text-blue-700">
              <p className="font-semibold">Payment method</p>
              <p className="mt-1">Cash on delivery only.</p>
            </div>
            
            <label className="mt-6 block text-sm font-semibold text-slate-700">
              Delivery address
              <textarea 
                name="deliveryAddress" 
                rows="6" 
                value={formData.deliveryAddress} 
                onChange={handleChange} 
                className="mt-2 w-full rounded-2xl border border-slate-200 px-4 py-3 outline-none focus:border-blue-500" 
                placeholder="House number, street, city, state, pincode" 
              />
            </label>

            <button 
              type="submit" 
              disabled={submitting} 
              className="mt-8 w-full rounded-2xl bg-blue-600 px-5 py-4 font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-70"
            >
              {submitting ? "Placing order..." : "Place order"}
            </button>
          </form>

          <div className="rounded-3xl bg-white p-8 shadow-sm">
            <h2 className="text-xl font-semibold text-slate-900">Order summary</h2>
            <div className="mt-6 space-y-4">
              {cart.items.map((item) => {
                const imageUrl = item.product?.image
                  ? `http://localhost:5000/uploads/${item.product.image}`
                  : getProductFallback(item.product);

                return (
                  <div key={item._id} className="flex items-center justify-between gap-3 text-sm text-slate-600">
                    <div className="flex items-center gap-3">
                      <img 
                        src={imageUrl} 
                        alt={item.product?.productName || "Product"} 
                        onError={(e) => {
                          e.target.onerror = null;
                          e.target.src = getProductFallback(item.product);
                        }}
                        className="h-12 w-12 rounded-xl object-cover shrink-0"
                      />
                      <div>
                        <p className="font-semibold text-slate-800">{item.product?.productName || "Product"}</p>
                        <p className="text-xs text-slate-400">Qty {item.quantity} × ₹{item.price}</p>
                      </div>
                    </div>
                    <span className="font-semibold text-slate-800">₹{item.price * item.quantity}</span>
                  </div>
                );
              })}
            </div>
            
            <div className="mt-6 border-t border-slate-200 pt-4 text-sm text-slate-600">
              <div className="flex items-center justify-between">
                <span>Subtotal</span>
                <span>₹{subtotal}</span>
              </div>
              <div className="mt-2 flex items-center justify-between">
                <span>Delivery</span>
                <span>Free</span>
              </div>
            </div>
            
            <div className="mt-4 flex items-center justify-between border-t border-slate-200 pt-4 text-lg font-semibold text-slate-900">
              <span>Total</span>
              <span>₹{subtotal}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Checkout;
