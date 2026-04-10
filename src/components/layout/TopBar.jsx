import { useApp } from "../../hooks/useApp";

export default function TopBar() {
  const { roomLabel } = useApp();

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-[#e0dfd8] py-4 flex items-center justify-between px-4">
      
      {/* Left — Hotel Name */}
      <div className="flex items-center gap-2">
        <div className="text-[15px] font-bold text-green-mid">
          LuxeStay
        </div>
      </div>

      {/* Right — Room Info */}
      <div className="flex items-center gap-2">
        <div>
          <p className="text-[11px] font-bold text-muted flex items-center gap-1 leading-tight">
            <span className="inline-block w-[6px] h-[6px] rounded-full bg-green-500" />
            {roomLabel.toUpperCase()}
          </p>
        </div>
      </div>

    </header>
  );
}