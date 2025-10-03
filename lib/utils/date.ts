import { format, addDays, startOfMonth, endOfMonth, eachDayOfInterval } from 'date-fns';
import { nl, enUS } from 'date-fns/locale';

/**
 * Get timezone for Amsterdam (Netherlands)
 */
export const AMSTERDAM_TIMEZONE = 'Europe/Amsterdam';

/**
 * Format date for Dutch invoices (dd-mm-yyyy)
 */
export function formatDutchDate(date: Date | string): string {
  const dateObj = typeof date === 'string' ? new Date(date) : date;
  return format(dateObj, 'dd-MM-yyyy');
}

/**
 * Format date for display based on locale
 */
export function formatDate(date: Date | string, locale: 'en' | 'nl' = 'en'): string {
  const dateObj = typeof date === 'string' ? new Date(date) : date;
  const dateLocale = locale === 'nl' ? nl : enUS;
  
  if (locale === 'nl') {
    return format(dateObj, 'dd-MM-yyyy', { locale: dateLocale });
  }
  return format(dateObj, 'MM/dd/yyyy', { locale: dateLocale });
}

/**
 * Calculate due date based on payment terms
 */
export function calculateDueDate(issueDate: Date, paymentTermsDays: number): Date {
  return addDays(issueDate, paymentTermsDays);
}

/**
 * Get month boundaries for reporting (Amsterdam timezone)
 */
export function getMonthBoundaries(year: number, month: number): {
  start: Date;
  end: Date;
  days: Date[];
} {
  const start = startOfMonth(new Date(year, month - 1));
  const end = endOfMonth(new Date(year, month - 1));
  const days = eachDayOfInterval({ start, end });
  
  return { start, end, days };
}

/**
 * Format datetime for display
 */
export function formatDateTime(date: Date | string, locale: 'en' | 'nl' = 'en'): string {
  const dateObj = typeof date === 'string' ? new Date(date) : date;
  const dateLocale = locale === 'nl' ? nl : enUS;
  
  if (locale === 'nl') {
    return format(dateObj, 'dd-MM-yyyy HH:mm', { locale: dateLocale });
  }
  return format(dateObj, 'MM/dd/yyyy HH:mm', { locale: dateLocale });
}

/**
 * Get current date in Amsterdam timezone
 */
export function getCurrentAmsterdamDate(): Date {
  return new Date(new Date().toLocaleString("en-US", { timeZone: AMSTERDAM_TIMEZONE }));
}