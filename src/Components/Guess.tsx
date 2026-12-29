import React from 'react';

import {Button} from "primereact/button";
import { formatWeekDay } from "../Helpers/DateHelpers";
import './Guess.scss';

interface GuessProps {
    hasGuessed: boolean;
    onGenerateNewGuess: () => void;
    onGuess: (x: number) => void;
}

function Guess({ hasGuessed, onGenerateNewGuess, onGuess }: GuessProps) {

    return hasGuessed
        ? <div className="buttons">
            <Button label="New guess" onClick={() => onGenerateNewGuess()} />
        </div>
        : <div className="buttons">
            {[...Array(7)].map((_, i) =>
                <Button key={i} label={formatWeekDay(i)} onClick={() => onGuess(i)} />
            )}
        </div>
    ;
}

export default Guess;