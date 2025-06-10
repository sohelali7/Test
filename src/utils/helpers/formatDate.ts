export function formatDateTime(isoDateString: string, type: "date" | "time" | "datetime") {
  const date = new Date(isoDateString);

  const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  const day = date.getDate();
  const month = months[date.getMonth()];
  const year = date.getFullYear();

  let hours = date.getHours();
  const minutes = date.getMinutes().toString().padStart(2, "0");
  const amPm = hours >= 12 ? "PM" : "AM";

  hours = hours % 12 || 12; // Convert 24-hour to 12-hour format
  const formattedHours = hours.toString().padStart(2, "0");

  if (type === "date") return `${day} ${month} ${year}`;
  if (type === "time") return `${formattedHours}:${minutes} ${amPm}`;
  if (type === "datetime") return `${day} ${month} ${year} ${formattedHours}:${minutes} ${amPm}`;

  return "";
}
