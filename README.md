![CI/CD](https://github.com/rutkowski-tomasz/week-day-guess/actions/workflows/main.yml/badge.svg)
![Deployment](https://github.com/rutkowski-tomasz/week-day-guess/actions/workflows/pages/pages-build-deployment/badge.svg)

### [See Live](https://rutkowski-tomasz.github.io/week-day-guess/)

# week-day-guess

Learn to work out the weekday of any date in your head.

## How does it work?

Prefer a video? Watch [How to Figure Out the Day of the Week For Any Date Ever](https://www.youtube.com/watch?v=714LTMNJy5M)

Add up five small numbers, here for 23.12.1482:

| Step | Example |
| --- | --- |
| Days from the month's key date | 23.12 is 11 days after 12.12, minus a week = **4** |
| Starting number of the century | The 1400s start at **5**, like the 2200s |
| Twelves in the last two digits of the year | **6** twelves fit into 82 |
| Years that remain | 82 - 6 × 12 = **10** |
| Leap years among them, one for every full four | **2** of those 10 |
| Sum, counted in days after Sunday | 27 days are 3 weeks and 6 days, **Saturday** |

The app counts the same sum on a wall planner: start after Sunday, fill in a day at a time, and every column is a week.

For a date before the key date, count backwards and add weeks until the number is not negative: 1.01.2024 is 3 days before 4.01, and -3 plus a week = **4**.

- **Key dates**: 3.01 (4.01 in leap years), 28.02 (29.02 in leap years), 14.03, 4.04, 9.05, 6.06, 11.07, 8.08, 5.09, 10.10, 7.11, 12.12
- **Key centuries**: the 2000s start at 2, the 2100s at 0, the 2200s at 5 and the 2300s at 3, and the pattern repeats every 400 years

All dates use the Gregorian calendar, including those before its introduction in 1582.

## Project showcase

You get a random date between 1200 and 2300:

![Guess](/showcase/guess.png "Guess")

Work out its weekday and pick its row on the planner:

![Correct response](/showcase/correct.png "Correct response")

The sum fills the planner, one color per number, and ends on the correct day. A wrong answer shows you the same steps:

![Incorrect response](/showcase/incorrect.png "Incorrect response")

Hover, tap or press Enter on an underlined term to see why a step works or what to remember for it:

![Explanation](/showcase/explanation.png "Explanation")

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
