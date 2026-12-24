import { Button } from 'primereact/button';
import { formatWeekDay } from '../Helpers/DateHelpers';
import './Guess.scss';

interface GuessProps {
    hasGuessed: boolean;
    onGenerateNewGuess: () => void;
    onGuess: (day: number) => void;
}

function Guess({ hasGuessed, onGenerateNewGuess, onGuess }: GuessProps) {
    if (hasGuessed) {
        return (
            <div className="buttons">
                <Button label="New guess" onClick={onGenerateNewGuess} />
            </div>
        );
    }

    return (
        <div className="buttons week-days">
            {[...Array(7)].map((_, day) => (
                <Button key={day} label={formatWeekDay(day)} onClick={() => onGuess(day)} />
            ))}
        </div>
    );
}

export default Guess;
