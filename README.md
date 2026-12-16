# Octopus BD — অক্টোপাস

Offline bilingual (EN/বাংলা) field guide to the octopuses of Bangladesh and the Bay of Bengal. Factory run #651 (2026-12-16, 12:00 Asia/Dhaka slot).

**Live:** https://fahad3235.github.io/octopus-bd/ · **Repo:** https://github.com/fahad3235/octopus-bd

## Problem
Octopuses turn up in Bangladesh mainly as small-quantity bycatch at landing centres like Cox's Bazar and Chattogram, yet there is no simple bilingual guide that honestly separates *what is actually recorded in Bangladesh* from regional neighbours. This app does that separation with evidence badges, and adds interactive body labs and a private sightings log.

## Features
- **Guide** — 6 source-labelled fact cards (3 hearts, blue copper-based blood, ~500M neurons mostly in the arms, Bangladesh bycatch status, the 2024 *Cistopus taiwanicus* study, beak/safety).
- **Species** — 6 entries with honest evidence badges: Bangladesh study (*Cistopus taiwanicus*), Bangladesh in reported range (*C. indicus*), reported on the SE coast (*Octopus vulgaris* complex), and 3 labelled regional neighbours. EN/বাংলা/scientific search, evidence filter, favourites, approximate size bars.
- **Identify** — tick observed features (arm-web pouch, blue rings, long arms, day activity, large size, white spots) for a graded top-3 shortlist. Blue rings trigger a do-not-touch venom warning. A shortlist, not a certain ID.
- **Body Lab** — Squeeze Lab (beak width vs gap width; the beak is the only hard part) and Neuron Split (~500M anchor, two-thirds in the arms). Both labelled illustrative models.
- **My Sightings** — validated localStorage log (real dates, no future dates, place required, count 1–10,000), stats, JSON export, strict import, typed-DELETE erase. Ships empty; nothing leaves the browser.
- **Quiz** — 8 bilingual questions with explanations and a persisted best score.
- EN/বাংলা toggle persisted, Bengali digits in Bangla mode, 390px mobile layout, zero network requests.

## Stack
Plain HTML/CSS/JavaScript. No build step, no dependencies, no backend, no tracking.

## Prerequisites
Any modern browser. Node.js only for running the tests.

## Install & run
```bash
git clone https://github.com/fahad3235/octopus-bd.git
cd octopus-bd
# open index.html directly, or:
python3 -m http.server 8000   # then visit http://localhost:8000
```

## Environment
None. No secrets, no API keys, no `.env`.

## Testing
```bash
node tests/run-tests.js   # 35 unit tests (logic + data integrity)
node tests/smoke.mjs      # 44 headless-Chromium smoke checks @1280 + @390 (needs Playwright chromium_headless_shell cache)
```
Real results are recorded in `TEST_RESULTS.md`.

## Deployment
GitHub Pages, `main` branch, root folder. Any static host works — upload the folder as-is.

## Sources
- Bioresearch Communications 10(1):1420–1423, 2024 — edible cephalopods of Bangladesh (*Cistopus taiwanicus* from Cox's Bazar & Chattogram landings, protein 14.68%; bycatch of bottom/shrimp trawls and marine set bag nets).
- CMFRI Marine Fisheries Information Service T&E Ser. No. 207, 2011 — *Cistopus indicus* distribution including Bangladesh, benthic to ~50 m, 600 mm total length reported from the Bay of Bengal.
- South-eastern Bangladesh coastal ecosystem study (MDPI JMSE 2020) — "Octopus (*Octopus vulgaris*)" in a bycatch/by-product table; the app notes *O. vulgaris* is now a species complex.
- Indian-waters cephalopod overview (Ceylon Journal of Science 55(1), 2026) — regional commercial list including *Cistopus chinensis*, *Octopus cyanea*, *Macrotritopus defilippi*, most ranging across the Bay of Bengal and Arabian Sea.
- Smithsonian Ocean and Natural History Museum, London — general octopus anatomy (three hearts, haemocyanin, ~500M neurons, two-thirds in arms).

## Limitations
- Not a complete Bangladesh checklist: only two entries are tied to Bangladesh by a study or reported range; the rest are labelled reported/regional.
- Sizes are typical/approximate; identify results are a heuristic shortlist, never a certain ID.
- Squeeze/neuron labs are illustrative models, not handling or veterinary guidance. Never handle a wild octopus.

## Status
PUBLISHED_AND_VERIFIED — see `TEST_RESULTS.md` for the verification record.
