import { categoryMeta, type CategoryId, type EventItem } from '../data/events';

const MONTHS = [
  'stycznia',
  'lutego',
  'marca',
  'kwietnia',
  'maja',
  'czerwca',
  'lipca',
  'sierpnia',
  'września',
  'października',
  'listopada',
  'grudnia',
];

const MONTHS_SHORT = [
  'STY',
  'LUT',
  'MAR',
  'KWI',
  'MAJ',
  'CZE',
  'LIP',
  'SIE',
  'WRZ',
  'PAŹ',
  'LIS',
  'GRU',
];

const WEEKDAYS = [
  'niedziela',
  'poniedziałek',
  'wtorek',
  'środa',
  'czwartek',
  'piątek',
  'sobota',
];

/** Data jako Date UTC (bez przesunięcia strefowego). */
export function parseDate(date: string): Date {
  const [y, m, d] = date.split('-').map(Number);
  return new Date(Date.UTC(y, m - 1, d));
}

export function formatDateLong(date: string): string {
  const dt = parseDate(date);
  return `${dt.getUTCDate()} ${MONTHS[dt.getUTCMonth()]} ${dt.getUTCFullYear()}`;
}

export function formatDateShort(date: string): string {
  const dt = parseDate(date);
  return `${dt.getUTCDate()} ${MONTHS_SHORT[dt.getUTCMonth()]} ${dt.getUTCFullYear()}`;
}

export function weekdayName(date: string): string {
  return WEEKDAYS[parseDate(date).getUTCDay()];
}

export function dayNumber(date: string): string {
  return String(parseDate(date).getUTCDate());
}

export function monthShort(date: string): string {
  return MONTHS_SHORT[parseDate(date).getUTCMonth()];
}

export function categoryLabel(id: CategoryId): string {
  return categoryMeta(id).label;
}

/** Liczba dni do wydarzenia (ujemna — jeśli już minęło). */
export function daysUntil(date: string, today: Date = new Date()): number {
  const todayUtc = Date.UTC(today.getFullYear(), today.getMonth(), today.getDate());
  return Math.round((parseDate(date).getTime() - todayUtc) / 86400000);
}

/** Wydarzenia, które jeszcze się nie rozpoczęły (posortowane od najbliższych). */
export function upcoming(events: EventItem[], today: Date = new Date()): EventItem[] {
  const todayUtc = Date.UTC(today.getFullYear(), today.getMonth(), today.getDate());
  return events
    .filter((e) => parseDate(e.date).getTime() >= todayUtc)
    .sort((a, b) => a.date.localeCompare(b.date) || a.time.localeCompare(b.time));
}
