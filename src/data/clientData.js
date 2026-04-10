// ── Hardcoded Client Data ─────────────────────────────────────────────────────
// Each entry: { room, phone }
// Room number + phone number dono match hone chahiye tab hi app open hoga.

export const CLIENTS = [
  { room: "100",        phone: "1234567890" },
  { room: "101",        phone: "9876543210" },
  { room: "102",        phone: "9812345678" },
  { room: "103",        phone: "9898989898" },
  { room: "201",        phone: "9123456789" },
  { room: "202",        phone: "9234567890" },
  { room: "203",        phone: "9345678901" },
  { room: "204",        phone: "9456789012" },
  { room: "205",        phone: "9567890123" },
  { room: "301",        phone: "9678901234" },
  { room: "302",        phone: "9789012345" },
  { room: "303",        phone: "9890123456" },
  { room: "304",        phone: "9901234567" },
  { room: "Penthouse",  phone: "9111111111" },
  { room: "Suite A",    phone: "9222222222" },
  { room: "Suite B",    phone: "9333333333" },
  { room: "Table 5",    phone: "9444444444" },
  { room: "Table 12",   phone: "9555555555" },
];

// Helper function — room + phone match check karta hai
export const verifyClient = (room, phone) => {
  const trimmedRoom  = room.trim().toLowerCase();
  const trimmedPhone = phone.trim();
  return CLIENTS.some(
    (c) =>
      c.room.toLowerCase() === trimmedRoom &&
      c.phone === trimmedPhone
  );
};