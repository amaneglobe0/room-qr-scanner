import { useApp } from "../../hooks/useApp";
import { useCart } from "../../hooks/useCart";
import { Utensils, ShoppingCart } from "lucide-react";

const NAV_ITEMS = [
  { id: "home",   label: "HOME",   icon: "bi-house-fill" },
  { id: "dining", label: "DINING", icon: Utensils },
  { id: "cart",   label: "CART",   icon: ShoppingCart },
  { id: "info",   label: "INFO",   icon: "bi-info-circle" },
];

const DINING_TABS = ["dining", "menu"];

export default function BottomNav() {
  const { activeTab, navigate } = useApp();
  const { items } = useCart(); // cart state
  const cartCount = items.reduce((acc, item) => acc + item.qty, 0); // total quantity

  const isActive = (id) => {
    if (id === "dining") return DINING_TABS.includes(activeTab);
    return activeTab === id;
  };

  return (
    <nav
  className="
    fixed bottom-1 left-1/2 -translate-x-1/2
    w-[96%] max-w-[440px] h-[70px]
    bg-green-dark
    rounded-[24px]
    flex items-center justify-around
    px-4
    shadow-lg
    z-50
    sm:w-[400px] md:w-[440px]
  "
  style={{
    boxShadow: "0 8px 20px rgb(0 0 0 / 0.2)",
    backdropFilter: "blur(10px)",
    WebkitBackdropFilter: "blur(10px)",
  }}
>
      {NAV_ITEMS.map((item) => {
        const isCart = item.id === "cart";

        return (
          <button
            key={item.id}
            onClick={() => navigate(item.id)}
            className={`
              relative flex flex-col items-center gap-2 flex-1
              py-0.5 text-[10px] font-semibold tracking-wider
              transition-colors duration-300 border-none cursor-pointer
              rounded-2xl
              ${isActive(item.id)
                ? "bg-[#3d4f43] text-white"
                : "bg-transparent text-white/40 hover:text-white"}
            `}
            aria-label={item.label}
          >
            {typeof item.icon === "string" ? (
  <i className={`bi ${item.icon} text-2xl`} />
) : (
  <item.icon size={24} />
)}

            {/* Cart Badge */}
            {isCart && cartCount > 0 && (
              <span className="
                absolute -top-1 -right-0.5
                w-5 h-5 flex items-center justify-center
                text-[10px] bg-orange-500 text-white font-bold rounded-full
              ">
                {cartCount}
              </span>
            )}

            <span>{item.label}</span>
          </button>
        );
      })}
    </nav>
  );
}