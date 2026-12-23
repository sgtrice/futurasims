const WEEKDAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const MONTHS = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];
const MONTHS_SHORT = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

function parse(dateString) {
  if (!dateString) return null;
  const [year, month, day] = dateString.split("-").map(Number);
  if (!year || !month || !day) return null;
  return new Date(Date.UTC(year, month - 1, day));
}

export function formatDay(dateString) {
  const date = parse(dateString);
  if (!date) return { weekday: "", day: "", month: "", full: "" };
  const day = date.getUTCDate();
  return {
    weekday: WEEKDAYS[date.getUTCDay()],
    day: String(day).padStart(2, "0"),
    month: MONTHS_SHORT[date.getUTCMonth()],
    full: `${WEEKDAYS[date.getUTCDay()]} ${day} ${MONTHS_SHORT[date.getUTCMonth()]}`,
  };
}

export function formatLongDate(dateString) {
  const date = parse(dateString);
  if (!date) return "";
  return `${MONTHS[date.getUTCMonth()]} ${date.getUTCDate()}, ${date.getUTCFullYear()}`;
}

export function monthKey(dateString) {
  const date = parse(dateString);
  if (!date) return "";
  return `${date.getUTCFullYear()}-${String(date.getUTCMonth() + 1).padStart(2, "0")}`;
}

export function monthLabel(key) {
  if (!key) return "";
  const [year, month] = key.split("-").map(Number);
  return `${MONTHS[month - 1]} ${year}`;
}

export function todayLabel() {
  const now = new Date();
  return `${MONTHS_SHORT[now.getMonth()]} ${now.getDate()}, ${now.getFullYear()}`;
}

export function isUpcoming(dateString, reference = new Date()) {
  const date = parse(dateString);
  if (!date) return false;
  const today = Date.UTC(reference.getFullYear(), reference.getMonth(), reference.getDate());
  return date.getTime() >= today;
}