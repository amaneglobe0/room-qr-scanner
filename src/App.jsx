import { useApp } from "./hooks/useApp";
import HomePage        from "./pages/HomePage";
import DiningPage      from "./pages/DiningPage";
import MenuPage        from "./pages/MenuPage";
import RoomServicePage from "./pages/RoomServicePage";
import CartPage        from "./pages/CartPage";
import InfoPage        from "./pages/InfoPage";
import WifiInfoPage    from "./pages/WifiInfoPage";
import TopBar          from "./components/layout/TopBar";
import BottomNav       from "./components/layout/BottomNav";
import AuthModal       from "./components/common/AuthModal";
import HotelContacts from "./pages/HotelContacts";
import CallReception from "./pages/CallReception";
import Complaint from "./pages/Complaint";
import Spa from "./pages/Spa";
import HouseKeeping from "./pages/HouseKeeping";
import Transport from "./pages/Transport";


export default function App() {
  const { isAuthenticated, activeTab, handleAuthSuccess } = useApp();

  // ── Auth Modal — jab tak verified nahi, kuch nahi dikhega ───────────────
  if (!isAuthenticated) {
    return (
      <div className="w-full max-w-[480px] min-h-screen bg-cream">
        <AuthModal onSuccess={handleAuthSuccess} />
      </div>
    );
  }

  // ── Main App — verified hone ke baad ────────────────────────────────────
  return (
    <div className="w-full max-w-[480px] min-h-screen bg-cream flex flex-col relative">
      <TopBar />

      <main className="flex-1 overflow-y-auto hide-scrollbar">
        {activeTab === "home"        && <HomePage />}
        {activeTab === "dining"      && <DiningPage />}
        {activeTab === "menu"        && <MenuPage />}
        {activeTab === "roomservice" && <RoomServicePage />}
        {activeTab === "cart"        && <CartPage />}
        {activeTab === "info"        && <InfoPage />}
        {activeTab === "wifi-info"   && <WifiInfoPage />}
        {activeTab === "hotel-contacts"   && <HotelContacts/>}
        {activeTab === "direct-call-reception"   && <CallReception/>}
        {activeTab === "complaint"   && <Complaint/>}
        {activeTab === "spa"   && <Spa/>}
        {activeTab === "housekeepingservice"   && <HouseKeeping/>}
        {activeTab === "transportservice"   && <Transport/>}
      </main>

      <BottomNav />
    </div>
  );
}