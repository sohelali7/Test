// 📅 Format Date: "2025-06-05" → "05/06/2025"
export function formatDate(dateStr?: string) {
  if (!dateStr) return "N/A";

  const date = new Date(dateStr);
  if (isNaN(date.getTime())) return "Invalid Date";

  const day = String(date.getDate()).padStart(2, "0");
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const year = date.getFullYear();

  return `${day}/${month}/${year}`;
}

// ⏰ Format Time: "09:30:00" → "09:30 AM"
export function formatTime(timeStr?: string) {
  if (!timeStr) return "";

  const [hourStr, minuteStr] = timeStr.split(":");
  if (!hourStr || !minuteStr) return "";

  const date = new Date();
  date.setHours(Number(hourStr));
  date.setMinutes(Number(minuteStr));
  date.setSeconds(0);

  let hours = date.getHours();
  const minutes = String(date.getMinutes()).padStart(2, "0");
  const ampm = hours >= 12 ? "PM" : "AM";

  hours = hours % 12 || 12;
  const formattedHours = String(hours).padStart(2, "0");

  return `${formattedHours}:${minutes} ${ampm}`;
}
