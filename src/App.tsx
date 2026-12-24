import { useRef, useState } from 'react';
import 'primereact/resources/themes/lara-light-indigo/theme.css';
import 'primereact/resources/primereact.min.css';
import './App.scss';
import Breakdown from './Components/Breakdown';
import Guess from './Components/Guess';
import Status, { GuessResult } from './Components/Status';
import { formatDate, generateDate } from './Helpers/DateHelpers';

function App() {
    const [date, setDate] = useState(() => generateDate());
    const [startTime, setStartTime] = useState(() => Date.now());
    const [guess, setGuess] = useState<GuessResult | null>(null);
    const dateRef = useRef<HTMLDivElement>(null);

    const onGuess = (day: number) => {
        setGuess({ day, seconds: Math.floor((Date.now() - startTime) / 1000) });
    };

    const onGenerateNewGuess = () => {
        setDate(generateDate());
        setStartTime(Date.now());
        setGuess(null);
        // Scrolls the new date into view and lets screen readers announce it
        dateRef.current?.focus();
    };

    return (
        <main className="app">
            <h1 className="call-to-action">What day of the week is this date?</h1>
            <div className="date-to-guess" data-testid="date-to-guess" ref={dateRef} tabIndex={-1}>
                {formatDate(date)}
            </div>
            <Status date={date} guess={guess} />
            <Guess
                hasGuessed={guess !== null}
                onGenerateNewGuess={onGenerateNewGuess}
                onGuess={onGuess}
            />
            {guess !== null && <Breakdown date={date} />}
        </main>
    );
}

export default App;
