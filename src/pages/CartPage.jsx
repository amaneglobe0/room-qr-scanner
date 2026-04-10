import { useDispatch, useSelector } from "react-redux";
import { useCart } from "../hooks/useCart";
import { placeOrder } from "../features/order/orderSlice";
import { clearCart } from "../features/cart/cartSlice";
import { toast } from "react-toastify";
import { useApp } from "../hooks/useApp"; // <-- import

export default function CartPage() {
  const dispatch = useDispatch();
  const { items, total, handleRemove, handleIncrease, handleDecrease } = useCart();
  const { loading } = useSelector((s) => s.order);
  const roomId = useSelector((s) => s.app.roomId);
  const { handleBack } = useApp(); // <-- SPA back

  const handlePlaceOrder = async () => {
    if (!items.length) return;
    const result = await dispatch(placeOrder({ items, room: roomId }));
    if (result.meta.requestStatus === "fulfilled") {
      dispatch(clearCart());
      toast("✅ Order placed! Status: Pending");
    } else {
      toast("❌ Failed to place order. Try again.");
    }
  };

  if (!items.length) {
    return (
      <div className="fade-in">
        {/* Header with Back */}
        <div className="px-5 pt-5 pb-3 flex items-center gap-3">
          <button
            onClick={handleBack}
            className="w-8 h-8 rounded-lg border border-[#e0dfd8] bg-white flex items-center justify-center text-base text-[#1a1a1a] transition hover:bg-[#e8ede9]"
          >
            <i className="bi bi-chevron-left" />
          </button>

          <h2 className="text-[1.25rem] font-bold">My Cart</h2>
        </div>

        {/* Empty State */}
        <div className="flex flex-col items-center justify-center py-16 px-5 text-center">
          <i className="bi bi-bag text-[3.5rem] text-[#1a1a1a] opacity-20 mb-4" />
          <p className="text-[14px] text-muted leading-relaxed">
            Your cart is empty.<br />Browse the menu and add items.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="fade-in pb-[90px]">
      {/* Header with Back */}
      <div className="px-5 pt-5 pb-3 flex items-center gap-3">
        <button
          onClick={handleBack}
          className="w-8 h-8 rounded-lg border border-[#e0dfd8] bg-white flex items-center justify-center text-base text-[#1a1a1a] transition hover:bg-[#e8ede9]"
        >
          <i className="bi bi-chevron-left" />
        </button>

        <div>
          <h2 className="text-[1.25rem] font-bold">My Cart</h2>
          <p className="text-[13px] text-muted mt-[2px]">
            {items.length} item{items.length > 1 ? "s" : ""}
          </p>
        </div>
      </div>

      {/* Items */}
      <div className="flex flex-col gap-3 px-5">
        {items.map((item) => (
          <div
            key={item.id}
            className="bg-white border border-[#e0dfd8] rounded-[10px] flex items-center gap-3 p-3"
          >
            <div className="text-[1.8rem] w-10 text-center flex-shrink-0">
              {item.emoji}
            </div>

            <div className="flex-1 min-w-0">
              <p className="text-[14px] font-semibold">{item.name}</p>
              <p className="text-[12px] text-muted mt-[2px]">
                ${item.price.toFixed(2)} × {item.qty} ={" "}
                <span className="font-semibold text-green-light">
                  ${(item.price * item.qty).toFixed(2)}
                </span>
              </p>
            </div>

            {/* Qty controls */}
            <div className="flex items-center gap-2 flex-shrink-0">
              <button
                onClick={() => handleDecrease(item.id)}
                className="w-7 h-7 rounded-[7px] border border-[#e0dfd8] bg-white flex items-center justify-center text-[14px] font-bold"
              >
                −
              </button>

              <span className="text-[13px] font-semibold min-w-[18px] text-center">
                {item.qty}
              </span>

              <button
                onClick={() => handleIncrease(item.id)}
                className="w-7 h-7 rounded-[7px] border border-[#e0dfd8] bg-white flex items-center justify-center text-[14px] font-bold"
              >
                +
              </button>
            </div>

            {/* Delete */}
            <button
              onClick={() => handleRemove(item.id)}
              className="text-red-500 text-[16px] ml-1 flex-shrink-0"
            >
              <i className="bi bi-trash3" />
            </button>
          </div>
        ))}

        {/* Total */}
        <div className="bg-green-mid text-white rounded-[10px] px-4 py-4 flex justify-between items-center font-semibold text-[15px] mt-1">
          <span>Total</span>
          <span>${total.toFixed(2)}</span>
        </div>

        {/* Place Order */}
        <button
          onClick={handlePlaceOrder}
          disabled={loading}
          className="w-full bg-accent text-[#1a1a1a] rounded-[10px] py-[14px] text-[15px] font-bold mt-1 transition active:opacity-80 disabled:opacity-60 flex items-center justify-center gap-2"
        >
          {loading ? (
            <>
              <div className="w-4 h-4 border-2 border-[#1a1a1a]/30 border-t-[#1a1a1a] rounded-full animate-spin" />
              Placing Order…
            </>
          ) : (
            "Place Order"
          )}
        </button>
      </div>
    </div>
  );
}