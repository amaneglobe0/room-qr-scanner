import { useState } from "react";
import { verifyClient } from "../../data/clientData";

export default function AuthModal({ onSuccess }) {
  const [room,    setRoom]    = useState("");
  const [phone,   setPhone]   = useState("");
  const [error,   setError]   = useState("");
  const [shaking, setShaking] = useState(false);

  const handleSubmit = () => {
    setError("");
    if (!room.trim() || !phone.trim()) {
      triggerError("Please enter both Room Number and Phone Number.");
      return;
    }
    if (verifyClient(room, phone)) {
      onSuccess(room.trim());
    } else {
      triggerError("Room number or phone number is incorrect. Please try again.");
    }
  };

  const triggerError = (msg) => {
    setError(msg);
    setShaking(true);
    setTimeout(() => setShaking(false), 500);
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") handleSubmit();
  };

  return (
    /* Backdrop */
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 px-5">
      {/* Modal Card */}
      <div
        className={`w-full max-w-[360px] bg-white rounded-[18px] shadow-2xl overflow-hidden
          ${shaking ? "animate-shake" : ""}`}
      >
        {/* Header */}
        <div className="bg-green-dark px-6 py-5 flex flex-col items-center gap-1">
          <p className="text-[1.5rem] font-bold text-accent tracking-tight">LuxeStay</p>
          <p className="text-white/60 text-[12px]">Hotel Menu &amp; Services</p>
        </div>

        {/* Body */}
        <div className="px-6 pt-6 pb-7 flex flex-col gap-4">
          <div className="text-center mb-1">
            <p className="text-[16px] font-bold text-[#1a1a1a]">Welcome, Guest!</p>
            <p className="text-[12px] text-muted mt-[3px]">
              Please enter your room details to continue
            </p>
          </div>

          {/* Room Number */}
          <div className="flex flex-col gap-[6px]">
            <label className="text-[11px] font-semibold text-muted tracking-[0.7px] uppercase">
              Room Number
            </label>
            <div className="flex items-center gap-3 bg-[#f7f6f1] border border-[#e0dfd8] rounded-[10px] px-4 py-[11px] focus-within:border-green-mid transition">
              <i className="bi bi-door-closed text-green-light text-[16px] flex-shrink-0" />
              <input
                type="text"
                value={room}
                onChange={(e) => setRoom(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="e.g. 101, Suite A, Table 5"
                className="flex-1 bg-transparent outline-none text-[14px] text-[#1a1a1a] placeholder:text-[#ccc]"
              />
            </div>
          </div>

          {/* Phone Number */}
          <div className="flex flex-col gap-[6px]">
            <label className="text-[11px] font-semibold text-muted tracking-[0.7px] uppercase">
              Phone Number
            </label>
            <div className="flex items-center gap-3 bg-[#f7f6f1] border border-[#e0dfd8] rounded-[10px] px-4 py-[11px] focus-within:border-green-mid transition">
              <i className="bi bi-telephone text-green-light text-[16px] flex-shrink-0" />
              <input
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Registered phone number"
                className="flex-1 bg-transparent outline-none text-[14px] text-[#1a1a1a] placeholder:text-[#ccc]"
              />
            </div>
          </div>

          {/* Error Message */}
          {error && (
            <div className="flex items-start gap-2 bg-red-50 border border-red-200 rounded-[8px] px-3 py-[9px]">
              <i className="bi bi-exclamation-circle text-red-500 text-[13px] mt-[1px] flex-shrink-0" />
              <p className="text-[12px] text-red-600 leading-snug">{error}</p>
            </div>
          )}

          {/* Submit Button */}
          <button
            onClick={handleSubmit}
            className="w-full bg-green-mid text-white rounded-[10px] py-[13px] text-[15px] font-semibold mt-1 transition active:opacity-80 hover:opacity-90"
          >
            Continue
          </button>

          {/* Note */}
          <p className="text-center text-[11px] text-muted leading-relaxed">
            Your details are provided at check-in.
            <br />Contact reception at <span className="font-semibold">Dial 0</span> for help.
          </p>
        </div>
      </div>

      {/* Shake animation style */}
      <style>{`
        @keyframes shake {
          0%, 100% { transform: translateX(0); }
          20%       { transform: translateX(-6px); }
          40%       { transform: translateX(6px); }
          60%       { transform: translateX(-4px); }
          80%       { transform: translateX(4px); }
        }
        .animate-shake { animation: shake 0.45s ease; }
      `}</style>
    </div>
  );
}