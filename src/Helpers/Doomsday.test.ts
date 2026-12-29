import { formatDate } from './DateHelpers';
import { getDoomsdayBreakdown } from './Doomsday';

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
        centuryReference: 2200,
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
