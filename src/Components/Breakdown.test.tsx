import { render, screen } from '@testing-library/react';
import { getDoomsdayBreakdown } from '../Helpers/Doomsday';
import Breakdown from './Breakdown';

const getSteps = (date: Date) => {
    render(<Breakdown date={date} breakdown={getDoomsdayBreakdown(date)} />);
    return screen.getAllByRole('listitem').map((item) => item.textContent);
};

test('counts backwards from a later reference date', () => {
    expect(getSteps(new Date(2024, 0, 1))).toEqual([
        '+4 01.01 is 3 days before 04.01, plus 7',
        '+2 The 2000s always add this',
        '+2 24 holds 2 twelves',
        '+0 0 years are left over',
        '+0 0 holds 0 leap years',
        '8 1 full turn from Sunday, then 1 more to Monday',
    ]);
});

test('uses singular forms and leaves out whole weeks when there are none', () => {
    expect(getSteps(new Date(2113, 2, 15))).toEqual([
        '+1 15.03 is 1 day after 14.03',
        '+0 The 2100s always add this',
        '+1 13 holds 1 twelve',
        '+1 1 year is left over',
        '+0 1 holds 0 leap years',
        '3 3 steps from Sunday to Wednesday',
    ]);
});

test('describes sums that end on Sunday', () => {
    expect(getSteps(new Date(2100, 2, 14))).toEqual(expect.arrayContaining([
        '+0 14.03 is the reference date of its month',
        '0 No steps, so it stays on Sunday',
    ]));
});

test('describes full turns that end on Sunday', () => {
    expect(getSteps(new Date(2024, 0, 7)).pop()).toBe('7 1 full turn from Sunday, back to Sunday');
});
