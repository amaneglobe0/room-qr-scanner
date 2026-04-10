import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchMenuItems } from "../features/menu/menuSlice";
import { CATEGORIES } from "../data/menuData";
import MenuItemCard from "../components/common/MenuItemCard";
import Spinner from "../components/common/Spinner";
import { useApp } from "../hooks/useApp"; // SPA navigation hook

export default function MenuPage() {
  const dispatch = useDispatch();
  const { activeCategory, itemsByCategory, loading, error } = useSelector(
    (s) => s.menu
  );
  const items = itemsByCategory[activeCategory] || [];
  const categoryInfo = CATEGORIES.find((c) => c.id === activeCategory);
  const { handleBack } = useApp(); // SPA-friendly back navigation

  useEffect(() => {
    if (activeCategory && !itemsByCategory[activeCategory]) {
      dispatch(fetchMenuItems(activeCategory));
    }
  }, [activeCategory, dispatch, itemsByCategory]);

  return (
    <div className="fade-in pb-[80px] bg-[#fafaf9]">
      {/* Category header with SPA back button */}
      <div className="flex items-center gap-3 px-5 pt-5 pb-3">
        {/* Back Button */}
        <button
          onClick={handleBack} // SPA navigation stack handles multiple backs
          className="w-8 h-8 rounded-lg border border-[#e0dfd8] bg-white flex items-center justify-center text-base text-[#1a1a1a] transition hover:bg-[#e8ede9]"
          aria-label="Go Back"
        >
          <i className="bi bi-chevron-left" />
        </button>

        {/* Category Emoji + Name */}
        <span className="text-[1.8rem]">{categoryInfo?.emoji || "🍽️"}</span>
        <h2 className="text-[1.25rem] font-bold">
          {categoryInfo?.name || "Menu"}
        </h2>
      </div>

      {/* Content */}
      {loading ? (
        <Spinner />
      ) : error ? (
        <div className="text-center py-14 text-muted text-[13px]">
          <i className="bi bi-exclamation-circle block text-4xl mb-3 opacity-30" />
          <p>Failed to load items. Please try again.</p>
        </div>
      ) : items.length === 0 ? (
        <div className="text-center py-14 text-muted text-[13px]">
          <i className="bi bi-emoji-frown block text-4xl mb-3 opacity-30" />
          <p>No items available.</p>
        </div>
      ) : (
        <div className="flex flex-col gap-3 px-5">
          {items.map((item) => (
            <MenuItemCard key={item.id} item={item} />
          ))}
        </div>
      )}
    </div>
  );
}