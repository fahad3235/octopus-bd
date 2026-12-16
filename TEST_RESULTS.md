# Test Results — octopus-bd (run #651, 2026-12-16 12:00 slot)

- Unit: `node tests/run-tests.js` → **35/35 passed** (data integrity, evidence badges, search/filter, identify grading + blue-ring danger flag, squeeze model incl. blocked/bounds, neuron split 500M→333M/167M, date/place/count validation, stats, strict import, quiz scoring).
- Smoke: `node tests/smoke.mjs` → **44/44 passed** (22 @1280px + 22 @390px, headless Chromium via raw CDP, file://): title, 6 tabs, 6 fact cards, 6 species, Cistopus search = 3, regional filter = 3, identify empty/chinensis/blue-ring warning, squeeze pass + blocked, neuron 333M, log reject + add + stats, 32 quiz options, quiz score 1/8, বাংলা toggle + Bengali digits (৬৫১), no horizontal overflow, 0 page errors, 0 http(s) network requests.
- Repairs: none needed.
