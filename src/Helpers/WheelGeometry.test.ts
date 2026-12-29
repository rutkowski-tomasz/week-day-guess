import { getDayPoint, getLabelPath, getOutwardShift, getSpiralPath, getSpiralPoint } from './WheelGeometry';

const getAngle = ({ x, y }: { x: number; y: number }) => (Math.atan2(x - 500, 500 - y) * 180 / Math.PI + 360) % 360;

test('places Sunday at the top and the other days clockwise', () => {
    const sunday = getDayPoint(0, 100);
    expect(sunday.x).toBeCloseTo(500);
    expect(sunday.y).toBeCloseTo(400);
    [1, 2, 3, 4, 5, 6].forEach((day) => expect(getAngle(getDayPoint(day, 100))).toBeCloseTo((day * 360) / 7));
});

test('lands every step of the spiral on the matching day', () => {
    [1, 6, 8, 20, 31].forEach((step) =>
        expect(getAngle(getSpiralPoint(step))).toBeCloseTo(getAngle(getDayPoint(step % 7, 100))));
});

test('moves outwards with every turn and stays inside the band with day names', () => {
    const getRadius = (step: number) => Math.hypot(getSpiralPoint(step).x - 500, getSpiralPoint(step).y - 500);
    expect(getRadius(7)).toBeGreaterThan(getRadius(0) + 20);
    // 31 is the highest possible sum: 6 + 5 + 7 + 11 + 2
    expect(getRadius(31) + 10).toBeLessThan(392);
});

test('connects consecutive stretches of the spiral', () => {
    const end = getSpiralPath(0, 4).split(' L ').pop();
    expect(getSpiralPath(4, 9).startsWith(`M ${end} L `)).toBe(true);
});

test('reverses labels only in the lower half of the wheel', () => {
    const isReversed = (day: number) => getLabelPath(day, 436, 36).includes(' 0 0 0 ');
    expect([0, 1, 2, 3, 4, 5, 6].map(isReversed)).toEqual([false, false, true, true, true, true, false]);
});

test('shifts a day away from the center', () => {
    expect(getOutwardShift(0, 10).x).toBeCloseTo(0);
    expect(getOutwardShift(0, 10).y).toBeCloseTo(-10);
});
