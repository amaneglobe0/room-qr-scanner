export default function ScanPage() {
  return (
    <div className="min-h-screen bg-black/90 flex items-center justify-center flex-col">
      {/* Scanner Frame */}
      <div className="relative w-[210px] h-[210px] mb-6 overflow-hidden">
        {/* Corners */}
        <span className="absolute top-0 left-0 w-7 h-7 border-t-[3px] border-l-[3px] border-white rounded-tl-[5px]" />
        <span className="absolute top-0 right-0 w-7 h-7 border-t-[3px] border-r-[3px] border-white rounded-tr-[5px]" />
        <span className="absolute bottom-0 left-0 w-7 h-7 border-b-[3px] border-l-[3px] border-white rounded-bl-[5px]" />
        <span className="absolute bottom-0 right-0 w-7 h-7 border-b-[3px] border-r-[3px] border-white rounded-br-[5px]" />
        {/* Beam */}
        <div className="scan-beam" />
      </div>
      <p className="text-white font-semibold text-base">Scanning QR Code…</p>
      <p className="text-white/40 text-[13px] mt-1">Hold steady</p>
    </div>
  );
}
