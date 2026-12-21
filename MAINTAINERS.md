# Maintaining the collection

The public guide is [here](GUIDE.md). These notes are for people changing the site.

- Edit the project title, sample label and main direction in catalog.js or briefs.js. Preserve existing titles as stable link identifiers. Use displayNames in resources.js to change visible titles.
- Add what to prepare and one specific editing check in playbooks.js. Align the skill, suggested length and three beats with the task. Avoid unlicensed assets and unsupported claims.
- Use Node 20+ to run `node build-index.mjs` after copy changes. Check WORKFLOWS.md, the cover, gallery counts and guides. Update script query versions in index.html to prevent mixed releases.
- Run `node --test test.mjs` and `node export.mjs review-pack`. The latter creates a new folder containing original instructions and catalog.json. Do not commit that folder.
- Optional browser checks use `node browser-test.cjs` with Playwright and Chromium installed. Check a phone-sized screen, a right-to-left title, reduced motion, a saved favorite, a shared link and a real download.
- Submit a pull request with before and after examples, source links, permission details and test results. Keep optional setup commands out of the beginner path.
