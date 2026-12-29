export const DAYS_COUNT = 7;

const MS_PER_DAY = 24 * 60 * 60 * 1000;

const WEEK_DAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

const MONTHS = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December',
];

const pad = (value: number): string => value.toString().padStart(2, '0');

/** Picks a random day between 1 January of startYear and 31 December of endYear (inclusive). */
export const generateDate = (startYear = 1200, endYear = 2300): Date => {
    const daysCount = (Date.UTC(endYear + 1, 0, 1) - Date.UTC(startYear, 0, 1)) / MS_PER_DAY;
    // Noon keeps the calendar day stable if the device's time zone changes while guessing
    return new Date(startYear, 0, 1 + Math.floor(Math.random() * daysCount), 12);
};

export const formatDayMonth = (day: number, month: number): string => `${pad(day)}.${pad(month + 1)}`;

export const formatDate = (date: Date): string =>
    `${formatDayMonth(date.getDate(), date.getMonth())}.${date.getFullYear()}`;

export const formatWeekDay = (day: number): string => WEEK_DAYS[day] ?? 'Unknown day';

export const formatMonth = (month: number): string => MONTHS[month];

export const formatDuration = (seconds: number): string => {
    if (seconds < 60) {
        return `${seconds} ${seconds === 1 ? 'second' : 'seconds'}`;
    }

    return `${Math.floor(seconds / 60)} min ${seconds % 60} s`;
};

export const isLeap = (year: number): boolean => new Date(year, 1, 29).getDate() === 29;
