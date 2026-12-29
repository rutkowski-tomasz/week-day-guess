import { ReactNode } from 'react';
import { formatDayMonth, formatMonth, formatWeekDay } from '../Helpers/DateHelpers';
import { DoomsdayBreakdown } from '../Helpers/Doomsday';
import { DAYS_COUNT } from '../Helpers/WheelGeometry';
import KeyCenturies from './KeyCenturies';
import './Breakdown.scss';

interface BreakdownProps {
    date: Date;
    breakdown: DoomsdayBreakdown;
}

const pluralize = (count: number, singular: string): string => `${count} ${singular}${count === 1 ? '' : 's'}`;

const describeDay = (date: Date, { referenceDay, dayDifference, dayOffset }: DoomsdayBreakdown): string => {
    const month = date.getMonth();
    const keyDate = formatDayMonth(referenceDay, month);
    const monthName = formatMonth(month);

    if (dayDifference === 0) {
        return `${keyDate} is ${monthName}'s key date`;
    }

    const weeks = (dayOffset - dayDifference) / DAYS_COUNT;
    const weeksText = Math.abs(weeks) === 1 ? 'a week' : `${Math.abs(weeks)} weeks`;
    const correction = weeks === 0 ? '' : `, ${weeks > 0 ? 'plus' : 'minus'} ${weeksText}`;
    const direction = dayDifference > 0 ? 'after' : 'before';
    return `${pluralize(Math.abs(dayDifference), 'day')} ${direction} ${keyDate}, ${monthName}'s key date${correction}`;
};

const describeCentury = (breakdown: DoomsdayBreakdown): ReactNode => {
    const { century, centuryReference, centuryOffset } = breakdown;

    return century === centuryReference
        ? <>The <KeyCenturies breakdown={breakdown}>{century}s</KeyCenturies> start at {centuryOffset}</>
        : <>The {century}s start at {centuryOffset}, <KeyCenturies breakdown={breakdown}>like the {centuryReference}s</KeyCenturies></>;
};

const describeTwelves = ({ yearOfCentury, twelves }: DoomsdayBreakdown): string => {
    if (twelves === 0) {
        return `No twelves fit into ${yearOfCentury}`;
    }

    return twelves === 1 ? `1 twelve fits into ${yearOfCentury}` : `${twelves} twelves fit into ${yearOfCentury}`;
};

const describeRemainder = ({ remainder }: DoomsdayBreakdown): string => {
    if (remainder === 0) {
        return 'No years remain';
    }

    return remainder === 1 ? '1 year remains' : `${remainder} years remain`;
};

const describeLeapYears = ({ remainder, leapYears }: DoomsdayBreakdown): string => {
    if (leapYears === 0) {
        return remainder === 0 ? 'So no leap years either' : 'No leap years among them';
    }

    return leapYears === 1 ? `1 of those ${remainder} is a leap year` : `${leapYears} of those ${remainder} are leap years`;
};

const describeSum = ({ sum, weekDay }: DoomsdayBreakdown): string => {
    if (sum === 0) {
        return 'Nothing to add, so it stays Sunday';
    }

    const weeks = Math.floor(sum / DAYS_COUNT);
    const parts = [
        weeks > 0 && pluralize(weeks, 'week'),
        weekDay > 0 && pluralize(weekDay, 'day'),
    ].filter(Boolean);
    return `${parts.join(' and ')} after Sunday is ${weekDay === 0 ? 'Sunday again' : formatWeekDay(weekDay)}`;
};

function Breakdown({ date, breakdown }: BreakdownProps) {
    const descriptions = [
        describeDay(date, breakdown),
        describeCentury(breakdown),
        describeTwelves(breakdown),
        describeRemainder(breakdown),
        describeLeapYears(breakdown),
    ];

    return (
        <ol className="breakdown" aria-label="How to work it out">
            {descriptions.map((description, i) => (
                <li key={i}>
                    <span className={`number offset-${i}`}>+{breakdown.offsets[i]}</span>{' '}
                    <div className="description">{description}</div>
                </li>
            ))}
            <li className="sum">
                <span className="number">{breakdown.sum}</span>{' '}
                <div className="description">{describeSum(breakdown)}</div>
            </li>
        </ol>
    );
}

export default Breakdown;
