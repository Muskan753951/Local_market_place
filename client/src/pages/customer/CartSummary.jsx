import { FiShoppingBag } from "react-icons/fi";

const CartSummary = ({ subtotal, onCheckout }) => {
  return (
    <div className="rounded-3xl bg-white p-6 shadow-sm">
      <h2 className="text-xl font-semibold text-slate-900">Order summary</h2>

      <div className="mt-6 space-y-3 text-sm text-slate-600">
        <div className="flex items-center justify-between">
          <span>Subtotal</span>
          <span>₹{subtotal}</span>
        </div>
        <div className="flex items-center justify-between">
          <span>Delivery</span>
          <span>Free</span>
        </div>
        <div className="flex items-center justify-between border-t border-slate-200 pt-3 text-base font-semibold text-slate-900">
          <span>Total</span>
          <span>₹{subtotal}</span>
        </div>
      </div>

      <button
        type="button"
        onClick={onCheckout}
        className="mt-8 flex w-full items-center justify-center gap-2 rounded-2xl bg-blue-600 px-5 py-4 font-semibold text-white transition hover:bg-blue-700"
      >
        <FiShoppingBag /> Proceed to checkout
      </button>
    </div>
  );
};

export default CartSummary;
