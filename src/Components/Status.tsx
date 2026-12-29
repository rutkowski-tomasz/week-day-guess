import { formatWeekDay } from '../Helpers/DateHelpers';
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
        const time = `${seconds} ${seconds === 1 ? 'second' : 'seconds'}`;

        return day === weekDay
            ? <><p className="headline">Yes, it's {formatWeekDay(weekDay)}.</p> <p>You took {time}.</p></>
            : <><p className="headline">No, it's {formatWeekDay(weekDay)}.</p> <p>You picked {formatWeekDay(day)} after {time}.</p></>;
    };

    return <div className="status" role="status">{guess && getStatus(guess)}</div>;
}

export default Status;
