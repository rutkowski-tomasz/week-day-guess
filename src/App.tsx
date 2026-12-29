import { useRef, useState } from 'react';
import Breakdown from './Components/Breakdown';
import Status, { GuessResult } from './Components/Status';
import Wheel from './Components/Wheel';
import { formatDayMonth, generateDate } from './Helpers/DateHelpers';
import { getDoomsdayBreakdown } from './Helpers/Doomsday';
// After the components, so the page layout can position them
import './App.scss';

function App() {
    const [date, setDate] = useState(() => generateDate());
    const [startTime, setStartTime] = useState(() => Date.now());
    const [guess, setGuess] = useState<GuessResult | null>(null);
    const dateRef = useRef<HTMLDivElement>(null);

    const breakdown = getDoomsdayBreakdown(date);

    const onGuess = (day: number) => {
        setGuess({ day, seconds: Math.floor((Date.now() - startTime) / 1000) });
    };

    const onNextDate = () => {
        setDate(generateDate());
        setStartTime(Date.now());
        setGuess(null);
        // Scrolls the new date into view and lets screen readers announce it
        dateRef.current?.focus();
    };

    return (
        <main className="app">
            <header className="prompt">
                <h1 className={guess ? 'visually-hidden' : 'headline'}>Which weekday is this?</h1>
                {!guess && <p>Not sure? Guess and see how it's done.</p>}
                <Status weekDay={breakdown.weekDay} guess={guess} />
            </header>
            <Wheel guessedDay={guess && guess.day} breakdown={breakdown} onGuess={onGuess}>
                <div className="date-to-guess" data-testid="date-to-guess" ref={dateRef} tabIndex={-1}>
                    <span>{formatDayMonth(date.getDate(), date.getMonth())}</span>
                    <span className="visually-hidden">.</span>
                    <span>{date.getFullYear()}</span>
                </div>
            </Wheel>
            {guess !== null && (
                <div className="solution">
                    <button type="button" className="next-date" onClick={onNextDate}>Next date</button>
                    <Breakdown date={date} breakdown={breakdown} />
                </div>
            )}
        </main>
    );
}

export default App;
