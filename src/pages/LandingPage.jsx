import { useApp } from "../hooks/useApp";

export default function LandingPage() {
  const { handleScan } = useApp();

  return (
    <div className="min-h-screen bg-white flex items-center justify-center px-6 py-10">
      <div className="w-full max-w-[340px] flex flex-col items-center gap-3 text-center">

        {/* Logo */}
        <p className="text-[2rem] font-bold text-green-mid tracking-tight leading-none">
          LuxeStay
        </p>
        <p className="text-[13px] text-muted font-light -mt-1">Hotel Menu System</p>

        {/* QR Visual */}
        <div className="relative w-[170px] h-[170px] border border-[#e0dfd8] rounded-[14px] bg-[#fafafa] flex items-center justify-center overflow-hidden my-4">
          <i className="bi bi-qr-code text-[5.5rem] text-[#ccc]" />
          <div className="qr-beam" />
        </div>

        <p className="text-[13px] text-muted">Scan the QR code on your table</p>

        {/* Buttons */}
        <button
          onClick={handleScan}
          className="w-full bg-green-mid text-white rounded-full py-[13px] text-[15px] font-semibold flex items-center justify-center gap-2 mt-1 active:opacity-80 transition"
        >
          <i className="bi bi-qr-code-scan" /> Scan QR Code
        </button>

        <p className="text-[12px] text-muted">or</p>

        <button
          onClick={handleScan}
          className="w-full border border-green-mid text-green-mid rounded-full py-[11px] text-[14px] font-medium hover:bg-green-pale transition"
        >
          Continue as Guest
        </button>

        {/* Footer info */}
        <div className="flex items-center justify-center gap-5 mt-4 text-[11px] text-muted">
          <span><i className="bi bi-wifi me-1" />Free WiFi</span>
          <span><i className="bi bi-clock me-1" />24/7 Service</span>
          <span><i className="bi bi-star me-1" />5-Star</span>
        </div>
      </div>
    </div>
  );
}
