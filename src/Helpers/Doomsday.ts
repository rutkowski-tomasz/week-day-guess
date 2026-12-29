import { isLeap } from './DateHelpers';

// Day of each month that always falls on the year's doomsday (January and February assume a common year)
const REFERENCE_DAYS = [3, 28, 14, 4, 9, 6, 11, 8, 5, 10, 7, 12];

/** The centuries worth remembering with the doomsday of their first year, all others match one of them */
export const KEY_CENTURIES = [
    { century: 1700, offset: 0 },
    { century: 1800, offset: 5 },
    { century: 1900, offset: 3 },
    { century: 2000, offset: 2 },
];

/** Day of the month that falls on the same weekday as the key dates of the other months */
export const getKeyDay = (year: number, month: number): number =>
    REFERENCE_DAYS[month] + (month < 2 && isLeap(year) ? 1 : 0);

export interface DoomsdayBreakdown {
    /** Day of the month used as the reference point */
    referenceDay: number;
    /** Days between the reference day and the date, negative when the date is earlier */
    dayDifference: number;
    /** dayDifference normalized to 0-6 */
    dayOffset: number;
    century: number;
    /** Key century that shares the same offset */
    centuryReference: number;
    centuryOffset: number;
    yearOfCentury: number;
    twelves: number;
    remainder: number;
    leapYears: number;
    /** The five numbers to add up, in the order they are calculated */
    offsets: number[];
    sum: number;
    /** Resulting day of the week, 0 is Sunday */
    weekDay: number;
}

export const getDoomsdayBreakdown = (date: Date): DoomsdayBreakdown => {
    const year = date.getFullYear();
    const month = date.getMonth();

    const referenceDay = getKeyDay(year, month);
    const dayDifference = date.getDate() - referenceDay;
    const dayOffset = ((dayDifference % 7) + 7) % 7;

    const yearOfCentury = year % 100;
    const century = year - yearOfCentury;
    // The pattern repeats every 400 years, 3 makes the 1700s the first of the four
    const { century: centuryReference, offset: centuryOffset } = KEY_CENTURIES[(century / 100 + 3) % 4];

    const twelves = Math.floor(yearOfCentury / 12);
    const remainder = yearOfCentury % 12;
    const leapYears = Math.floor(remainder / 4);

    const offsets = [dayOffset, centuryOffset, twelves, remainder, leapYears];
    const sum = offsets.reduce((total, offset) => total + offset, 0);

    return {
        referenceDay,
        dayDifference,
        dayOffset,
        century,
        centuryReference,
        centuryOffset,
        yearOfCentury,
        twelves,
        remainder,
        leapYears,
        offsets,
        sum,
        weekDay: sum % 7,
    };
};
