import { useState, useEffect } from "react";
import { toast } from "react-toastify";
import { TRANSPORT_SERVICES_TYPES } from "../data/menuData";
import { useApp } from "../hooks/useApp"; // <-- import

export default function Transport() {
  const { handleBack } = useApp(); // <-- SPA back

  const [service, setService] = useState(TRANSPORT_SERVICES_TYPES[0].id);
  const [note, setNote] = useState("");
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState(false);

  const selectedService = TRANSPORT_SERVICES_TYPES.find(
    (s) => s.id === service
  );

  const handleSubmit = () => {
    if (!service) return;
    setLoading(true);
    setSuccess(false);
    setError(false);

    // Simulate async submit
    setTimeout(() => {
      if (Math.random() < 0.9) {
        setSuccess(true);
        setNote("");
      } else {
        setError(true);
      }
      setLoading(false);
    }, 1500);
  };

  useEffect(() => {
    if (success) {
      toast.success(`✅ "${selectedService.label}" service requested!`);
      setSuccess(false);
    }
    if (error) {
      toast.error("❌ Something went wrong. Please try again.");
      setError(false);
    }
  }, [success, error, selectedService]);

  return (
    <div className="fade-in pb-[80px] px-5 pt-5 bg-[#fafaf9]">
      
      {/* Header with Back */}
      <div className="flex items-center gap-3 mb-4">
        <button
          onClick={handleBack}
          className="w-8 h-8 rounded-lg border border-[#e0dfd8] bg-white flex items-center justify-center text-base text-[#1a1a1a] transition hover:bg-[#e8ede9]"
          aria-label="Go Back"
        >
          <i className="bi bi-chevron-left" />
        </button>

        <div>
          <h2 className="text-[1.35rem] font-bold">Transport Services</h2>
          <p className="text-[13px] text-muted mt-[2px]">
            Select a transport service and add instructions
          </p>
        </div>
      </div>

      {/* Service Type */}
      <div className="mb-5">
        <label className="block text-[11px] font-semibold text-muted tracking-[0.8px] uppercase mb-2">
          Service Type
        </label>
        <div className="relative">
          <select
            value={service}
            onChange={(e) => setService(e.target.value)}
            className="w-full bg-white border border-[#e0dfd8] rounded-[10px] px-4 py-3 text-[14px] text-[#1a1a1a] appearance-none outline-none focus:border-green-light cursor-pointer"
          >
            {TRANSPORT_SERVICES_TYPES.map((s) => (
              <option key={s.id} value={s.id}>
                {s.label}
              </option>
            ))}
          </select>
          <i className="bi bi-chevron-down absolute right-4 top-1/2 -translate-y-1/2 text-muted text-[12px] pointer-events-none" />
        </div>
      </div>

      {/* Service Details */}
      {selectedService && (
        <div className="mb-6 bg-white border border-[#e0dfd8] rounded-[10px] p-4 text-[13px] text-[#1a1a1a]">
          <p>
            <span className="font-semibold">Description:</span>{" "}
            {selectedService.description}
          </p>
          <p>
            <span className="font-semibold">Coverage:</span>{" "}
            {selectedService.coverage}
          </p>
          <p>
            <span className="font-semibold">Rules:</span>{" "}
            {selectedService.rules}
          </p>
        </div>
      )}

      {/* Special Instructions */}
      <div className="mb-6">
        <label className="block text-[11px] font-semibold text-muted tracking-[0.8px] uppercase mb-2">
          Special Instructions
        </label>
        <textarea
          value={note}
          onChange={(e) => setNote(e.target.value)}
          placeholder="e.g. Pickup at terminal 2, need car seat for child…"
          rows={5}
          className="w-full bg-white border border-[#e0dfd8] rounded-[10px] px-4 py-3 text-[14px] text-[#1a1a1a] placeholder:text-[#ccc] outline-none focus:border-green-light resize-none leading-relaxed"
        />
      </div>

      {/* Submit */}
      <button
        onClick={handleSubmit}
        disabled={loading}
        className="w-full bg-green-mid text-white rounded-[10px] py-[14px] text-[15px] font-semibold transition active:opacity-80 disabled:opacity-60 disabled:cursor-not-allowed flex items-center justify-center gap-2"
      >
        {loading ? (
          <>
            <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
            Submitting…
          </>
        ) : (
          "Submit Transport Request"
        )}
      </button>
    </div>
  );
}