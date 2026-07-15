import { formatDateForInput } from '../../../utils/dateFormat.js';

const MS_PER_DAY = 24 * 60 * 60 * 1000;
const SIMULATED_TODAY = new Date('2025-01-24T00:00:00');

function isBusinessDay(date) {
  const day = date.getDay();
  return day !== 0 && day !== 6;
}

function addBusinessDays(startDate, businessDays) {
  const nextDate = new Date(startDate);
  let addedDays = 0;

  while (addedDays < businessDays) {
    nextDate.setDate(nextDate.getDate() + 1);
    if (isBusinessDay(nextDate)) {
      addedDays += 1;
    }
  }

  return nextDate;
}

function countBusinessDaysBetween(startDate, endDate) {
  const cursor = new Date(startDate);
  let days = 0;

  while (cursor < endDate) {
    cursor.setDate(cursor.getDate() + 1);
    if (isBusinessDay(cursor) && cursor <= endDate) {
      days += 1;
    }
  }

  return days;
}

export function calculateBusinessDeadline(deliveryDate, maxBusinessDays) {
  const startDate = new Date(`${deliveryDate}T00:00:00`);
  const dueDate = addBusinessDays(startDate, maxBusinessDays);
  const elapsedBusinessDays = Math.min(countBusinessDaysBetween(startDate, SIMULATED_TODAY), maxBusinessDays);
  const remainingBusinessDays = Math.max(maxBusinessDays - elapsedBusinessDays, 0);
  const progress = Math.min((elapsedBusinessDays / maxBusinessDays) * 100, 100);

  return {
    today: formatDateForInput(SIMULATED_TODAY),
    dueDate: formatDateForInput(dueDate),
    elapsedBusinessDays,
    remainingBusinessDays,
    maxBusinessDays,
    progress,
    isExpired: SIMULATED_TODAY > dueDate,
    isUrgent: remainingBusinessDays <= 2,
    calendarDaysInProcess: Math.round((SIMULATED_TODAY - startDate) / MS_PER_DAY),
  };
}
