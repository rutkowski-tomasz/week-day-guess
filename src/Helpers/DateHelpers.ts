const WEEK_DAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

const pad = (value: number): string => value.toString().padStart(2, '0');

export const generateDate = (startYear = 1200, endYear = 2300): Date => {
    const startDate = new Date(startYear, 1, 1);
    const endDate = new Date(endYear, 12, 31);

    const diff = endDate.getTime() - startDate.getTime();
    return new Date(startDate.getTime() + (Math.random() * diff));
};

export const formatDayMonth = (day: number, month: number): string => `${pad(day)}.${pad(month + 1)}`;

export const formatDate = (date: Date): string =>
    `${formatDayMonth(date.getDate(), date.getMonth())}.${date.getFullYear()}`;

export const formatWeekDay = (day: number): string => WEEK_DAYS[day] ?? 'Unknown day';

export const isLeap = (year: number): boolean => new Date(year, 1, 29).getDate() === 29;
