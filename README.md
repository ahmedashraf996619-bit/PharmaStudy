# PharmaStudy

**Drug Information Flashcards & Quiz**  
Faculty of Pharmacy · MSA University · CS100 University Project

PharmaStudy is a responsive, English-language study workspace for introductory pharmacy education. It includes 24 drug profiles, 24 flip cards and a 30-question practice quiz. All content and behavior run in the browser using HTML, CSS and JavaScript.

**For educational purposes only. Not medical advice.** The summaries do not cover all risks or interactions and do not provide prescriptions or dosage recommendations.

## Run locally

Open `index.html` in a modern browser. For a local HTTP preview, run `python -m http.server 8000` from this directory and open `http://localhost:8000/`. No API key, backend or paid service is required.

## Features

- Overview with learned-card count, best quiz score and study progress
- Searchable, category-filtered drug library with classification, uses, mechanism, side effects and reference links
- Flip cards with previous and next controls and learned or needs-review status
- Four-option questions with immediate explanations, scoring, results and restart
- Progress and completed quiz history stored in the current browser's localStorage
- Responsive navigation and an About page

Study progress is the percentage of the 24 cards marked learned. Quiz percentages are rounded to the nearest whole percent. Only completed attempts enter the history, which retains the latest 50 attempts. Browser storage is device- and browser-specific and may be cleared by the user or browser.

## Documentation

- [Project report](docs/PROJECT_REPORT.md) · [Two-page PDF](docs/Project_Report.pdf)
- [User guide](docs/USER_GUIDE.md)
- [AI usage](docs/AI_USAGE.md)
- [Bug log](docs/BUG_LOG.md) · [Actual test results](docs/TEST_RESULTS.md)
- [Team roles template](docs/TEAM_ROLES.md)
- [Source checks](docs/SOURCE_CHECKS.md)
- [Desktop screenshot](docs/screenshots/desktop-home.png) · [Mobile screenshot](docs/screenshots/mobile-home.png)

## Browser tests

Install Node.js and a current Chrome or Edge browser. Run `npm install` and `npm test`. If the browser is installed in a nonstandard location, set `CHROME_PATH` to its executable before running the test. The test starts a temporary local HTTP server, exercises the interface and writes its results and screenshots under `docs/`. Playwright Core is a development dependency only.

## Content sources

Each profile links to its individual [MedlinePlus drug information](https://medlineplus.gov/druginformation.html) page. Selected profiles also link to a [DailyMed](https://dailymed.nlm.nih.gov/dailymed/) label for mechanism details. The content is an introductory synthesis and should receive faculty review before use as teaching material.

## Deployment

The repository root contains `index.html`. GitHub Pages can serve the `main` branch root directly. All asset paths are relative, so the site also works under a repository subdirectory.
