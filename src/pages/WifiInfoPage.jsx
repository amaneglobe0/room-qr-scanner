import { useApp } from "../hooks/useApp"; // <-- import

const WIFI_ITEMS = [
  { icon: "bi-wifi", title: "WiFi UserName", desc: "LuxeStay_Guest" },
  { icon: "bi-key", title: "Wifi Password", desc: "LuxeStay2024" },
];

export default function WifiInfoPage() {
  const { handleBack } = useApp(); // <-- SPA back

  return (
    <div className="fade-in pb-[80px]">
      
      {/* Header with Back */}
      <div className="px-5 pt-5 pb-3 flex items-center gap-3">
        <button
          onClick={handleBack}
          className="w-8 h-8 rounded-lg border border-[#e0dfd8] bg-white flex items-center justify-center text-base text-[#1a1a1a] transition hover:bg-[#e8ede9]"
          aria-label="Go Back"
        >
          <i className="bi bi-chevron-left" />
        </button>

        <div>
          <h2 className="text-[1.25rem] font-bold">WiFi Info</h2>
          <p className="text-[13px] text-muted mt-[2px]">
            Connect to our high-speed internet
          </p>
        </div>
      </div>

      {/* Content */}
      <div className="flex flex-col gap-3 px-5">
        {WIFI_ITEMS.map((item) => (
          <div
            key={item.title}
            className="bg-white border shadow-sm border-[#e0dfd8] rounded-[10px] flex items-start gap-4 p-4"
          >
            <i
              className={`bi ${item.icon} text-[1.2rem] text-green-light mt-[2px] flex-shrink-0`}
            />
            <div>
              <p className="text-[14px] font-semibold">{item.title}</p>
              <p className="text-[12px] text-muted mt-[3px]">
                {item.desc}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}