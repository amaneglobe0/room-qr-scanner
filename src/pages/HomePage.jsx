import { useApp } from "../hooks/useApp";
import { useDispatch } from "react-redux";
import { setActiveCategory } from "../features/menu/menuSlice";
import { Utensils, Bell, Sparkles, Phone, BrushCleaning, Van } from "lucide-react";

const HOME_CARDS = [
  { id: "restaurant",  label: "Restaurant",  icon: Utensils,    tab: "dining"       },
  { id: "roomservice", label: "Room Service", icon: Bell,         tab: "roomservice"  },
  { id: "housekeepingservice", label: "House Service", icon: BrushCleaning, tab: "housekeepingservice"  },
  { id: "transportservice", label: "Transport Service", icon: Van, tab: "transportservice"  },
  { id: "spa", label: "Spa", icon: Sparkles,         tab: "spa"  },
  { id: "complaint", label: "Complaint", icon: "bi-info-circle",         tab: "complaint"  },
  { id: "direct-call-reception",      label: "Call Reception",       icon: Phone,    tab: "direct-call-reception",    },
  { id: "wifi-info",   label: "WiFi Info",   icon: "bi-wifi",  tab: "wifi-info",  cat: "wifi"         },
  { id: "info",        label: "Hotel Info",   icon: "bi-info-circle",  tab: "info"         },
  { id: "hotel-contacts", label: "Hotel Contacts", icon: "bi-headset", tab: "hotel-contacts" }



    // { id: "cart",        label: "My Cart",      icon: ShoppingCart,          tab: "cart"         },
  // { id: "beverages",   label: "Beverages",    icon: "bi-cup-hot",      tab: "menu", cat: "beverages" },
  // { id: "snacks",      label: "Snacks",       icon: Hamburger,          tab: "menu", cat: "snacks"    },
  // { id: "desserts",    label: "Desserts",     icon: "bi-cake2",        tab: "menu", cat: "desserts"  },
  // { id: "drinks",      label: "Drinks",       icon: CupSoda,    tab: "menu", cat: "drinks"    },
];

export default function HomePage() {
  const { navigate, roomLabel } = useApp();
  const dispatch = useDispatch();

  const handleCard = (card) => {
    if (card.cat) dispatch(setActiveCategory(card.cat));
    navigate(card.tab);
  };

  return (
    <div className="fade-in pb-[80px] bg-[#fafaf9]">
      {/* Welcome + Call Button */}
<div className="px-5 pt-5 pb-3 flex justify-between items-center">
  {/* Left: Welcome Text */}
  <div>
    <h1 className="text-[1.55rem] font-bold leading-tight">Welcome</h1>
    <p className="text-green-light text-[14px] font-medium mt-[3px]">
      How can we assist you today?
    </p>
  </div>

  {/* Right: Rectangular Call Button */}
  <button
  onClick={() => window.location.href = 'tel:+911234567890'}
  className="flex items-center gap-2 px-2 py-1 bg-green-light rounded-md shadow-md hover:bg-green-dark transition-colors
             sm:px-4 sm:py-2 md:px-5 md:py-2" 
  aria-label="Call Reception"
>
  <i className="bi bi-telephone-fill text-white text-lg" />
  <span className="text-white text-sm font-medium">Reception</span>
</button>
</div>

      {/* Grid */}
      <div className="grid grid-cols-2 gap-3 px-5">
        {HOME_CARDS.map((card) => (
  <button
    key={card.id}
    onClick={() => handleCard(card)}
    className="group bg-white border border-[#e0dfd8] rounded-[14px] flex flex-col items-center justify-center gap-3 py-12 px-4 min-h-[105px] transition active:scale-95"
  >
    {/* Icon Wrapper */}
<div className="w-[30px] h-[30px] flex items-center justify-center rounded-sm bg-gray-100 transition-colors duration-300 group-hover:bg-[#fff9e6]">
  {typeof card.icon === "string" ? (
    <i className={`bi ${card.icon} text-[1.75rem] text-[#1a1a1a] opacity-70 group-hover:text-[#ffa94d]`} />
  ) : (
    <card.icon
      size={28}
      className="text-[#1a1a1a] opacity-70 group-hover:text-[#ffa94d]"
    />
  )}
</div>
    <span className="text-[13px] font-medium text-[#1a1a1a]">{card.label}</span>
  </button>
))}
      </div>
    </div>
  );
}
