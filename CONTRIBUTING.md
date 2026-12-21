# Help improve the gallery

No coding experience needed. [Open an issue](https://github.com/shamimnasir/awesome-ai-video-skills/issues/new) with the title of the example, the action you tried and what you expected. For a bug, include the device, browser, screen shape and the result. Remove private details from screenshots.

## Language and accessibility reviews

Tell us the language and region, current wording, proposed wording and why it helps. Test a short title containing accents, joined letters or mixed-direction punctuation. Check the downloaded file as well as the preview. Flag text that clips, appears in the wrong order or depends only on color.

## Add a project

1. Fork the repository and create a branch. For a brief, edit the relevant collection in catalog.js or briefs.js. Provide a unique title, sample label and a specific production task with an observable check. Choose an appropriate visual family and existing helper. Add a matching title, required inputs and observable check to playbooks.js. Regenerate WORKFLOWS.md with `node build-index.mjs`.
2. For tools, include the canonical owner/repository, the task it solves and any non-obvious dependency. Avoid duplicate forks and affiliate links. For external skills, link to the maintainer’s instructions and identify any costs or private data access.
3. Run `node --test test.mjs` and `node export.mjs review-pack` with Node 20+. Keep generated folders out of the pull request. Update displayed counts, docs and tests when the collection changes.
4. Open index.html. Check search, saved items, each aspect ratio, keyboard navigation and the shared template link. For automated browser checks, install Playwright and its Chromium browser in your development environment, then run `node browser-test.cjs`.
5. Submit the smallest practical pull request. Include before and after examples, sources, permissions, what you tested and any limitations.

Use only materials you have the right to contribute. Leave out credentials, private media and personal histories.
