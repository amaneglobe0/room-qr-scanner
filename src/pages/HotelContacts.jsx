import { Phone } from "lucide-react";
import { useApp } from "../hooks/useApp"; // <-- import

const CONTACT_ITEMS = [
  { icon: "bi-person-badge", title: "Manager", number: "+91 9876543210" },
  { icon: "bi-telephone", title: "Front Desk", number: "+91 9123456780" },
  { icon: "bi-headset", title: "Support", number: "+91 9988776655" },
  { icon: "bi-bell", title: "Reception", number: "+91 9012345678" },
  { icon: "bi-shield-check", title: "Security", number: "+91 9090909090" },
];

export default function HotelContacts() {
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
          <h2 className="text-[1.25rem] font-bold">Hotel Contacts</h2>
          <p className="text-[13px] text-muted mt-[2px]">
            Get in touch with hotel staff
          </p>
        </div>
      </div>

      {/* Contact List */}
      <div className="flex flex-col gap-3 px-5">
        {CONTACT_ITEMS.map((item) => (
          <div
            key={item.title}
            className="bg-white border border-[#e0dfd8] rounded-[10px] flex items-center justify-between p-4"
          >
            {/* LEFT SIDE */}
            <div className="flex items-start gap-4">
              <i
                className={`bi ${item.icon} text-[1.2rem] text-green-light mt-[2px]`}
              />
              <div>
                <p className="text-[14px] font-semibold">{item.title}</p>
                <p className="text-[12px] text-muted mt-[3px]">
                  {item.number}
                </p>
              </div>
            </div>

            {/* RIGHT SIDE CALL BUTTON */}
            <a
              href={`tel:${item.number}`}
              className="flex items-center justify-center w-[40px] h-[36px] rounded-md bg-green-light text-white"
            >
              <Phone size={16} />
            </a>
          </div>
        ))}
      </div>
    </div>
  );
}