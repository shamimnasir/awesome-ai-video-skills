# Creator journey review · 22 December 2026

Start from [the free downloads](https://shamimnasir.github.io/awesome-ai-video-skills/directory.html#free) or the repository README.

| Visitor goal | What got in the way | What changed |
|---|---|---|
| Get something without signing up | The first screen offered an editor and a large index. Downloads were buried. | The homepage and README link to three ZIPs with contents and usage steps. |
| Get a reusable skill | Download list produced a text index. | The index explains its format. The original pack has 108 individual SKILL.md files. |
| Learn without code | Installation instructions came before an offline exercise. | Quickstart.txt covers a title, an overlay and a sample chat request. |
| Find footage to use today | Gallery references are governed by third-party licenses. | Three original overlays have previews, individual MP4 links and a ZIP with terms. |
| Find a plugin | Plugins were mixed into 20 projects. | The shortlist links directly to the Codex plugins and explains possible costs. |
| Return from X or share a result | Filters were lost and playground tabs could show stale addresses. | Gallery searches use URL parameters. Playground tabs update their links. |

## Release checks

Run `node --test test.mjs` and `node browser-test.cjs` with Playwright available. Run `node build-freebies.mjs` with zip installed after changing the original plans, guides or overlays. Test each archive with `unzip -t`. Inspect the MP4 files with ffprobe and check the Screen blend over real footage before using them. Third-party listings are references. Their current pricing, availability and compatibility need separate checks.

---

# How we made the gallery easier to use

Looking for a first project? [Try a 12-second quiz](GUIDE.md#make-a-12-second-quiz). This page records how we reviewed the original site. Some buttons have since been renamed.

21 December 2026 · Original version [444a35c](https://github.com/shamimnasir/awesome-ai-video-skills/commit/444a35cf2bd3955fda1f928705d680420da6a3cf)

## Comparison set

This is a focused sample of large GitHub directories, agent skill projects and video tools, plus directly related skills. It is not an exhaustive ranking of GitHub. Stars and forks are rounded snapshots from the linked repository pages. The figures describe reach, not active users or evidence that a particular feature caused adoption.

| Reference | Stars | Forks | Practice relevant to this project |
| --- | ---: | ---: | --- |
| [Awesome](https://github.com/sindresorhus/awesome) | 556k | 39.2k | Organize discovery around categories. |
| [Public APIs](https://github.com/public-apis/public-apis) | 506k | 57.6k | Give contributors a separate submission guide. |
| [Awesome Selfhosted](https://github.com/awesome-selfhosted/awesome-selfhosted) | 348k | 16.2k | Offer a site alongside the repository. |
| [Superpowers](https://github.com/obra/superpowers) | 341k | 30.4k | Separate getting started from setup for individual agents. |
| [Anthropic Skills](https://github.com/anthropics/skills) | 210k | 24.6k | Explain the instruction format with examples. |
| [HyperFrames](https://github.com/heygen-com/hyperframes) | 111k | 10.4k | Offer a browser path for people who do not code. |
| [OpenMontage](https://github.com/OpenMontageInc/OpenMontage) | 90.1k | 12.3k | Show outcomes before setup. |
| [Awesome Claude Skills](https://github.com/ComposioHQ/awesome-claude-skills) | 82k | 10.5k | Give the collection a short entry path. |
| [Remotion](https://github.com/remotion-dev/remotion) | 80.6k | 7.1k | Surface setup and licensing considerations. |
| [Remotion Skills](https://github.com/remotion-dev/skills) | 9.9k | 1.1k | Pair a named skill with an example task. |

## Findings and changes

| Priority | Original experience | Change | How to check |
| --- | --- | --- | --- |
| High | New users landed on 108 choices. | One guided example opens the editor. | Choose a quick-start language and open the example. |
| High | Copying instructions and recording a clip looked equivalent. | Separate local export from the AI prompt. | Change the topic and confirm the animated title stays unchanged. |
| High | Skill details searched for a third-party helper. | Open the matching original workflow. | Choose a template and confirm its own instructions appear. |
| High | A download message offered no playback check. | Show the recorded file in a video player. | Play the downloaded result and compare it with the preview. |
| Medium | English guidance with a small set of regional examples. | Add 12 quick starts, script-aware title direction and a video-language field. | Try Arabic, Japanese and Portuguese. |
| Medium | Tools offered search without a useful task filter. | Group external projects by purpose. | Filter for captions, audio or editing. |
| Medium | Prospective contributors had no review checklist. | Add issue guidance and a test procedure. | Follow CONTRIBUTING.md with a sample correction. |

## What changed next

Every idea now lists what to prepare and what to check before sharing. You can also [read the plans as a list](WORKFLOWS.md). Filters distinguish easy starting points, source-based projects and tasks that use existing media. You can save one plan or all 108 directly from the gallery.

## Limits and next checks

The gallery has 12 motion styles across 108 briefs. It does not render the full project described by each prompt. A useful next step is a rights-cleared finished example beside each style. Other priorities are native-speaker review, full interface localization, browser tests across devices and regular rechecks of external skill commands. A reachable repository does not guarantee an installation is safe or compatible.

The count of 140 skill entries includes the 108 gallery workflows. Count exported workflows separately from links, downloads, stars and real project usage.
