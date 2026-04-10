import { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { submitRoomServiceRequest, resetStatus } from "../features/roomService/roomServiceSlice";
import { ROOM_SERVICE_TYPES } from "../data/menuData";
import { toast } from "react-toastify";
import { useApp } from "../hooks/useApp"; // <-- import

export default function RoomServicePage() {
  const dispatch = useDispatch();
  const { loading, success, error } = useSelector((s) => s.roomService);
  const roomId = useSelector((s) => s.app.roomId);
  const { handleBack } = useApp(); // <-- SPA back

  const [type, setType] = useState(ROOM_SERVICE_TYPES[0]);
  const [note, setNote] = useState("");

  useEffect(() => {
    if (success) {
      toast(`✅ Request for "${type}" sent!`);
      setNote("");
      dispatch(resetStatus());
    }
    if (error) {
      toast("❌ Something went wrong. Please try again.");
      dispatch(resetStatus());
    }
  }, [success, error, dispatch, type]);

  const handleSubmit = () => {
    if (!type) return;
    dispatch(submitRoomServiceRequest({ type, note, room: roomId }));
  };

  return (
    <div className="fade-in pb-[80px] px-5 pt-5">
      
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
          <h2 className="text-[1.35rem] font-bold">Room Service</h2>
          <p className="text-[13px] text-muted mt-[2px]">
            What can we bring to your room?
          </p>
        </div>
      </div>

      {/* Request Type */}
      <div className="mb-5">
        <label className="block text-[11px] font-semibold text-muted tracking-[0.8px] uppercase mb-2">
          Request Type
        </label>
        <div className="relative">
          <select
            value={type}
            onChange={(e) => setType(e.target.value)}
            className="w-full bg-white border border-[#e0dfd8] rounded-[10px] px-4 py-3 text-[14px] text-[#1a1a1a] appearance-none outline-none focus:border-green-light cursor-pointer"
          >
            {ROOM_SERVICE_TYPES.map((t) => (
              <option key={t} value={t}>{t}</option>
            ))}
          </select>
          <i className="bi bi-chevron-down absolute right-4 top-1/2 -translate-y-1/2 text-muted text-[12px] pointer-events-none" />
        </div>
      </div>

      {/* Special Instructions */}
      <div className="mb-6">
        <label className="block text-[11px] font-semibold text-muted tracking-[0.8px] uppercase mb-2">
          Special Instructions
        </label>
        <textarea
          value={note}
          onChange={(e) => setNote(e.target.value)}
          placeholder="e.g. Please deliver quickly, need 2 extra towels…"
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
          "Submit Request"
        )}
      </button>
    </div>
  );
}