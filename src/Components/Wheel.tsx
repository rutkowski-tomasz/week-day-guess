import { CSSProperties, KeyboardEvent, ReactNode } from 'react';
import { formatWeekDay } from '../Helpers/DateHelpers';
import { DoomsdayBreakdown } from '../Helpers/Doomsday';
import { DAYS_COUNT, getLabelPath, getOutwardShift, getSectorPath } from '../Helpers/WheelGeometry';
import Spiral from './Spiral';
import './Wheel.scss';

const HUB_RADIUS = 236;
const BAND_RADIUS = 392;
const OUTER_RADIUS = 480;
const SECTOR_GAP = 7;
const LABEL_CAP_HEIGHT = 36;
const PICKED_SHIFT = 26;

interface WheelProps {
    /** Shown in the hub of the wheel */
    children: ReactNode;
    /** Day picked by the player, null while the date is still to be guessed */
    guessedDay: number | null;
    breakdown: DoomsdayBreakdown;
    onGuess: (day: number) => void;
}

function Wheel({ children, guessedDay, breakdown, onGuess }: WheelProps) {
    const hasGuessed = guessedDay !== null;
    const { offsets, sum, weekDay } = breakdown;

    const getButtonProps = (day: number) => ({
        role: 'button',
        tabIndex: 0,
        'aria-label': formatWeekDay(day),
        onClick: () => onGuess(day),
        onKeyDown: (event: KeyboardEvent) => {
            if (event.key === 'Enter' || event.key === ' ') {
                event.preventDefault();
                onGuess(day);
            }
        },
    });

    const renderLabel = (day: number) => (
        <text className="label">
            <textPath href={`#label-${day}`} startOffset="50%">{formatWeekDay(day)}</textPath>
        </text>
    );

    const getShift = (day: number, distance: number): CSSProperties => {
        const { x, y } = getOutwardShift(day, distance);
        return { '--shift': `translate(${x.toFixed(2)}px, ${y.toFixed(2)}px)` } as CSSProperties;
    };

    return (
        <div className="wheel" style={{ '--sum': sum } as CSSProperties}>
            <svg viewBox="0 0 1000 1000" role="group" aria-label="Days of the week">
                <defs>
                    {[...Array(DAYS_COUNT)].map((_, day) => (
                        <path key={day} id={`label-${day}`} d={getLabelPath(day, (BAND_RADIUS + OUTER_RADIUS) / 2, LABEL_CAP_HEIGHT)} />
                    ))}
                </defs>
                {[...Array(DAYS_COUNT)].map((_, day) => (
                    <g
                        key={day}
                        className={`day ${day === guessedDay ? 'picked' : ''}`}
                        style={getShift(day, PICKED_SHIFT)}
                        {...(hasGuessed ? {} : getButtonProps(day))}
                    >
                        <path className="sector" d={getSectorPath(day, HUB_RADIUS, OUTER_RADIUS, SECTOR_GAP)} />
                        {renderLabel(day)}
                        {hasGuessed && day === weekDay && (
                            <g className="landing" aria-hidden="true">
                                <path className="band" d={getSectorPath(day, BAND_RADIUS, OUTER_RADIUS, SECTOR_GAP)} />
                                {renderLabel(day)}
                            </g>
                        )}
                    </g>
                ))}
                {hasGuessed && (
                    <Spiral
                        offsets={offsets}
                        pointerRadius={BAND_RADIUS + (guessedDay === weekDay ? PICKED_SHIFT : 0)}
                    />
                )}
            </svg>
            <div className="hub">{children}</div>
        </div>
    );
}

export default Wheel;
