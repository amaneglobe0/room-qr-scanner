import { useApp } from "../hooks/useApp"; // <-- import

const INFO_ITEMS = [
  { icon: "bi-telephone", title: "Reception", desc: "Dial 0 from your room phone" },
  { icon: "bi-clock", title: "Check-in", desc: "2:00 PM onwards" },
  { icon: "bi-clock", title: "Check-out", desc: "12:00 PM (noon)" },
  { icon: "bi-bell", title: "Room Service", desc: "Available 24/7" },
  { icon: "bi-car-front", title: "Parking", desc: "Available for guests" },
  { icon: "bi-shield-check", title: "Security", desc: "24/7 security available" },

  {
    icon: "bi-geo-alt",
    title: "Address",
    desc:
      "123 Palace Road, Connaught Place, New Delhi, Delhi 110001\nNear Central Park Metro Station",
  },

  { icon: "bi-person-badge", title: "Hotel Manager", desc: "Mr. Rajesh Sharma" },
  { icon: "bi-envelope", title: "Email", desc: "manager@luxestay.com" },
];

export default function InfoPage() {
  const { handleBack } = useApp(); // <-- SPA back

  return (
    <div className="fade-in pb-[80px] bg-[#fafaf9]">
      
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
          <h2 className="text-[1.25rem] font-bold">Hotel Info</h2>
          <p className="text-[13px] text-muted mt-[2px]">
            Everything you need to know
          </p>
        </div>
      </div>

      {/* Content */}
      <div className="flex flex-col gap-3 px-5">
        {INFO_ITEMS.map((item) => (
          <div
            key={item.title}
            className="bg-white border shadow-sm border-[#e0dfd8] rounded-[10px] flex items-start gap-4 p-4"
          >
            <i
              className={`bi ${item.icon} text-[1.2rem] text-green-light mt-[2px] flex-shrink-0`}
            />
            <div>
              <p className="text-[14px] font-semibold">{item.title}</p>
              <p className="text-[12px] text-muted mt-[3px] whitespace-pre-line">
                {item.desc}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}