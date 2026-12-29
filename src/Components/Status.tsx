import { formatDuration, formatWeekDay } from '../Helpers/DateHelpers';
import './Status.scss';

export interface GuessResult {
    day: number;
    seconds: number;
}

interface StatusProps {
    weekDay: number;
    guess: GuessResult | null;
}

function Status({ weekDay, guess }: StatusProps) {
    const getStatus = ({ day, seconds }: GuessResult) => {
        const isCorrect = day === weekDay;

        return (
            <>
                <p className="headline">
                    {isCorrect
                        ? `Yes, it's ${formatWeekDay(weekDay)}.`
                        : `It's ${formatWeekDay(weekDay)}, not ${formatWeekDay(day)}.`}
                </p>{' '}
                <p>{isCorrect ? 'Solved' : 'Answered'} in {formatDuration(seconds)}.</p>
            </>
        );
    };

    return <div className="status" role="status">{guess && getStatus(guess)}</div>;
}

export default Status;
