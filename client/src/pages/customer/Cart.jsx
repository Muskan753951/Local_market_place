import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

import { clearCart, getCart, removeFromCart, updateCartQuantity } from "../../services/cartService";
import LoadingState from "../../components/common/LoadingState";
import EmptyState from "../../components/common/EmptyState";
import { useCart } from "../../context/CartContext";
import CartItem from "./CartItem";
import CartSummary from "./CartSummary";

const Cart = () => {
  const navigate = useNavigate();
  const { refreshCart } = useCart();
  const [cart, setCart] = useState(null);
  const [loading, setLoading] = useState(true);
  const [updating, setUpdating] = useState(false);

  const loadCart = async () => {
    try {
      setLoading(true);
      const data = await getCart();
      setCart(data.cart);
    } catch (err) {
      toast.error(err.response?.data?.message || "Unable to load cart");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadCart();
  }, []);

  const handleQuantity = async (productId, quantity) => {
    try {
      setUpdating(true);
      await updateCartQuantity(productId, quantity);
      await loadCart();
      await refreshCart();
    } catch (err) {
      toast.error(err.response?.data?.message || "Unable to update quantity");
    } finally {
      setUpdating(false);
    }
  };

  const handleRemove = async (productId) => {
    try {
      await removeFromCart(productId);
      await loadCart();
      await refreshCart();
      toast.success("Item removed from cart");
    } catch (err) {
      toast.error(err.response?.data?.message || "Unable to remove item");
    }
  };

  const handleClear = async () => {
    try {
      await clearCart();
      await loadCart();
      await refreshCart();
      toast.success("Cart cleared");
    } catch (err) {
      toast.error(err.response?.data?.message || "Unable to clear cart");
    }
  };

  const subtotal = cart?.items?.reduce((sum, item) => sum + item.price * item.quantity, 0) || 0;

  if (loading) {
    return <LoadingState message="Preparing your cart..." />;
  }

  if (!cart?.items?.length) {
    return (
      <section className="min-h-screen bg-slate-50 px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-5xl">
          <EmptyState
            title="Your cart is empty"
            description="Add a few local favorites to get started."
            action={<Link to="/products" className="inline-flex items-center rounded-full bg-blue-600 px-5 py-3 text-white">Continue shopping</Link>}
          />
        </div>
      </section>
    );
  }

  return (
    <section className="min-h-screen bg-slate-50 px-4 py-14 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-blue-600">Your cart</p>
            <h1 className="text-3xl font-bold text-slate-900">Ready for checkout</h1>
          </div>
          <button type="button" onClick={handleClear} className="rounded-full border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-600 hover:bg-slate-100">
            Clear cart
          </button>
        </div>

        <div className="grid gap-8 lg:grid-cols-[1.3fr_0.7fr]">
          <div className="space-y-4">
            {cart.items.map((item) => (
              <CartItem
                key={item._id}
                item={item}
                updating={updating}
                onQuantityChange={handleQuantity}
                onRemove={handleRemove}
              />
            ))}
          </div>

          <CartSummary subtotal={subtotal} onCheckout={() => navigate("/checkout")} />
        </div>
      </div>
    </section>
  );
};

export default Cart;
