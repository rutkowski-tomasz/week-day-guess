import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { getDoomsdayBreakdown } from '../Helpers/Doomsday';
import Breakdown from './Breakdown';

const getSteps = (date: Date) => {
    render(<Breakdown date={date} breakdown={getDoomsdayBreakdown(date)} />);
    return screen.getAllByRole('listitem').map((item) => item.textContent);
};

test('counts backwards from a later key date', () => {
    expect(getSteps(new Date(2024, 0, 1))).toEqual([
        "+4 3 days before 04.01, January's key date, plus a week",
        '+2 The 2000s start at 2',
        '+2 2 twelves fit into 24',
        '+0 No years remain',
        '+0 So no leap years either',
        '8 1 week and 1 day after Sunday is Monday',
    ]);
});

test('uses singular forms and leaves out weeks when there are none', () => {
    expect(getSteps(new Date(2117, 2, 15))).toEqual([
        "+1 1 day after 14.03, March's key date",
        '+0 The 2100s start at 0',
        '+1 1 twelve fits into 17',
        '+5 5 years remain',
        '+1 1 of those 5 is a leap year',
        '8 1 week and 1 day after Sunday is Monday',
    ]);
});

test('describes years below twelve', () => {
    expect(getSteps(new Date(2101, 2, 28))).toEqual([
        "+0 14 days after 14.03, March's key date, minus 2 weeks",
        '+0 The 2100s start at 0',
        '+0 No twelves fit into 1',
        '+1 1 year remains',
        '+0 No leap years among them',
        '1 1 day after Sunday is Monday',
    ]);
});

test('describes sums that end on Sunday', () => {
    expect(getSteps(new Date(2100, 2, 14))).toEqual(expect.arrayContaining([
        "+0 14.03 is March's key date",
        '0 Nothing to add, so it stays Sunday',
    ]));
});

test('describes whole weeks that end on Sunday', () => {
    expect(getSteps(new Date(2024, 0, 7)).pop()).toBe('7 1 week after Sunday is Sunday again');
});

describe('key centuries', () => {
    const renderCentury = (year: number) => {
        const date = new Date(year, 0, 1);
        render(<Breakdown date={date} breakdown={getDoomsdayBreakdown(date)} />);
        return screen.getByRole('button');
    };

    test('explains which key century to use', () => {
        const term = renderCentury(1482);
        expect(term).toHaveTextContent('like the 2200s');
        expect(term).toHaveAttribute('aria-expanded', 'false');

        userEvent.click(term);

        expect(term).toHaveAttribute('aria-expanded', 'true');
        expect(screen.getAllByRole('term').map((item) => item.textContent)).toEqual(['2000s', '2100s', '2200s', '2300s']);
        expect(screen.getAllByRole('definition').map((item) => item.textContent)).toEqual(['2', '0', '5', '3']);
        expect(screen.getByText(/The numbers repeat every 400 years/)).toHaveTextContent('400 years: 1400 + 800 = 2200.');
    });

    test('is also available for a key century itself', () => {
        userEvent.click(renderCentury(2024));
        expect(screen.getByText('The numbers repeat every 400 years.')).toBeInTheDocument();
    });

    test.each([
        ['another click', () => userEvent.click(screen.getByRole('button'))],
        ['the Escape key', () => userEvent.keyboard('{esc}')],
    ])('closes with %s', (_, close) => {
        userEvent.click(renderCentury(1482));
        close();
        expect(screen.queryByText('Key centuries to remember')).not.toBeInTheDocument();
    });
});
