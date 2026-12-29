import React from 'react';
import './Breakdown.scss';
import { formatDayMonth } from "../Helpers/DateHelpers";
import { getDoomsdayBreakdown } from "../Helpers/Doomsday";

interface BreakdownProps {
    hasGuessed: boolean;
    dateToGuess: Date;
}

function Breakdown({ hasGuessed, dateToGuess }: BreakdownProps) {
    const month = dateToGuess.getMonth();
    const {
        referenceDay, dayDifference, dayOffset,
        century, centuryReference, centuryOffset,
        yearOfCentury, twelves, remainder, leapYears,
        sum, weekDay,
    } = getDoomsdayBreakdown(dateToGuess);

    return <div className={`breakdown ${hasGuessed ? 'guessed' : ''}`}>
        {hasGuessed ?
            <div className="breakdown-content">
                <div className="entry">
                    <div className="element">{formatDayMonth(dateToGuess.getDate(), month)} is </div>
                    <div className="value"><b>+{dayOffset}</b> ({dayDifference > 0 ? '+' + dayDifference : dayDifference}) to {formatDayMonth(referenceDay, month)}</div>
                </div>
                <div className="entry">
                    <div className="element">{century} is </div>
                    <div className="value"><b>+{centuryOffset}</b> same as {centuryReference}</div>
                </div>
                <div className="entry">
                    <div className="element">{yearOfCentury} has </div>
                    <div className="value"><b>+{twelves}</b> twelve years</div>
                </div>
                <div className="entry">
                    <div className="element">{yearOfCentury} has </div>
                    <div className="value"><b>+{remainder}</b> rest from twelve division</div>
                </div>
                <div className="entry">
                    <div className="element">{remainder} has </div>
                    <div className="value"><b>+{leapYears}</b> leap years</div>
                </div>
                <div className="entry sum">
                    <div className="element">&nbsp;</div>
                    <div className="value"><b>{sum > 0 ? '+' + sum : sum}</b> ({weekDay})</div>
                </div>
            </div>
            : null}
    </div>
}

export default Breakdown;