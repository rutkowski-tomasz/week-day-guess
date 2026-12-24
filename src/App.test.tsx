import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import App from './App';
import * as DateHelpers from './Helpers/DateHelpers';

const clickButton = (name: string) => userEvent.click(screen.getByRole('button', { name }));

afterEach(() => {
    jest.restoreAllMocks();
});

test('renders call to action and a random date', () => {
    render(<App />);
    expect(screen.getByRole('heading', { name: 'What day of the week is this date?' })).toBeInTheDocument();
    expect(screen.getByTestId('date-to-guess')).toHaveTextContent(/^\d{2}\.\d{2}\.\d{4}$/);
    expect(screen.getAllByRole('button')).toHaveLength(7);
    expect(screen.queryByRole('table')).not.toBeInTheDocument();
});

describe('with 23.12.1482 (Saturday)', () => {
    let now: jest.SpyInstance;

    beforeEach(() => {
        jest.spyOn(DateHelpers, 'generateDate').mockReturnValue(new Date(1482, 11, 23));
        now = jest.spyOn(Date, 'now').mockReturnValue(0);
        render(<App />);
    });

    test('confirms a correct guess with its time and breakdown', () => {
        now.mockReturnValue(75_900);
        clickButton('Saturday');

        expect(screen.getByRole('status')).toHaveTextContent("Correct, it's Saturday, guess took 75 seconds");
        expect(screen.getByRole('row', { name: /23\.12 is \+4 11 days after 12\.12/ })).toBeInTheDocument();
        expect(screen.getByRole('row', { name: /Sum is \+27 27 mod 7 = 6, Saturday/ })).toBeInTheDocument();
    });

    test('corrects an incorrect guess', () => {
        now.mockReturnValue(1_000);
        clickButton('Monday');

        expect(screen.getByRole('status')).toHaveTextContent("Incorrect, it's Saturday, not Monday, guess took 1 second");
        expect(screen.getAllByRole('row').map((row) => row.textContent)).toEqual([
            '23.12 is+411 days after 12.12',
            '1400 is+5same as 2200',
            '82 has+6full twelves',
            '82 has+10years left over',
            '10 has+2leap years',
            'Sum is+2727 mod 7 = 6, Saturday',
        ]);
    });

    test('starts over with a new date', () => {
        clickButton('Monday');
        jest.spyOn(DateHelpers, 'generateDate').mockReturnValue(new Date(2024, 0, 1));
        now.mockReturnValue(20_000);
        clickButton('New guess');

        expect(screen.getByTestId('date-to-guess')).toHaveTextContent('01.01.2024');
        expect(screen.getByTestId('date-to-guess')).toHaveFocus();
        expect(screen.getByRole('status')).toBeEmptyDOMElement();
        expect(screen.getAllByRole('button')).toHaveLength(7);
        expect(screen.queryByRole('table')).not.toBeInTheDocument();

        now.mockReturnValue(23_000);
        clickButton('Monday');

        expect(screen.getByRole('status')).toHaveTextContent("Correct, it's Monday, guess took 3 seconds");
        expect(screen.getByRole('row', { name: /01\.01 is \+4 3 days before 04\.01/ })).toBeInTheDocument();
    });
});
