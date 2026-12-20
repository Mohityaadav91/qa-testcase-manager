# 🧪 QA Test Case Manager

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat-square&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat-square&logo=javascript&logoColor=black)

[![Live demo](https://img.shields.io/badge/▶_Live_Demo-Open_Tool-22C55E?style=for-the-badge)](https://mohityaadav91.github.io/qa-testcase-manager/)
[![QA portfolio](https://img.shields.io/badge/QA_Portfolio-Test_Plan_%26_Bug_Reports-7C3AED?style=for-the-badge)](https://github.com/Mohityaadav91/qa-testing-portfolio)

![QA Test Case Manager preview](assets/preview.svg)

I made this small tool from the kind of QA work I have actually done: writing test cases, marking them passed or failed, checking priority, and sharing a clean report.

Instead of keeping everything in a plain sheet, this page lets you add a test case with its module, steps, expected result, priority, and current status. You can search and filter the list, see the pass rate at the top, and export everything to CSV when you need a report.

## What you can do

- Add, edit, and delete manual test cases
- Mark a case as **Not Run, Passed, Failed, or Blocked**
- Set priority from **Low to Critical**
- Search by title, module, steps, or expected result
- Filter by status and priority
- See total cases and pass rate without calculating anything manually
- Export the full list as a CSV file
- Your data stays saved in the browser through `localStorage`

I added a few sample login, search, and checkout cases so the page does not look empty on the first open. You can delete them or restore the sample data from the button on the page.

## Run it

Open `index.html` directly in a browser, or start a small local server:

```bash
python3 -m http.server 8000
```

Then open <http://localhost:8000>.

No package installation or build step is needed.

## Tests

The main logic is kept in `app-logic.js`, separate from the page. I added small Node.js checks for validation, search/filtering, pass-rate calculation, and CSV export:

```bash
node test.js
```

## Files

```text
index.html    Page, form, dashboard, and browser storage
assets/       Preview image used in this README
app-logic.js  Validation, filters, summary, and CSV logic
test.js       Automated checks for the main logic
```

## Limitations and next ideas

Right now, data is saved only in the same browser, so it is a personal/local tool rather than a team tool. Next, I would like to add CSV import, screenshots or bug links for failed cases, test-run history, and a proper backend so a team can share the same test cases.

Made by [Mohit Kumar](https://github.com/Mohityaadav91) — QA / Manual Testing and New Product Development.
