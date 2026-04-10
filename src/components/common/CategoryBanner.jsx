import { useDispatch } from "react-redux";
import { setActiveCategory, fetchMenuItems } from "../../features/menu/menuSlice";
import { useApp } from "../../hooks/useApp";

export default function CategoryBanner({ category }) {
  const dispatch = useDispatch();
  const { navigate } = useApp();

  const handleClick = () => {
    dispatch(setActiveCategory(category.id));
    dispatch(fetchMenuItems(category.id));
    navigate("menu");
  };

  return (
    <div
      onClick={handleClick}
      className="relative rounded-[14px] overflow-hidden h-[90px] cursor-pointer active:scale-[0.98] transition-transform"
    >
      {/* Background image */}
      <div
        className="absolute inset-0 bg-cover bg-center brightness-[0.6] transition-all hover:brightness-50"
        style={{ backgroundImage: `url('${category.bg}')` }}
      />
      {/* Gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-black/50 to-transparent" />
      {/* Content */}
      <div className="relative z-10 h-full flex items-center gap-3 px-5">
        <span className="text-[1.6rem] leading-none">{category.emoji}</span>
        <span className="text-white text-[1rem] font-semibold tracking-[0.2px]">
          {category.name}
        </span>
      </div>
    </div>
  );
}
