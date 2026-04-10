import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { setCategories } from "../features/menu/menuSlice";
import { CATEGORIES } from "../data/menuData";
import CategoryBanner from "../components/common/CategoryBanner";
import { useApp } from "../hooks/useApp"; // SPA navigation hook

export default function DiningPage() {
  const dispatch = useDispatch();
  const { handleBack } = useApp(); // SPA-friendly back navigation

  useEffect(() => {
    dispatch(setCategories(CATEGORIES));
  }, [dispatch]);

  return (
    <div className="fade-in pb-[80px] bg-[#fafaf9]">
      {/* Header with SPA back button */}
      <div className="px-5 pt-5 pb-3 flex items-center gap-3">
        {/* Back Button */}
        <button
          onClick={handleBack} // SPA navigation stack handles multiple backs
          className="w-8 h-8 rounded-lg border border-[#e0dfd8] bg-white flex items-center justify-center text-base text-[#1a1a1a] transition hover:bg-[#e8ede9]"
          aria-label="Go Back"
        >
          <i className="bi bi-chevron-left" />
        </button>

        <div>
          <h2 className="text-[1.25rem] font-bold">In-Room Dining</h2>
          <p className="text-[13px] text-muted mt-[3px]">
            Select a category to explore our menu
          </p>
        </div>
      </div>

      {/* Category banner list */}
      <div className="flex flex-col gap-4 px-5">
        {CATEGORIES.map((cat) => (
          <CategoryBanner key={cat.id} category={cat} />
        ))}
      </div>
    </div>
  );
}