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
        '+0 The 2100s start at 0, like the 1700s',
        '+1 1 twelve fits into 17',
        '+5 5 years remain',
        '+1 1 of those 5 is a leap year',
        '8 1 week and 1 day after Sunday is Monday',
    ]);
});

test('describes years below twelve', () => {
    expect(getSteps(new Date(2101, 2, 28))).toEqual([
        "+0 14 days after 14.03, March's key date, minus 2 weeks",
        '+0 The 2100s start at 0, like the 1700s',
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

describe('explanations', () => {
    const openTerm = (date: Date, name: string) => {
        render(<Breakdown date={date} breakdown={getDoomsdayBreakdown(date)} />);
        const term = screen.getByRole('button', { name });
        userEvent.click(term);
        return document.getElementById(term.getAttribute('aria-controls') as string) as HTMLElement;
    };

    const getTable = (explanation: HTMLElement) =>
        Array.from(explanation.querySelectorAll('dl > div'))
            .map((item) => Array.from(item.children).map((child) => child.textContent).join(' '));

    const getCurrent = (explanation: HTMLElement) => explanation.querySelector('.current')?.textContent;

    const december = new Date(1482, 11, 23);

    test('lists the key dates', () => {
        const explanation = openTerm(december, "December's key date");
        expect(getTable(explanation)).toEqual([
            'Jan 03.01', 'Feb 28.02', 'Mar 14.03', 'Apr 04.04', 'May 09.05', 'Jun 06.06',
            'Jul 11.07', 'Aug 08.08', 'Sep 05.09', 'Oct 10.10', 'Nov 07.11', 'Dec 12.12',
        ]);
        expect(getCurrent(explanation)).toBe('Dec12.12');
        expect(explanation).toHaveTextContent('In leap years, January and February are a day later.');
    });

    test('lists the key dates of a leap year', () => {
        const explanation = openTerm(new Date(2024, 0, 1), "January's key date");
        expect(getTable(explanation).slice(0, 3)).toEqual(['Jan 04.01', 'Feb 29.02', 'Mar 14.03']);
        expect(explanation).toHaveTextContent('2024 is a leap year');
    });

    test.each([
        [december, 'minus a week', 'So 11 days after is the same as 4 days after, which is easier to add.'],
        [new Date(2024, 0, 1), 'plus a week', 'So 3 days before is the same as 4 days after, which is easier to add.'],
        [new Date(2101, 2, 28), 'minus 2 weeks', 'So 14 days after is the same as the key date itself, with nothing to add.'],
    ])('explains the change by whole weeks for %s', (date, name, text) => {
        expect(openTerm(date, name)).toHaveTextContent(text);
    });

    test('lists the key centuries', () => {
        const explanation = openTerm(december, 'like the 1800s');
        expect(getTable(explanation)).toEqual(['1700s 0', '1800s 5', '1900s 3', '2000s 2']);
        expect(getCurrent(explanation)).toBe('1800s5');
        expect(explanation).toHaveTextContent('key dates in 1400: 5 is Friday. It repeats every 400 years: 1400 + 400 = 1800.');
    });

    test('counts back to the key century of a later one', () => {
        const explanation = openTerm(new Date(2222, 1, 22), 'like the 1800s');
        expect(explanation).toHaveTextContent('It repeats every 400 years: 2200 - 400 = 1800.');
    });

    test('lists the key centuries for a key century itself', () => {
        expect(openTerm(new Date(2024, 0, 1), '2000s')).toHaveTextContent(/It repeats every 400 years\.$/);
    });

    test.each([
        ['twelves', 'each twelve adds just 1'],
        ['10 years', 'After the twelves you have 82 - 6 × 12 = 10 left.'],
        ['leap years', 'that remain, here 1476 and 1480.'],
        ['after Sunday', 'take away the full weeks: 27 - 3 × 7 = 6.'],
    ])('explains "%s"', (name, text) => {
        expect(openTerm(december, name)).toHaveTextContent(text);
    });

    test.each([
        ['No years', /moves the weekday by 1\.$/],
        ['leap years', /that remain\.$/],
        ['stays Sunday', /back at Sunday\.$/],
    ])('leaves out the calculation of "%s" when there is nothing to add', (name, text) => {
        expect(openTerm(new Date(2100, 2, 14), name)).toHaveTextContent(text);
    });

    test.each([
        ['another click', () => userEvent.click(screen.getByRole('button', { name: 'twelves' }))],
        ['the Escape key', () => userEvent.keyboard('{esc}')],
        ['the next term', () => userEvent.tab()],
    ])('closes with %s', (_, close) => {
        const explanation = openTerm(december, 'twelves');
        expect(screen.getByRole('button', { name: 'twelves' })).toHaveAttribute('aria-expanded', 'true');
        close();
        expect(explanation).not.toBeInTheDocument();
        expect(screen.getByRole('button', { name: 'twelves' })).toHaveAttribute('aria-expanded', 'false');
    });
});
