import { useState } from "react";
import { useCart } from "../../hooks/useCart";

export default function MenuItemCard({ item }) {
  const { handleAdd } = useCart();
  const [added, setAdded]     = useState(false);
  const [imgError, setImgError] = useState(false);

  const onAdd = () => {
    handleAdd(item);
    setAdded(true);
    setTimeout(() => setAdded(false), 1400);
  };

  return (
    <div className="bg-white border border-[#e0dfd8] rounded-[10px] flex items-start gap-3 p-3 transition hover:border-green-light shadow-lg">
  {/* Thumbnail */}
  <div className="w-[90px] h-[90px] rounded-[10px] overflow-hidden bg-cream flex-shrink-0 flex items-center justify-center">
    {!imgError ? (
      <img
        src={item.img}
        alt={item.name}
        loading="lazy"
        className="w-full h-full object-cover"
        onError={() => setImgError(true)}
      />
    ) : (
      <span className="text-3xl">{item.emoji}</span>
    )}
  </div>

  {/* Info + Price + Add Button */}
  <div className="flex-1 min-w-0 flex flex-col justify-between">
    {/* Name & Description */}
    <div>
      <p className="text-[14px] font-semibold leading-snug">{item.name}</p>
      <p className="text-[11px] text-muted mt-[2px] leading-[1.4] line-clamp-2">{item.desc}</p>
    </div>

    {/* Price + Add Button Row */}
    <div className="mt-2 flex items-center justify-between">
      <p className="text-[14px] font-bold text-green-light">
        ${item.price.toFixed(2)}
      </p>

      <button
        onClick={onAdd}
        className={`w-8 h-8 rounded-[8px] flex items-center justify-center text-white text-xl font-light transition active:scale-90
          ${added ? "bg-green-500" : "bg-green-mid"}`}
      >
        <i className={`bi ${added ? "bi-check" : "bi-plus"} text-[18px]`} />
      </button>
    </div>
  </div>
</div>
  );
}
