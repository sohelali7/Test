export function formatDate(isoDateString: string) {
  const date = new Date(isoDateString);

  // const months = [
  //   "Jan",
  //   "Feb",
  //   "Mar",
  //   "Apr",
  //   "May",
  //   "Jun",
  //   "Jul",
  //   "Aug",
  //   "Sep",
  //   "Oct",
  //   "Nov",
  //   "Dec",
  // ];

  const day = date.getDate();
  const monthNumber = date.getMonth() + 1; // 0-based index
  const year = date.getFullYear();

  const formattedDay = String(day).padStart(2, "0");
  const formattedMonth = String(monthNumber).padStart(2, "0");

  return `${formattedDay}/${formattedMonth}/${year}`; // dd/mm/yyyy format
}
