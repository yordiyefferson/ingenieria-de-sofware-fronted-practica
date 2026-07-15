const shortDateFormatter = new Intl.DateTimeFormat('es-PE', {
  day: '2-digit',
  month: 'short',
  year: 'numeric',
});

export function formatShortDate(dateValue) {
  const date = new Date(`${dateValue}T00:00:00`);
  return shortDateFormatter.format(date).replace('.', '');
}

export function formatDateForInput(date) {
  return date.toISOString().slice(0, 10);
}
