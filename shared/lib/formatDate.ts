import { format, parseISO } from "date-fns";
import { id } from "date-fns/locale";

/**
 * Format an ISO date string to a human-readable Indonesian date.
 * e.g. "2026-07-22T14:30:00.000Z" → "22 Jul 2026, 14:30"
 */
export function formatDate(isoString: string): string {
  const date = parseISO(isoString);
  return format(date, "dd MMM yyyy, HH:mm", { locale: id });
}
