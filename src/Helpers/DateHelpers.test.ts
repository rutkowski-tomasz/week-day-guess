import { formatDate, formatDayMonth, formatWeekDay, isLeap } from './DateHelpers';

test('pads day and month', () => {
    expect(formatDate(new Date(1905, 2, 7))).toBe('07.03.1905');
    expect(formatDayMonth(4, 3)).toBe('04.04');
});

test('formats week days starting from Sunday', () => {
    expect(formatWeekDay(0)).toBe('Sunday');
    expect(formatWeekDay(6)).toBe('Saturday');
    expect(formatWeekDay(7)).toBe('Unknown day');
});

test.each([[1900, false], [2000, true], [2023, false], [2024, true]])('isLeap(%i) is %s', (year, expected) => {
    expect(isLeap(year)).toBe(expected);
});
