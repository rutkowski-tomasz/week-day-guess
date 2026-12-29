import { CSSProperties } from 'react';
import { DAYS_COUNT, formatWeekDay } from '../Helpers/DateHelpers';
import { DoomsdayBreakdown } from '../Helpers/Doomsday';
import './Week.scss';

// The highest possible sum is 6 + 5 + 7 + 11 + 2 = 31, which ends in the fifth week
const WEEKS_COUNT = 5;

interface WeekProps {
    /** Day picked by the player, null while the date is still to be guessed */
    guessedDay: number | null;
    breakdown: DoomsdayBreakdown;
    onGuess: (day: number) => void;
}

/** Index of the number of the sum that a counted day belongs to */
const getOffsetIndex = (offsets: number[], count: number): number => {
    let total = 0;
    return offsets.findIndex((offset) => {
        total += offset;
        return count <= total;
    });
};

/** A planner with a row per weekday and a column per week, where the sum is filled in day by day */
function Week({ guessedDay, breakdown, onGuess }: WeekProps) {
    const { offsets, sum, weekDay } = breakdown;

    const renderCount = (count: number) => count > 0 && count <= sum
        ? (
            <span
                key={count}
                className={`count offset-${getOffsetIndex(offsets, count)}`}
                style={{ '--count': count } as CSSProperties}
            >
                {count}
            </span>
        )
        : <span key={count} />;

    return (
        <div className="week" role="group" aria-label="Weekdays" style={{ '--sum': sum } as CSSProperties}>
            {[...Array(DAYS_COUNT)].map((_, day) => guessedDay === null
                ? (
                    <button key={day} type="button" className="day" onClick={() => onGuess(day)}>
                        <span className="name">{formatWeekDay(day)}</span>
                    </button>
                )
                : (
                    <div key={day} className="day">
                        <span className="name">
                            {formatWeekDay(day)}
                            {day === weekDay && (
                                <svg className="circle" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
                                    <path d="M22 13C52 -5 99 6 101 47C102 90 62 101 40 99C10 97 -2 76 1 46C4 18 38 0 76 9" pathLength={1} />
                                </svg>
                            )}
                            {day === guessedDay && day !== weekDay && (
                                <svg className="strike" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
                                    <path d="M-2 62C22 44 38 68 58 54C74 44 88 56 103 46" pathLength={1} />
                                </svg>
                            )}
                        </span>
                        <span className="counts" aria-hidden="true">
                            {[...Array(WEEKS_COUNT)].map((__, week) => renderCount(week * DAYS_COUNT + day))}
                        </span>
                    </div>
                ))}
        </div>
    );
}

export default Week;
