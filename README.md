![CI/CD](https://github.com/rutkowski-tomasz/week-day-guess/actions/workflows/main.yml/badge.svg)
![Deployment](https://github.com/rutkowski-tomasz/week-day-guess/actions/workflows/pages/pages-build-deployment/badge.svg)

### [See Live](https://rutkowski-tomasz.github.io/week-day-guess/)

# week-day-guess

An app that helps you learn how to guess (or rather calculate) the day of the week of any given date.

## How can I calculate it?

Video explanation: [How to Figure Out the Day of the Week For Any Date Ever](https://www.youtube.com/watch?v=714LTMNJy5M)

Add up these numbers, here for 23.12.1482:

| Step | Example |
| --- | --- |
| Days from the month's reference date | 23.12 is 11 days after 12.12, 11 mod 7 = **4** |
| Century offset | 1400 is the same as 2200, **5** |
| Full twelves in the last two digits of the year | 82 has **6** |
| Years left over | 82 - 6 × 12 = **10** |
| Leap years in the years left over | 10 has **2** |
| Sum mod 7, where 0 is Sunday | 27 mod 7 = 6, **Saturday** |

The app draws the same sum on a wheel: count the steps clockwise from Sunday and every full turn is a whole week.

For a date before the reference date, subtract the days instead and add 7 until the result is not negative: 1.01.2024 is 3 days before 4.01, -3 + 7 = **4**.

- **Reference dates**: 3.01 (4.01 in leap years), 28.02 (29.02 in leap years), 14.03, 4.04, 9.05, 6.06, 11.07, 8.08, 5.09, 10.10, 7.11, 12.12
- **Century offsets**: 2000 is 2, 2100 is 0, 2200 is 5, 2300 is 3, and the pattern repeats every 400 years

All dates use the Gregorian calendar, including those before its introduction in 1582.

## Project showcase

A random date between 1200 and 2300 is picked:

![Guess](/showcase/guess.png "Guess")

Work out which day of the week it is and pick it on the wheel:

![Correct response](/showcase/correct.png "Correct response")

Your sum winds round the wheel, one color per number, and lands on the correct day. This also happens after an incorrect answer:

![Incorrect response](/showcase/incorrect.png "Incorrect response")

## Development

```shell
npm install   # install dependencies
npm start     # run the app locally
npm test      # run the tests
npm run build # create a production build
```

## Project roadmap

1. ~~Learn a bit of react~~
2. ~~Picking random date~~
3. ~~Guessing the day of the week~~
4. ~~New guess~~
5. ~~Stylize app~~
6. ~~Calculation breakdown~~
7. ~~CI/CD to Github pages~~
8. ~~Application refactoring (move breakdown to another component)~~
9. ~~Time to guess~~
10. ~~Responsive design~~
11. ~~Showcase screenshots~~
12. ~~Workflow badges~~
13. ~~Tests + integrate with CI pipeline~~
