export interface CalendarDuration {
  years: number;
  months: number;
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  totalDays: number;
}

export interface RecurringCountdown {
  isToday: boolean;
  targetDate: Date;
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  occurrenceNumber: number; // e.g., 4th anniversary
}

export interface UnlockCountdown {
  isUnlocked: boolean;
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  formattedSummary: string;
}

export function isLeapYear(year: number): boolean {
  return (year % 4 === 0 && year % 100 !== 0) || year % 400 === 0;
}

function getDaysInMonth(year: number, monthIndex0: number): number {
  return new Date(year, monthIndex0 + 1, 0).getDate();
}

export function calculateCalendarDuration(startIso: string, now: Date): CalendarDuration {
  const start = new Date(startIso);
  if (Number.isNaN(start.getTime()) || now.getTime() <= start.getTime()) {
    return { years: 0, months: 0, days: 0, hours: 0, minutes: 0, seconds: 0, totalDays: 0 };
  }

  let years = now.getFullYear() - start.getFullYear();
  let months = now.getMonth() - start.getMonth();
  let days = now.getDate() - start.getDate();
  let hours = now.getHours() - start.getHours();
  let minutes = now.getMinutes() - start.getMinutes();
  let seconds = now.getSeconds() - start.getSeconds();

  if (seconds < 0) {
    seconds += 60;
    minutes -= 1;
  }
  if (minutes < 0) {
    minutes += 60;
    hours -= 1;
  }
  if (hours < 0) {
    hours += 24;
    days -= 1;
  }
  if (days < 0) {
    // Days in the month preceding `now`
    const prevMonthDate = new Date(now.getFullYear(), now.getMonth(), 0);
    days += prevMonthDate.getDate();
    months -= 1;
  }
  if (months < 0) {
    months += 12;
    years -= 1;
  }

  const totalDays = Math.floor((now.getTime() - start.getTime()) / (1000 * 60 * 60 * 24));

  return { years, months, days, hours, minutes, seconds, totalDays };
}

export function getNextRecurringCelebration(
  month1to12: number,
  day: number,
  originYear: number,
  now: Date
): RecurringCountdown {
  const currentYear = now.getFullYear();

  const buildTarget = (yr: number): Date => {
    const maxDay = getDaysInMonth(yr, month1to12 - 1);
    const clampedDay = Math.min(day, maxDay);
    return new Date(yr, month1to12 - 1, clampedDay, 0, 0, 0, 0);
  };

  let target = buildTarget(currentYear);
  const isToday =
    now.getFullYear() === target.getFullYear() &&
    now.getMonth() === target.getMonth() &&
    now.getDate() === target.getDate();

  if (!isToday && now.getTime() >= target.getTime()) {
    target = buildTarget(currentYear + 1);
  }

  const diffMs = Math.max(0, target.getTime() - now.getTime());
  const totalSec = Math.floor(diffMs / 1000);
  const days = Math.floor(totalSec / 86400);
  const hours = Math.floor((totalSec % 86400) / 3600);
  const minutes = Math.floor((totalSec % 3600) / 60);
  const seconds = totalSec % 60;

  return {
    isToday,
    targetDate: target,
    days,
    hours,
    minutes,
    seconds,
    occurrenceNumber: Math.max(1, target.getFullYear() - originYear),
  };
}

export function getCountdownToIso(unlockAtIso: string, now: Date): UnlockCountdown {
  const target = new Date(unlockAtIso);
  if (Number.isNaN(target.getTime())) {
    return {
      isUnlocked: true,
      days: 0,
      hours: 0,
      minutes: 0,
      seconds: 0,
      formattedSummary: 'Terbuka',
    };
  }

  const diffMs = target.getTime() - now.getTime();
  if (diffMs <= 0) {
    return {
      isUnlocked: true,
      days: 0,
      hours: 0,
      minutes: 0,
      seconds: 0,
      formattedSummary: 'Siap Dibuka',
    };
  }

  const totalSec = Math.floor(diffMs / 1000);
  const days = Math.floor(totalSec / 86400);
  const hours = Math.floor((totalSec % 86400) / 3600);
  const minutes = Math.floor((totalSec % 3600) / 60);
  const seconds = totalSec % 60;

  const pad = (n: number) => String(n).padStart(2, '0');
  let formattedSummary = `${pad(hours)}j ${pad(minutes)}m ${pad(seconds)}d`;
  if (days >= 365) {
    const yrs = Math.floor(days / 365);
    const remDays = days % 365;
    formattedSummary = `${yrs} thn ${remDays} hr ${pad(hours)}j`;
  } else if (days > 0) {
    formattedSummary = `${days} hr ${pad(hours)}j ${pad(minutes)}m`;
  }

  return {
    isUnlocked: false,
    days,
    hours,
    minutes,
    seconds,
    formattedSummary,
  };
}

const MONTH_NAMES_ID = [
  'Jan',
  'Feb',
  'Mar',
  'Apr',
  'Mei',
  'Jun',
  'Jul',
  'Agu',
  'Sep',
  'Okt',
  'Nov',
  'Des',
];

const FULL_MONTH_NAMES_ID = [
  'Januari',
  'Februari',
  'Maret',
  'April',
  'Mei',
  'Juni',
  'Juli',
  'Agustus',
  'September',
  'Oktober',
  'November',
  'Desember',
];

export function formatIndonesianDate(isoOrDate: string | Date, includeTime = false): string {
  const d = typeof isoOrDate === 'string' ? new Date(isoOrDate) : isoOrDate;
  if (Number.isNaN(d.getTime())) return '-';
  const day = d.getDate();
  const month = MONTH_NAMES_ID[d.getMonth()];
  const year = d.getFullYear();
  if (!includeTime) {
    return `${day} ${month} ${year}`;
  }
  const hh = String(d.getHours()).padStart(2, '0');
  const mm = String(d.getMinutes()).padStart(2, '0');
  return `${day} ${month} ${year}, ${hh}:${mm}`;
}

export function formatFullIndonesianDate(isoOrDate: string | Date): string {
  const d = typeof isoOrDate === 'string' ? new Date(isoOrDate) : isoOrDate;
  if (Number.isNaN(d.getTime())) return '-';
  return `${d.getDate()} ${FULL_MONTH_NAMES_ID[d.getMonth()]} ${d.getFullYear()}`;
}

export function toLocalDateTimeInputValue(date: Date): string {
  const pad = (n: number) => String(n).padStart(2, '0');
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}T${pad(
    date.getHours()
  )}:${pad(date.getMinutes())}`;
}
