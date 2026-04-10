import { useEffect } from "react";

export default function CallReception() {

  useEffect(() => {
    // 📞 Auto trigger call
    window.location.href = "tel:+919012345678"; // apna number daalna
  }, []);

  return (
    <div className="flex items-center justify-center h-screen bg-[#f2f1ec]">
      <p className="text-sm text-gray-500">
        Connecting to reception...
      </p>
    </div>
  );
}