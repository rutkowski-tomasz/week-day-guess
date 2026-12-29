import { formatDayMonth, formatWeekDay } from '../Helpers/DateHelpers';
import { DoomsdayBreakdown } from '../Helpers/Doomsday';
import { DAYS_COUNT } from '../Helpers/WheelGeometry';
import './Breakdown.scss';

interface BreakdownProps {
    date: Date;
    breakdown: DoomsdayBreakdown;
}

const pluralize = (count: number, singular: string, plural = `${singular}s`): string =>
    `${count} ${count === 1 ? singular : plural}`;

const describeDay = (day: string, referenceDay: string, difference: number, offset: number): string => {
    if (difference === 0) {
        return `${day} is the reference date of its month`;
    }

    const wholeWeeks = offset - difference;
    const correction = wholeWeeks === 0 ? '' : `, ${wholeWeeks > 0 ? 'plus' : 'minus'} ${Math.abs(wholeWeeks)}`;
    return `${day} is ${pluralize(Math.abs(difference), 'day')} ${difference > 0 ? 'after' : 'before'} ${referenceDay}${correction}`;
};

const describeSum = (sum: number, weekDay: number): string => {
    const turns = Math.floor(sum / DAYS_COUNT);
    const day = formatWeekDay(weekDay);

    if (turns === 0) {
        return weekDay === 0 ? 'No steps, so it stays on Sunday' : `${pluralize(sum, 'step')} from Sunday to ${day}`;
    }

    return weekDay === 0
        ? `${pluralize(turns, 'full turn')} from Sunday, back to Sunday`
        : `${pluralize(turns, 'full turn')} from Sunday, then ${weekDay} more to ${day}`;
};

function Breakdown({ date, breakdown }: BreakdownProps) {
    const month = date.getMonth();
    const {
        referenceDay, dayDifference, dayOffset,
        century, centuryReference, yearOfCentury,
        twelves, remainder, leapYears,
        offsets, sum, weekDay,
    } = breakdown;

    const descriptions = [
        describeDay(formatDayMonth(date.getDate(), month), formatDayMonth(referenceDay, month), dayDifference, dayOffset),
        century === centuryReference ? `The ${century}s always add this` : `The ${century}s add the same as the ${centuryReference}s`,
        `${yearOfCentury} holds ${pluralize(twelves, 'twelve')}`,
        `${pluralize(remainder, 'year is', 'years are')} left over`,
        `${remainder} holds ${pluralize(leapYears, 'leap year')}`,
    ];

    return (
        <ol className="breakdown" aria-label="How to work it out">
            {descriptions.map((description, i) => (
                <li key={i}>
                    <span className={`number offset-${i}`}>+{offsets[i]}</span>{' '}
                    <span className="description">{description}</span>
                </li>
            ))}
            <li className="sum">
                <span className="number">{sum}</span>{' '}
                <span className="description">{describeSum(sum, weekDay)}</span>
            </li>
        </ol>
    );
}

export default Breakdown;
