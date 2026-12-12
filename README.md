# uNi-Findeer
A compact website to find all the information that you need before applying to an university in Kosovo!!!!

This website is a project for the course Client-Side Web Programming.

## Project Overview

Uni-Finder Kosovo helps high school graduates and Bachelor students compare accredited programs side by side: degree level, duration, ECTS credits, annual tuition and language of instruction.

## Technical Constraints
...

## File Structure

```
.
├── index.html     # The complete website
├── README.md      # This file
├── images/        # Campus photos referenced by index.html
    ├── university-of-prishtina.jpg
    ├── ubt-campus.jpg
    ├── rit-kosovo-campus.jpg
    └── ks.jpg
└── styles/        # Styles of the website in css
    └── styles.css
```

## Page Structure

| Element / Section | Contents |
|---|---|
| `<header id="top">` | Site title (`<h1>`), tagline, `<nav>` with anchor links and a quick-search form |
| `<section id="about">` | Platform overview and a definition list (`<dl>`) of ECTS Credits, Bachelor, Master and KAA Accreditation |
| `<section id="universities">` | Nested lists of public universities and private colleges with external links, plus three `<figure>` campus images |
| `<section id="comparison">` | Program comparison table with `<caption>`, `<thead>`, `<tbody>`, `<tfoot>`, `colspan` and `rowspan` |
| `<section id="guide">` | Ordered list of the 5 application steps and a `<pre><code>` sample admission-score formula |
| `<section id="advisor">` | Inquiry form with `<fieldset>` groups: student details, study preferences, additional questions |
| `<aside>` | Admission deadlines, scholarship tips and quick links |
| `<footer>` | `mailto:` and `tel:` links, "Back to Top" link and copyright notice |

Major sections are separated with `<hr>`.

## HTML Features Used

- Semantic layout: `header`, `nav`, `main`, `section`, `aside`, `footer`
- Text semantics: `strong`, `em`, `mark`, `small`
- Lists: `ul` (nested), `ol`, `dl`
- Media: `figure`, `img`, `figcaption`
- Tables: `caption`, `thead`, `tbody`, `tfoot`, `th scope="col|row"`, `colspan`, `rowspan`
- Code: `pre` and `code`
- Forms: `fieldset`, `legend`, `label`, and input types `text`, `email`, `tel`, `radio`, `checkbox`, `number`, `search`, plus `select`, `textarea` and `button` (`submit` and `reset`)
- Links: internal anchors, external links with `target="_blank" rel="noopener noreferrer"`, `mailto:` and `tel:`

## Comparison Table

The table lists 11 programs (7 Bachelor, 4 Master) across four institutions:

- University of Prishtina (public)
- UBT (private)
- AAB College (private)
- RIT Kosovo (private)

Fields covered: Computer Science, Software Engineering, Economics, Law and Architecture.

> **Note:** Tuition figures are illustrative placeholders (University of Prishtina is shown as free). Verify fees, deadlines and accreditation status with each institution before relying on them.

## Running Locally

No build step or dependencies are needed.

1. Clone the repository.
2. Add an `images/` folder with the three image files listed above, or the browser will show the alt text instead.
3. Open `index.html` in any web browser.

## Inquiry Form

The form is configured with `action="/submit-inquiry"` and `method="post"`. Because the site has no backend, submitting does nothing until you connect that endpoint to a server or a form-handling service.


## Placeholders to Replace

- Contact email and phone number in the footer
- University website URLs
- Form endpoint

## License
...

