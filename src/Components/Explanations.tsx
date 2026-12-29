import { CSSProperties, ReactNode } from 'react';
import { DAYS_COUNT, formatDayMonth, formatMonth, formatWeekDay, isLeap } from '../Helpers/DateHelpers';
import { DoomsdayBreakdown, getKeyDay, KEY_CENTURIES } from '../Helpers/Doomsday';
import Term from './Term';

interface ExplanationProps {
    /** Text that opens the explanation */
    children: ReactNode;
    breakdown: DoomsdayBreakdown;
}

interface TableProps {
    /** Pairs of a label and the value to remember for it */
    items: [string, ReactNode][];
    /** Index of the pair that applies to the date */
    current: number;
    columns: number;
    /** For values that are too long for the usual size */
    isCompact?: boolean;
}

const Table = ({ items, current, columns, isCompact }: TableProps) => (
    <dl className={isCompact ? 'compact' : ''} style={{ '--columns': columns } as CSSProperties}>
        {items.map(([label, value], i) => (
            <div key={label} className={i === current ? 'current' : ''}>
                <dt>{label}</dt>
                <dd>{value}</dd>
            </div>
        ))}
    </dl>
);

const Equation = ({ children }: { children: ReactNode }) => <span className="equation">{children}</span>;

const shorten = (name: string): string => name.slice(0, 3);

export const KeyDates = ({ children, breakdown: { century, yearOfCentury }, month }: ExplanationProps & { month: number }) => {
    const year = century + yearOfCentury;

    return (
        <Term
            id="key-dates"
            title="Key dates to remember"
            explanation={(
                <>
                    <Table
                        columns={6}
                        isCompact
                        current={month}
                        items={[...Array(12)].map((_, i) => [shorten(formatMonth(i)), formatDayMonth(getKeyDay(year, i), i)])}
                    />
                    <p>
                        Each year they all share one weekday, and the other four numbers find it.{' '}
                        {isLeap(year)
                            ? `${year} is a leap year, so January and February are a day later.`
                            : 'In leap years, January and February are a day later.'}
                    </p>
                </>
            )}
        >
            {children}
        </Term>
    );
};

export const WholeWeeks = ({ children, breakdown: { dayDifference, dayOffset } }: ExplanationProps) => {
    const days = Math.abs(dayDifference);
    const distance = `${days} ${days === 1 ? 'day' : 'days'} ${dayDifference > 0 ? 'after' : 'before'}`;
    const equivalent = dayOffset === 0
        ? 'the key date itself, with nothing to add'
        : `${dayOffset} ${dayOffset === 1 ? 'day' : 'days'} after, which is easier to add`;

    return (
        <Term
            id="whole-weeks"
            title={dayDifference > 0 ? 'Why take away weeks?' : 'Why add weeks?'}
            explanation={<p>A week earlier or later is the same weekday. So {distance} is the same as {equivalent}.</p>}
        >
            {children}
        </Term>
    );
};

export const KeyCenturies = ({ children, breakdown: { century, centuryReference, centuryOffset } }: ExplanationProps) => (
    <Term
        id="key-centuries"
        title="Key centuries to remember"
        explanation={(
            <>
                <Table
                    columns={4}
                    current={KEY_CENTURIES.findIndex((keyCentury) => keyCentury.century === centuryReference)}
                    items={KEY_CENTURIES.map((keyCentury) => [`${keyCentury.century}s`, keyCentury.offset])}
                />
                <p>
                    The number is the weekday of the key dates in {century}: {centuryOffset} is {formatWeekDay(centuryOffset)}.
                    It repeats every 400 years
                    {century !== centuryReference && (
                        <>: <Equation>{century} {century < centuryReference ? '+' : '-'} {Math.abs(centuryReference - century)} = {centuryReference}</Equation></>
                    )}.
                </p>
            </>
        )}
    >
        {children}
    </Term>
);

export const Twelves = ({ children }: Pick<ExplanationProps, 'children'>) => (
    <Term
        id="twelves"
        title="Why twelves?"
        explanation={(
            <p>
                Twelve years move the weekday by 15 days: 12 for the years and 3 for the leap years among them.
                That's 2 weeks and 1 day, so each twelve adds just 1.
            </p>
        )}
    >
        {children}
    </Term>
);

export const RemainingYears = ({ children, breakdown: { yearOfCentury, twelves, remainder } }: ExplanationProps) => (
    <Term
        id="remaining-years"
        title="Why add the years?"
        explanation={(
            <p>
                A year is 52 weeks and 1 day, so each one moves the weekday by 1.
                {twelves > 0 && <> After the twelves you have <Equation>{yearOfCentury} - {twelves} × 12 = {remainder}</Equation> left.</>}
            </p>
        )}
    >
        {children}
    </Term>
);

export const LeapYears = ({ children, breakdown: { century, twelves, leapYears } }: ExplanationProps) => {
    const years = [...Array(leapYears)].map((_, i) => century + twelves * 12 + (i + 1) * 4);

    return (
        <Term
            id="leap-years"
            title="Why add leap years?"
            explanation={(
                <p>
                    A leap year has one more day, so it moves the weekday by 1 more.
                    Count one for every full four years that remain{years.length > 0 && `, here ${years.join(' and ')}`}.
                </p>
            )}
        >
            {children}
        </Term>
    );
};

export const WeekDayNumbers = ({ children, breakdown: { sum, weekDay } }: ExplanationProps) => {
    const weeks = Math.floor(sum / DAYS_COUNT);

    return (
        <Term
            id="week-day-numbers"
            title="Weekdays as numbers"
            explanation={(
                <>
                    <Table
                        columns={DAYS_COUNT}
                        current={weekDay}
                        items={[...Array(DAYS_COUNT)].map((_, day) => [shorten(formatWeekDay(day)), day])}
                    />
                    <p>
                        Every 7 days you're back at Sunday
                        {weeks > 0 && <>, so take away the full weeks: <Equation>{sum} - {weeks} × 7 = {weekDay}</Equation></>}.
                    </p>
                </>
            )}
        >
            {children}
        </Term>
    );
};
