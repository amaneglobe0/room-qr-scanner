export default function Spinner() {
  return (
    <div className="flex flex-col items-center justify-center py-16 gap-3">
      <div className="w-8 h-8 border-[3px] border-green-pale border-t-green-mid rounded-full animate-spin" />
      <p className="text-[13px] text-muted">Loading…</p>
    </div>
  );
}
