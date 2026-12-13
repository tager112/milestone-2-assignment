Tarsh Branch - IT Portfolio

Live Site: https://tager112.github.io/milestone-2-assignment/

Folder Structure

- `index.html`, `projects.html`, `about.html` — Three semantic HTML pages for Home, Projects, and About/Contact.
- `css/style.css` — Shared stylesheet with `:root` color variables, Flexbox, CSS Grid, and responsive media queries (`768px` and `480px`).
- `js/script.js` — JavaScript for project category filtering, live contact form validation, and fetching my GitHub profile stats.

Accessibility Fixes

I tested all three pages (`index.html`, `projects.html`, and `about.html`) on WAVE until every page passed with 0 errors and 0 contrast errors.

- Color contrast: I checked my colors on the WebAIM Contrast Checker and used dark purple (`#6a0dad`) on white (`#ffffff`) for headings and buttons instead of light purple so people with low vision can read the text easily.
- Heading order: I kept headings in logical order from `<h1>` to `<h2>` to `<h3>` without skipping levels so screen reader users can navigate the page outline cleanly.
- Keyboard focus and labels: I added `:focus-visible` outlines to all links, buttons, and inputs, connected every `<label>` to its matching `<input>`, and wrapped the radio buttons in a `<fieldset>` and `<legend>`.
- On-page form errors: I replaced pop-up alerts with hidden `<p role="alert">` messages right below each input box so screen readers announce errors automatically.

Design Choices (Gestalt Principles)

I used Google Fonts (`Roboto` for headings and `Open Sans` for body text) along with a black (`#000000`), purple (`#6a0dad`), and white (`#ffffff`) palette, and applied two Gestalt principles:

- Proximity: Each project title and form label sits `8px` from its description or input box, while separate cards and form sections have `24px` of space between them, making it obvious which items belong together.
- Similarity: Every content box and project card shares the same purple top border, white background, and rounded corners, and all interactive buttons share the same styling so visitors know how they behave.

JavaScript Interactivity

- Project Category Filter (`projects.html`): Uses `querySelectorAll` and `addEventListener` on keyboard-accessible buttons to filter project cards by Networking, Databases, or Web Development without reloading.
- Contact Form Validation (`about.html`): Prevents empty submissions with `event.preventDefault()`, shows on-page error messages, and clears each error automatically as soon as the user types a valid correction.
- Live GitHub Stats (`index.html`): Uses `fetch()` with `try/catch` error handling to display my live GitHub username and public repository count.
