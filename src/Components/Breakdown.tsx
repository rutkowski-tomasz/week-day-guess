import './Breakdown.scss';
import { formatDayMonth, formatWeekDay } from '../Helpers/DateHelpers';
import { getDoomsdayBreakdown } from '../Helpers/Doomsday';

interface BreakdownProps {
    date: Date;
}

const describeDifference = (difference: number, reference: string): string => {
    if (difference === 0) {
        return `reference date ${reference}`;
    }

    const days = Math.abs(difference);
    return `${days} ${days === 1 ? 'day' : 'days'} ${difference > 0 ? 'after' : 'before'} ${reference}`;
};

function Breakdown({ date }: BreakdownProps) {
    const month = date.getMonth();
    const {
        referenceDay, dayDifference, dayOffset,
        century, centuryReference, centuryOffset,
        yearOfCentury, twelves, remainder, leapYears,
        sum, weekDay,
    } = getDoomsdayBreakdown(date);

    const rows: [label: string, offset: number, description: string][] = [
        [`${formatDayMonth(date.getDate(), month)} is`, dayOffset, describeDifference(dayDifference, formatDayMonth(referenceDay, month))],
        [`${century} is`, centuryOffset, century === centuryReference ? 'century offset' : `same as ${centuryReference}`],
        [`${yearOfCentury} has`, twelves, twelves === 1 ? 'full twelve' : 'full twelves'],
        [`${yearOfCentury} has`, remainder, remainder === 1 ? 'year left over' : 'years left over'],
        [`${remainder} has`, leapYears, leapYears === 1 ? 'leap year' : 'leap years'],
    ];

    return (
        <table className="breakdown" aria-label="Calculation breakdown">
            <tbody>
                {rows.map(([label, offset, description], i) => (
                    <tr key={i}>
                        <th scope="row">{label}</th>
                        <td className="offset">+{offset}</td>
                        <td>{description}</td>
                    </tr>
                ))}
            </tbody>
            <tfoot>
                <tr>
                    <th scope="row">Sum is</th>
                    <td className="offset">+{sum}</td>
                    <td>{sum} mod 7 = {weekDay}, <b>{formatWeekDay(weekDay)}</b></td>
                </tr>
            </tfoot>
        </table>
    );
}

export default Breakdown;
