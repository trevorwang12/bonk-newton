# Bonk Newton

An English trivia site with 600 questions (150 per topic), four topics, three entry modes, four SEO topic pages, and exportable PNG scorecards and fact cards. The browser runs the quiz locally. No API keys, database or analytics scripts are required.

## Run

Use Node 20 or newer. Run `npm run dev` and open http://127.0.0.1:4173/. Restart after editing files. Set PORT to choose a different local port. No npm install is needed.

## Build and deploy

Run `npm run build` to produce dist/. Set SITE_URL to the final HTTPS origin before building to include canonical links and a sitemap. Serve dist/ from the root of a static host with directory index support. Do not publish the workspace or research files.

## Pages

- `/` — Random Trivia Generator (quiz mode across all topics)
- `/random-fact-generator/` — Random Fact Generator
- `/fun-facts-for-work/` — Fun Facts for Work (daily meeting icebreakers rotating across topics)
- `/science-facts/`, `/space-facts/`, `/animal-facts/`, `/history-facts/` — Topic trivia pages, each with 150 indexed questions and answers
- `/about/`, `/sources/`, `/privacy/` — Site info, live source breakdown and privacy policy

## Check

Run `npm test` for question integrity (600 unique questions, 150 per topic, unique IDs and choices, HTTPS sources). With the default server running, run:

- `python3 tests/browser.py` — core quiz, daily challenge, responsive widths, and clipboard sharing
- `python3 tests/impact.py` — apple impact feedback, quip placement, and combo lines
- `python3 tests/cards.py` — 1080 × 1350 PNG scorecard/fact card downloads, topic page filtering, and native share mock

All browser tests use Python Playwright and Google Chrome.

## Content

The original 40 questions live in `src/bank.js` (referencing `src/sources.js`) and the next 260 live in `src/questions.js`. The newest 300 live in `src/collection.js` with five-question pools of related alternatives. Put the correct answer first, then three distractors. Keep lists append-only to preserve question links. Recheck daily rotation and test counts if the list changes. `build.js` emits HTML-escaped pages, Open Graph / Twitter metadata, `FAQPage` JSON-LD, content-hashed CSS/JS query parameters, and cleans `dist/` on every build. Audio preference, the most recent question per mode and the daily answer live in `localStorage`. Active quiz score, streak and counters persist across topic switches in `sessionStorage` and clear when the tab closes. The daily question changes at UTC midnight on the next page load.

The illustration (`public/orchard.webp`, generated from `src/orchard.png`) is AI-generated artwork; `public/og.jpg` and `public/apple-touch-icon.png` are bundled for social previews and iOS bookmarks. Font and Lucide licenses ship in `public/fonts`.

### Quiz engagement
A round counts five guesses. Skips and reveals break the streak but don't consume a guess. The daily question is separate. The trophy shows the current round during normal play. The session scorecard covers the entire tab and the round card covers just the completed five guesses.

Plausible custom event goals use these exact names:
- First Answer and Second Answer (first two ordinary guesses per page load)
- Round Complete and Play Another Round (fifth guess and explicit replay)
- Daily Answer, Reveal Answer and Next Fact

Compare unique visitors reaching each step for the same landing page and device segment after launch. A round can span pages. Avoid comparing bounce rates across the tracking change. Run python3 tests/round.py with the local server to verify events without sending test data.
