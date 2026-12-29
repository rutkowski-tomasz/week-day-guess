import { formatDate, formatDayMonth, formatDuration, formatWeekDay, generateDate, isLeap } from './DateHelpers';

afterEach(() => {
    jest.restoreAllMocks();
});

test.each([
    ['first', 0, '01.01.1200'],
    ['last', 1 - Number.EPSILON, '31.12.2300'],
])('generates the %s day of the range', (_, random, expected) => {
    jest.spyOn(Math, 'random').mockReturnValue(random);
    const date = generateDate();
    expect(formatDate(date)).toBe(expected);
    expect(date.getHours()).toBe(12);
});

test('pads day and month', () => {
    expect(formatDate(new Date(1905, 2, 7))).toBe('07.03.1905');
    expect(formatDayMonth(4, 3)).toBe('04.04');
});

test('formats week days starting from Sunday', () => {
    expect(formatWeekDay(0)).toBe('Sunday');
    expect(formatWeekDay(6)).toBe('Saturday');
    expect(formatWeekDay(7)).toBe('Unknown day');
});

test.each([[0, '0 seconds'], [1, '1 second'], [59, '59 seconds'], [60, '1 min 0 s'], [3_725, '62 min 5 s']])('formats %i s as %s', (seconds, expected) => {
    expect(formatDuration(seconds)).toBe(expected);
});

test.each([[1900, false], [2000, true], [2023, false], [2024, true]])('isLeap(%i) is %s', (year, expected) => {
    expect(isLeap(year)).toBe(expected);
});
