import { formatWeekDay } from '../Helpers/DateHelpers';
import './Status.scss';

export interface GuessResult {
    day: number;
    seconds: number;
}

interface StatusProps {
    date: Date;
    guess: GuessResult | null;
}

function Status({ date, guess }: StatusProps) {
    const getStatus = () => {
        if (guess === null) {
            return null;
        }

        const correctDay = <b>{formatWeekDay(date.getDay())}</b>;
        const time = `guess took ${guess.seconds} ${guess.seconds === 1 ? 'second' : 'seconds'}`;

        return guess.day === date.getDay()
            ? <div className="correct">Correct, it's {correctDay}, {time}</div>
            : <div className="incorrect">Incorrect, it's {correctDay}, not {formatWeekDay(guess.day)}, {time}</div>;
    };

    return <div className="status" role="status">{getStatus()}</div>;
}

export default Status;
