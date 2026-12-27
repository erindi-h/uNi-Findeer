# uNi-Findeer
A compact website to find all the information that you need before applying to an university in Kosovo!!!!

This website is a project for the course Client-Side Web Programming.

## Project Overview

Uni-Finder Kosovo helps high school graduates and Bachelor students compare accredited programs side by side: degree level, duration, ECTS credits, annual tuition and language of instruction.

## Pages

- `index.html`: Home
- `Universities/universities.html`: Explore and filter
- `university.html`: University details
- `Compare/compare.html`: Compare up to 3 universities
- `Contact/contact.html`: Contact form

Styles are in `css/`, scripts and data in `js/`, photos in `images/`.

## Running Locally

The HTML site needs no build step: open `index.html` (jQuery loads from the internet).

The React version is in `react-app/`:

    npm install
    node sync-data.mjs
    npm run dev

`npm run build` writes the result to `react-demo/`. View it through a local server, not by double-clicking the file.

## Note

Verify fees, deadlines and accreditation status with each institution before relying on them.
