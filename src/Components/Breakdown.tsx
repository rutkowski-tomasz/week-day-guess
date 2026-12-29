import { ReactNode } from 'react';
import { DAYS_COUNT, formatDayMonth, formatMonth, formatWeekDay } from '../Helpers/DateHelpers';
import { DoomsdayBreakdown } from '../Helpers/Doomsday';
import { KeyCenturies, KeyDates, LeapYears, RemainingYears, Twelves, WeekDayNumbers, WholeWeeks } from './Explanations';
import './Breakdown.scss';

interface BreakdownProps {
    date: Date;
    breakdown: DoomsdayBreakdown;
}

const pluralize = (count: number, singular: string): string => `${count} ${singular}${count === 1 ? '' : 's'}`;

const describeDay = (date: Date, breakdown: DoomsdayBreakdown): ReactNode => {
    const { referenceDay, dayDifference, dayOffset } = breakdown;
    const month = date.getMonth();
    const keyDate = formatDayMonth(referenceDay, month);
    const term = <KeyDates breakdown={breakdown} month={month}>{formatMonth(month)}'s key date</KeyDates>;

    if (dayDifference === 0) {
        return <>{keyDate} is {term}</>;
    }

    const weeks = (dayOffset - dayDifference) / DAYS_COUNT;
    const weeksText = Math.abs(weeks) === 1 ? 'a week' : `${Math.abs(weeks)} weeks`;
    const direction = dayDifference > 0 ? 'after' : 'before';
    return (
        <>
            {pluralize(Math.abs(dayDifference), 'day')} {direction} {keyDate}, {term}
            {weeks !== 0 && <>, <WholeWeeks breakdown={breakdown}>{weeks > 0 ? 'plus' : 'minus'} {weeksText}</WholeWeeks></>}
        </>
    );
};

const describeCentury = (breakdown: DoomsdayBreakdown): ReactNode => {
    const { century, centuryReference, centuryOffset } = breakdown;

    return century === centuryReference
        ? <>The <KeyCenturies breakdown={breakdown}>{century}s</KeyCenturies> start at {centuryOffset}</>
        : <>The {century}s start at {centuryOffset}, <KeyCenturies breakdown={breakdown}>like the {centuryReference}s</KeyCenturies></>;
};

const describeTwelves = ({ yearOfCentury, twelves }: DoomsdayBreakdown): ReactNode => (
    <>
        {twelves === 0 ? 'No' : twelves} <Twelves>{twelves === 1 ? 'twelve' : 'twelves'}</Twelves>{' '}
        {twelves === 1 ? 'fits' : 'fit'} into {yearOfCentury}
    </>
);

const describeRemainder = (breakdown: DoomsdayBreakdown): ReactNode => {
    const { remainder } = breakdown;

    return (
        <>
            <RemainingYears breakdown={breakdown}>{remainder === 0 ? 'No years' : pluralize(remainder, 'year')}</RemainingYears>{' '}
            {remainder === 1 ? 'remains' : 'remain'}
        </>
    );
};

const describeLeapYears = (breakdown: DoomsdayBreakdown): ReactNode => {
    const { remainder, leapYears } = breakdown;

    if (leapYears === 0) {
        const term = <LeapYears breakdown={breakdown}>leap years</LeapYears>;
        return remainder === 0 ? <>So no {term} either</> : <>No {term} among them</>;
    }

    return leapYears === 1
        ? <>1 of those {remainder} is a <LeapYears breakdown={breakdown}>leap year</LeapYears></>
        : <>{leapYears} of those {remainder} are <LeapYears breakdown={breakdown}>leap years</LeapYears></>;
};

const describeSum = (breakdown: DoomsdayBreakdown): ReactNode => {
    const { sum, weekDay } = breakdown;

    if (sum === 0) {
        return <>Nothing to add, so it <WeekDayNumbers breakdown={breakdown}>stays Sunday</WeekDayNumbers></>;
    }

    const weeks = Math.floor(sum / DAYS_COUNT);
    const parts = [
        weeks > 0 && pluralize(weeks, 'week'),
        weekDay > 0 && pluralize(weekDay, 'day'),
    ].filter(Boolean);
    return (
        <>
            {parts.join(' and ')} <WeekDayNumbers breakdown={breakdown}>after Sunday</WeekDayNumbers>{' '}
            is {weekDay === 0 ? 'Sunday again' : formatWeekDay(weekDay)}
        </>
    );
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
