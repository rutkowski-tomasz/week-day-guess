import { formatDate, isLeap } from './DateHelpers';
import { getDoomsdayBreakdown, getKeyDay } from './Doomsday';

test('matches the actual week day for every date in the guessing range', () => {
    const mismatches: string[] = [];

    for (const date = new Date(1200, 0, 1); date.getFullYear() <= 2300; date.setDate(date.getDate() + 1)) {
        if (getDoomsdayBreakdown(date).weekDay !== date.getDay()) {
            mismatches.push(formatDate(date));
        }
    }

    expect(mismatches).toEqual([]);
});

test('breaks down each step of the calculation', () => {
    expect(getDoomsdayBreakdown(new Date(1482, 11, 23))).toEqual({
        referenceDay: 12,
        dayDifference: 11,
        dayOffset: 4,
        century: 1400,
        centuryReference: 1800,
        centuryOffset: 5,
        yearOfCentury: 82,
        twelves: 6,
        remainder: 10,
        leapYears: 2,
        offsets: [4, 5, 6, 10, 2],
        sum: 27,
        weekDay: 6,
    });
});

test('normalizes dates before the reference day', () => {
    expect(getDoomsdayBreakdown(new Date(2024, 0, 1))).toMatchObject({
        referenceDay: 4,
        dayDifference: -3,
        dayOffset: 4,
        weekDay: 1,
    });
});

describe.each([...Array(12)].map((_, i) => 1200 + i * 100))('facts used by the explanations in the %is', (century) => {
    const years = [...Array(century === 2300 ? 1 : 100)].map((_, i) => century + i);

    test('all key dates of a year fall on the same weekday', () => {
        years.forEach((year) => {
            const weekDays = [...Array(12)].map((_, month) => new Date(year, month, getKeyDay(year, month)).getDay());
            expect(new Set(weekDays).size).toBe(1);
        });
    });

    test('the key century is a multiple of 400 years away', () => {
        const { centuryReference } = getDoomsdayBreakdown(new Date(century, 5, 1));
        expect([1700, 1800, 1900, 2000]).toContain(centuryReference);
        expect(Math.abs(centuryReference - century) % 400).toBe(0);
    });

    test('the number of the century is the weekday of the key dates in its first year', () => {
        const keyDate = new Date(century, 11, getKeyDay(century, 11));
        expect(getDoomsdayBreakdown(keyDate).centuryOffset).toBe(keyDate.getDay());
    });

    test('the remaining years hold a leap year for every full four', () => {
        years.forEach((year) => {
            const { twelves, remainder, leapYears } = getDoomsdayBreakdown(new Date(year, 5, 1));
            const remaining = [...Array(remainder)].map((_, i) => century + twelves * 12 + i + 1);
            expect(remaining.filter(isLeap)).toEqual([...Array(leapYears)].map((_, i) => century + twelves * 12 + (i + 1) * 4));
        });
    });
});
