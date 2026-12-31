# Maintaining the collection

The public guide is [here](GUIDE.md). These notes are for people changing the site.

- Edit the project title, sample label and main direction in catalog.js or briefs.js. Preserve existing titles as stable link identifiers. Use displayNames in resources.js to change visible titles.
- Add what to prepare and one specific editing check in playbooks.js. Align the skill, suggested length and three beats with the task. Avoid unlicensed assets and unsupported claims.
- Use Node 20+ to run `node build-index.mjs` after copy changes. Check WORKFLOWS.md, the cover, gallery counts and guides. Update script query versions in index.html to prevent mixed releases.
- Run `node --test test.mjs` and `node export.mjs review-pack`. The latter creates a new folder containing original instructions and catalog.json. Do not commit that folder.
- Optional browser checks use `node browser-test.cjs` with Playwright and Chromium installed. Check a phone-sized screen, a right-to-left title, reduced motion, a saved favorite, a shared link and a real download.
- Submit a pull request with before and after examples, source links, permission details and test results. Keep optional setup commands out of the beginner path.

## Skill directory

directory.html reads directory-data.js. The original editor lives at playground.html. Stable links use the publisher, repository and skill name. Add reviewed entries with a specific Git commit and exact SKILL.md path. Check the license, installation route, demo and intended use. Mark discovery-only files as community entries. Never execute code from submissions to generate metadata.

The weekly workflow runs discover.mjs from main. Its only output is weekly.json on the directory-metrics branch. Inspect the queue, missing paths and failed checks before promoting a result. It never adds a skill to the directory automatically. For repositories above the size limit or truncated GitHub trees, check files by hand. The website reads the public JSON and falls back to bundled data offline. Update rounded skills.sh counts and their date together after checking publisher pages. The growth sort requires two snapshots about one week apart.

Rebuild DIRECTORY.md with node build-directory.mjs and run node --test test.mjs after editing. All directory logic works without a build step for visitors.

## Skills folder and Paper Story

`node build-freebies.mjs` writes the 108 plans to `skills/`. Do not edit those folders by hand. `skills/paper-story` is the exception: it is written by hand and has no build step.

- `engine.js` draws a frame for a given time. `story.mjs` checks the story file. `sound.mjs` makes the score. `render.mjs` runs Chrome and ffmpeg.
- After changing the drawing code, run `node skills/paper-story/render.mjs skills/paper-story/stories/lantern.en.json sheet.png --stills` and look at the sheet. Do not commit it.
- `media/` holds the sample videos, the README GIF and `share.png`, the picture X and other sites show for a link.

## The timeline homepage

`map.js` holds all 52 lessons and 10 kits. `index.html`, `timeline.js` and `timeline.css` draw the page. The old homepage is now `directory.html`, and `index.html` forwards its old links.

- After editing `map.js`, run `node build-map.mjs` and `node build-poster.cjs`. They rewrite `MAP.md`, `skills/video-director`, the poster and the share picture. Do not edit those by hand.
- Keep lesson ids stable. Saved progress and shared links use them.
- Keep names short enough for a 10-minute clip. Practice times are estimates, so say so wherever they appear.
- Run `node home-test.cjs` with Playwright for the page itself.

## Missing descriptions

`describe.mjs` runs in the "Collect skill descriptions" workflow when it changes on main, or by hand. It saves each publisher's own words to `descriptions.json` on the directory-metrics branch. Treat that text as untrusted source material. Read it, then write a short plain `desc` in directory-data.js. Do not paste it in or guess from a name. Entries stay marked as community listings until someone reviews them.
