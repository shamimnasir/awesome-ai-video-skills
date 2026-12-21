# Awesome AI Video Skills

[![Video Skills Gallery with kinetic text, orbit, bars and countdown](cover.svg)](https://shamimnasir.github.io/awesome-ai-video-skills/)

**[Open the live gallery](https://shamimnasir.github.io/awesome-ai-video-skills/)** · [Download for offline use](https://github.com/shamimnasir/awesome-ai-video-skills/archive/refs/heads/main.zip) · [Suggest a workflow](https://github.com/shamimnasir/awesome-ai-video-skills/issues/new)

Pick a video idea, remix a short motion example and take a production brief into Codex, Claude Code or another agent. The gallery works without an account, build step or API key.

## Try a template

| Start here | What to do |
| --- | --- |
| [Kinetic headline](https://shamimnasir.github.io/awesome-ai-video-skills/#video-kinetic-headline) | Replace MOVE with a short hook and export a silent clip. |
| [Bangla hook](https://shamimnasir.github.io/awesome-ai-video-skills/#video-bangla-hook) | Try আজই শুরু করুন in a vertical frame and check your local font. |
| [Podcast pulse](https://shamimnasir.github.io/awesome-ai-video-skills/#video-podcast-pulse) | Copy a brief for syncing motion to your recording. |
| [Route trace](https://shamimnasir.github.io/awesome-ai-video-skills/#video-route-trace) | Give your agent two cities and request a sourced route. |
| [Screen demo](https://shamimnasir.github.io/awesome-ai-video-skills/#video-screen-demo) | Turn a product walkthrough into a shot plan. |

Change text, palette and format. Save favorites locally with the star. **Copy template link** shares the starting template without your private topic or edits.

## What is in the library?

- **108 gallery briefs** across type, storytelling, audio, loops, data and branding. They share 12 original Canvas motion styles. The animations illustrate motion, with simulated data and audio bars.
- **140 agent skill entries** include the same 108 briefs packaged as original instruction files, plus 32 externally maintained skills. The lists overlap. Each original skill contains a production task, implementation guidance, quality checks and deliverables.
- **116 tools** for animation, editing, rendering, captions and sound. These are project links. Some require additional software, paid services or separate licenses.

The browser exports a PNG or approximately four seconds of silent Canvas animation in WebM or MP4 depending on codec support. Keep the tab visible while recording. Available sizes are 1280×720, 720×1280 and 1080×1080. For a full production, copy the prompt into an agent with the required tools and assets. The gallery never runs an agent or uploads your media.

## Get the skills

**One workflow** — Open Agent skills, choose Original workflows and download SKILL.md. Save it in a folder matching the name in its header. Review the instructions before adding the folder to your agent's skills directory. You can also paste the instructions directly into a chat.

**All 108 original workflows** — Unzip the repository, open its directory in a terminal and run this with Node 20+.

```sh
node export.mjs
```

This creates a new video-skills directory containing one folder per original skill and a searchable catalog.json. It refuses to overwrite an existing directory. Pass a fresh destination as the first argument to export again. Install only the workflows you need.

**External skills** — Consult the original [Remotion](https://github.com/remotion-dev/skills), [HyperFrames](https://github.com/heygen-com/hyperframes) and [HyperFrames community](https://github.com/heygen-com/hyperframes-community-skills) repositories. The gallery provides suggested commands for individual skills. Check current names and inspect code, permissions, costs and license terms first. External installs and tools have not been individually tested. Avoid sharing private histories or credentials.

## Run and contribute

Open index.html locally with the adjacent scripts. Search and favorites work without a server where browser storage is available. To contribute, include a concrete input, a distinct motion or editing task, an observable check and the source link for any external project. Avoid duplicate entries and unlicensed asset bundles.

Run `node --test test.mjs` for catalog and drawing checks. The optional `node browser-test.cjs` smoke test requires Playwright with Chromium installed. It checks search, favorites, Bangla text, vertical export and navigation.

Built by **Nasir Uddin Shamim** · [MIT license](LICENSE) for original work. External projects retain their own licenses.
