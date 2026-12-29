/** Geometry of the wheel in a 1000 x 1000 view box. Days go clockwise and Sunday (0) is at the top. */

export const DAYS_COUNT = 7;

const CENTER = 500;
const STEP_ANGLE = (2 * Math.PI) / DAYS_COUNT;

const SPIRAL_START_RADIUS = 254;
const SPIRAL_PITCH = 28;
const SPIRAL_POINTS_PER_STEP = 20;

export interface Point {
    x: number;
    y: number;
}

const toPoint = (radius: number, angle: number): Point => ({
    x: CENTER + radius * Math.sin(angle),
    y: CENTER - radius * Math.cos(angle),
});

const format = ({ x, y }: Point): string => `${x.toFixed(2)} ${y.toFixed(2)}`;

/** Ring sector of a day, with parallel gaps between neighbours */
export const getSectorPath = (day: number, innerRadius: number, outerRadius: number, gap: number): string => {
    const edge = (radius: number, side: 1 | -1) =>
        format(toPoint(radius, (day + side / 2) * STEP_ANGLE - side * Math.asin(gap / 2 / radius)));

    return `M ${edge(outerRadius, -1)}`
        + ` A ${outerRadius} ${outerRadius} 0 0 1 ${edge(outerRadius, 1)}`
        + ` L ${edge(innerRadius, 1)}`
        + ` A ${innerRadius} ${innerRadius} 0 0 0 ${edge(innerRadius, -1)} Z`;
};

/** Baseline for a day's name, reversed in the lower half of the wheel so the text is never upside down */
export const getLabelPath = (day: number, radius: number, capHeight: number): string => {
    const isReversed = Math.cos(day * STEP_ANGLE) < 0;
    const baseline = radius + (isReversed ? capHeight : -capHeight) / 2;
    const [start, end] = [day - 0.5, day + 0.5].map((position) => format(toPoint(baseline, position * STEP_ANGLE)));

    return isReversed
        ? `M ${end} A ${baseline} ${baseline} 0 0 0 ${start}`
        : `M ${start} A ${baseline} ${baseline} 0 0 1 ${end}`;
};

/** Offset that moves a day's sector away from the center */
export const getOutwardShift = (day: number, distance: number): Point => ({
    x: distance * Math.sin(day * STEP_ANGLE),
    y: -distance * Math.cos(day * STEP_ANGLE),
});

/** Position after the given number of steps from Sunday; every full turn is one lane further out */
export const getSpiralPoint = (step: number): Point =>
    toPoint(SPIRAL_START_RADIUS + (step / DAYS_COUNT) * SPIRAL_PITCH, step * STEP_ANGLE);

export const getSpiralPath = (fromStep: number, toStep: number): string => {
    const pointsCount = (toStep - fromStep) * SPIRAL_POINTS_PER_STEP;
    const points = [...Array(pointsCount + 1)].map((_, i) =>
        format(getSpiralPoint(fromStep + i / SPIRAL_POINTS_PER_STEP)));

    return `M ${points.join(' L ')}`;
};

/** Point on a day's axis at the given distance from the center */
export const getDayPoint = (day: number, radius: number): Point => toPoint(radius, day * STEP_ANGLE);
