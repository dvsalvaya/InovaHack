export function whatsappNumber(input?: string | null) {
  if (!input || !/^\+?[\d\s()-]+$/.test(input.trim())) return "";
  const digits = input.replace(/\D/g, "");
  const national = digits.length > 11 && digits.startsWith("55") ? digits.slice(2) : digits;
  if (input.trim().startsWith("+") && digits === national) return "";
  return /^[1-9]\d(?:9\d{8}|[2-5]\d{7})$/.test(national) ? "55" + national : "";
}
