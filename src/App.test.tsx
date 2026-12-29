import { fireEvent, render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import App from './App';
import * as DateHelpers from './Helpers/DateHelpers';

const clickButton = (name: string) => userEvent.click(screen.getByRole('button', { name }));

const getSteps = () => within(screen.getByRole('list')).getAllByRole('listitem').map((item) => item.textContent);

afterEach(() => {
    jest.restoreAllMocks();
});

test('renders call to action, a random date and a wheel of seven days', () => {
    render(<App />);
    expect(screen.getByRole('heading', { name: 'Which weekday is this?' })).toBeInTheDocument();
    expect(screen.getByTestId('date-to-guess')).toHaveTextContent(/^\d{2}\.\d{2}\.\d{4}$/);
    expect(screen.getAllByRole('button')).toHaveLength(7);
    expect(screen.queryByRole('list')).not.toBeInTheDocument();
});

describe('with 23.12.1482 (Saturday)', () => {
    let now: jest.SpyInstance;

    beforeEach(() => {
        jest.spyOn(DateHelpers, 'generateDate').mockReturnValue(new Date(1482, 11, 23));
        now = jest.spyOn(Date, 'now').mockReturnValue(0);
        render(<App />);
    });

    test('confirms a correct guess with its time', () => {
        now.mockReturnValue(75_900);
        clickButton('Saturday');

        expect(screen.getByRole('status')).toHaveTextContent("Yes, it's Saturday. Solved in 1 min 15 s.");
        expect(getSteps()).toHaveLength(6);
    });

    test('corrects an incorrect guess and explains the calculation', () => {
        now.mockReturnValue(1_000);
        clickButton('Monday');

        expect(screen.getByRole('status')).toHaveTextContent("It's Saturday, not Monday. Answered in 1 second.");
        expect(getSteps()).toEqual([
            "+4 11 days after 12.12, December's key date, minus a week",
            '+5 The 1400s start at 5, like the 2200s',
            '+6 6 twelves fit into 82',
            '+10 10 years remain',
            '+2 2 of those 10 are leap years',
            '27 3 weeks and 6 days after Sunday is Saturday',
        ]);
    });

    test.each(['Enter', ' '])('accepts a guess with the "%s" key', (key) => {
        fireEvent.keyDown(screen.getByRole('button', { name: 'Saturday' }), { key });
        expect(screen.getByRole('status')).toHaveTextContent("Yes, it's Saturday.");
    });

    test('accepts only one guess per date', () => {
        clickButton('Monday');
        userEvent.click(screen.getByText('Friday'));

        expect(screen.getByRole('status')).toHaveTextContent('not Monday');
        expect(screen.queryByRole('button', { name: 'Friday' })).not.toBeInTheDocument();
    });

    test('starts over with a new date', () => {
        clickButton('Monday');
        jest.spyOn(DateHelpers, 'generateDate').mockReturnValue(new Date(2024, 0, 1));
        now.mockReturnValue(20_000);
        clickButton('Next date');

        expect(screen.getByTestId('date-to-guess')).toHaveTextContent('01.01.2024');
        expect(screen.getByTestId('date-to-guess')).toHaveFocus();
        expect(screen.getByRole('status')).toBeEmptyDOMElement();
        expect(screen.getAllByRole('button')).toHaveLength(7);
        expect(screen.queryByRole('list')).not.toBeInTheDocument();

        now.mockReturnValue(23_000);
        clickButton('Monday');

        expect(screen.getByRole('status')).toHaveTextContent("Yes, it's Monday. Solved in 3 seconds.");
    });
});
