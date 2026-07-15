import { FiMinus, FiPlus, FiTrash2 } from "react-icons/fi";
import { getProductFallback } from "../../utils/imageHelper";

const CartItem = ({ item, updating, onQuantityChange, onRemove }) => {
  const product = item.product;
  const imageUrl = product?.image
    ? `http://https://local-market-place-dos0.onrender.com/uploads/${product.image}`
    : getProductFallback(product);

  const handleImageError = (e) => {
    e.target.onerror = null;
    e.target.src = getProductFallback(product);
  };

  return (
    <div className="flex flex-col gap-4 rounded-3xl bg-white p-5 shadow-sm sm:flex-row sm:items-center">
      <img
        src={imageUrl}
        alt={product?.productName || "Cart item"}
        onError={handleImageError}
        className="h-28 w-full rounded-2xl object-cover sm:w-32"
      />

      <div className="flex-1">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <h2 className="text-lg font-semibold text-slate-900">{product?.productName || "Product"}</h2>
            <p className="text-sm text-slate-500">{product?.store?.storeName || "Local store"}</p>
          </div>
          <p className="text-lg font-semibold text-blue-600">₹{item.price}</p>
        </div>

        <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center rounded-full border border-slate-200 p-1">
            <button
              type="button"
              disabled={updating}
              onClick={() => onQuantityChange(product?._id, Math.max(1, item.quantity - 1))}
              className="rounded-full p-2 text-slate-600 hover:bg-slate-100 disabled:opacity-50"
            >
              <FiMinus />
            </button>
            <span className="w-10 text-center font-semibold">{item.quantity}</span>
            <button
              type="button"
              disabled={updating}
              onClick={() => onQuantityChange(product?._id, item.quantity + 1)}
              className="rounded-full p-2 text-slate-600 hover:bg-slate-100 disabled:opacity-50"
            >
              <FiPlus />
            </button>
          </div>

          <button
            type="button"
            onClick={() => onRemove(product?._id)}
            className="inline-flex items-center gap-2 text-sm font-semibold text-red-500"
          >
            <FiTrash2 /> Remove
          </button>
        </div>
      </div>
    </div>
  );
};

export default CartItem;
