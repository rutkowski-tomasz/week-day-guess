import { CSSProperties } from 'react';
import { DAYS_COUNT, getDayPoint, getSpiralPath, getSpiralPoint } from '../Helpers/WheelGeometry';
import './Spiral.scss';

interface SpiralProps {
    /** Numbers of days counted one after another, starting from Sunday */
    offsets: number[];
    /** Radius where the pointer meets the name of the resulting day */
    pointerRadius: number;
}

/** Counts the sum round the wheel, one colored stretch per number */
function Spiral({ offsets, pointerRadius }: SpiralProps) {
    const sum = offsets.reduce((total, offset) => total + offset, 0);
    const end = getSpiralPoint(sum);
    const pointer = getDayPoint(sum % DAYS_COUNT, pointerRadius);

    let step = 0;
    const stretches = offsets.map((offset) => {
        const from = step;
        step += offset;
        return { from, to: step };
    });

    return (
        <g className="spiral" aria-hidden="true">
            {stretches.map(({ from, to }, i) => to > from && (
                <path
                    key={i}
                    className={`stretch offset-${i}`}
                    d={getSpiralPath(from, to)}
                    pathLength={1}
                    style={{ '--from': from, '--steps': to - from } as CSSProperties}
                />
            ))}
            {[...Array(sum)].map((_, i) => {
                const { x, y } = getSpiralPoint(i + 1);
                return <circle key={i} className="step" cx={x} cy={y} r={4.5} />;
            })}
            <g className="landing">
                <line className="pointer" x1={end.x} y1={end.y} x2={pointer.x} y2={pointer.y} />
                <circle className="pointer-end" cx={end.x} cy={end.y} r={17} />
            </g>
        </g>
    );
}

export default Spiral;
