const weekdayNames = ["sunday", "monday", "tuesday", "wednesday", "thursday", "friday", "saturday"];

export function getAllowedDays(value) {
  if (typeof value !== "string") return new Set();
  const tokens = value.toLowerCase().split(/[,/&]+/).map((token) => token.trim()).filter(Boolean);
  return new Set(tokens.flatMap((token) => {
    const index = weekdayNames.findIndex((name) => name.startsWith(token.slice(0, 3)));
    return index < 0 ? [] : [index];
  }));
}

export function parseLocalDate(value) {
  if (typeof value !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return null;
  const [year, month, day] = value.split("-").map(Number);
  const date = new Date(year, month - 1, day);
  return date.getFullYear() === year && date.getMonth() === month - 1 && date.getDate() === day
    ? date
    : null;
}

export function toDateKey(date) {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
}

export function formatDate(date) {
  if (!date) return "Date not configured";
  return date.toLocaleDateString("en-IN", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

export function getNextBatchClass(batch, now = new Date()) {
  if (!batch?.startDate || !batch?.endDate || !batch?.days || !batch?.startTime) return null;
  if (["Completed", "Cancelled", "Draft"].includes(batch.status)) return null;

  const allowedDays = getAllowedDays(batch.days);
  const batchStart = parseLocalDate(batch.startDate);
  const batchEnd = parseLocalDate(batch.endDate);
  if (!allowedDays.size || !batchStart || !batchEnd || batchEnd < batchStart) return null;

  const candidate = new Date(Math.max(startOfDay(now).getTime(), batchStart.getTime()));
  for (let offset = 0; offset < 370 && candidate <= batchEnd; offset += 1) {
    if (allowedDays.has(candidate.getDay())) {
      return {
        date: new Date(candidate),
        dateKey: toDateKey(candidate),
        dateLabel: formatDate(candidate),
      };
    }
    candidate.setDate(candidate.getDate() + 1);
  }
  return null;
}

export function getMonthEvents(batchItems, year, month) {
  const monthStart = new Date(year, month, 1);
  const monthEnd = new Date(year, month + 1, 0);
  return batchItems.flatMap((item) => {
    const { batch } = item;
    if (!batch.startDate || !batch.endDate || !batch.days || ["Completed", "Cancelled", "Draft"].includes(batch.status)) return [];
    const batchStart = parseLocalDate(batch.startDate);
    const batchEnd = parseLocalDate(batch.endDate);
    const allowedDays = getAllowedDays(batch.days);
    if (!batchStart || !batchEnd || !allowedDays.size) return [];

    const first = new Date(Math.max(monthStart.getTime(), batchStart.getTime()));
    const last = new Date(Math.min(monthEnd.getTime(), batchEnd.getTime()));
    const events = [];
    for (const date = new Date(first); date <= last; date.setDate(date.getDate() + 1)) {
      if (allowedDays.has(date.getDay())) {
        events.push({
          ...item,
          date: new Date(date),
          dateKey: toDateKey(date),
        });
      }
    }
    return events;
  });
}

export function getUpcomingBatchItems(batches) {
  return batches
    .map((item) => ({ ...item, nextClass: getNextBatchClass(item.batch) }))
    .filter((item) => item.nextClass)
    .sort((left, right) => left.nextClass.date - right.nextClass.date);
}

function startOfDay(date) {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate());
}
