# Awesome AI Video Skills

**The whole craft of AI video, on one timeline.** 52 short lessons and 10 project kits. Each lesson gives you a task, a full prompt and a way to know it worked. Free, with no signup.

[![The AI Video Timeline: nine colored tracks with 52 lessons](media/timeline-share.png)](https://shamimnasir.github.io/awesome-ai-video-skills/)

**[▶ Open the timeline](https://shamimnasir.github.io/awesome-ai-video-skills/)** · [Read every prompt on GitHub](MAP.md) · [Save the poster](media/timeline-poster.png) · [Browse 499 more skills](https://shamimnasir.github.io/awesome-ai-video-skills/directory.html#browse)

## Start in one minute

1. Open the [timeline](https://shamimnasir.github.io/awesome-ai-video-skills/) and type what your video is about.
2. Pick a project: talking Reel, faceless explainer, product launch, animated story, AI short film, creator ad, podcast clips, screen lesson, data story or dubbed version.
3. Choose **Copy full brief** and paste it into ChatGPT, Claude or any AI chat. It works through the steps with you one at a time.

**Using a coding agent?** Install the whole timeline as one skill:

```bash
npx skills add shamimnasir/awesome-ai-video-skills --skill video-director
```

> Use video-director to help me make a 30-second video about my bakery.

## Paper Story: one idea in, a finished video out

Paper Story is a free skill that gives your AI agent a paper theatre. It writes the story, stages every scene and renders an MP4 with captions, music and sound on your own computer.

[![The Girl Who Mailed Light, made with Paper Story in English and Bangla](media/paper-story.gif)](https://shamimnasir.github.io/awesome-ai-video-skills/directory.html#story)

[Watch both videos with sound](https://shamimnasir.github.io/awesome-ai-video-skills/directory.html#story) · [Read the skill](skills/paper-story/SKILL.md)

### Make your first video

**1. Install the skill.** You need Node 22 or newer, ffmpeg, Chrome and an agent that can run commands, such as Claude Code.

```bash
npx skills add shamimnasir/awesome-ai-video-skills --skill paper-story
```

**2. Tell your agent what to make.** Copy this and change the idea:

> Use paper-story to make a 30-second vertical video about a boy who fixes the village radio. Write it in simple English. Show me a picture of every scene before you render.

**3. Post the MP4.** You can publish and sell what you make. No credit required.

No API key, video credits or npm packages for the renderer. Your AI agent's usual costs apply. A 32-second vertical video took about two minutes to render on a 4-core machine.

<details><summary>Install as a Claude Code plugin instead</summary>

```
/plugin marketplace add shamimnasir/awesome-ai-video-skills
/plugin install paper-story@awesome-ai-video-skills
/plugin install video-director@awesome-ai-video-skills
```

</details>

### What you can change

| | |
|---|---|
| **Languages** | Bangla and English fonts are included. Arabic was tested with an added font. Others use your computer's fonts |
| **Places** | Village, river, sea, city, forest, room, hills |
| **Mood** | Dawn, day, dusk, night or storm, with rain, snow, stars, fireflies, petals or fog |
| **People** | 10 poses, 6 moods, 8 hairstyles, any skin and clothing colour |
| **Sizes** | Vertical, wide and square |
| **Voice** | Add your own recording for each line. Scenes stretch to fit it |

The whole film is one readable file. Change a line, render again. Start from the samples used above: [English](skills/paper-story/stories/lantern.en.json) · [Bangla](skills/paper-story/stories/lantern.bn.json).

**Fork it to make your own theatre.** Characters, places and props are short drawing functions in [engine.js](skills/paper-story/engine.js). Add one and every story can use it.

**Made something?** [Share your video](https://github.com/shamimnasir/awesome-ai-video-skills/issues/new?title=Made+with+Paper+Story) with the story file so others can learn from it.

## Viral hooks

[Open the hooks page](https://shamimnasir.github.io/awesome-ai-video-skills/hooks.html): 40 original opening ideas with a spoken line, on-screen text and first shot, plus a checker that finds your best-performing videos and an inspiration collection of public examples with links to their creators.

## Browse the directory

**1,010 creative resources:** 499 skill listings and 511 visual examples, linked to their original publishers.

| I want to… | Try this | Bring |
|---|---|---|
| Tell an animated story | [Paper Story](skills/paper-story/SKILL.md) | One idea |
| Make captions follow speech | [Remotion Captions](https://shamimnasir.github.io/awesome-ai-video-skills/directory.html#entry/remotion-dev/skills/remotion-captions) | A recording or transcript |
| Animate a product launch | [HyperFrames](https://shamimnasir.github.io/awesome-ai-video-skills/directory.html#entry/heygen-com/hyperframes/hyperframes) | A website or screenshots you own |
| Make a stick figure lesson | [Stickman director](https://shamimnasir.github.io/awesome-ai-video-skills/directory.html#entry/doorlessai/stickman-video-director/directing-stickman-videos) | One idea or a short script |
| Narrate a scene | [ElevenLabs Text to Speech](https://shamimnasir.github.io/awesome-ai-video-skills/directory.html#entry/elevenlabs/skills/text-to-speech) | A script and an authorized voice |
| Build an animated chart | [Chart animation](https://shamimnasir.github.io/awesome-ai-video-skills/directory.html#entry/iart-ai/motion-skills/chart-animation) | A few verified numbers |

[Search all skills](https://shamimnasir.github.io/awesome-ai-video-skills/directory.html#browse) · [Read the list on GitHub](DIRECTORY.md) · [Explore visual examples](https://shamimnasir.github.io/awesome-ai-video-skills/visuals.html) · [How rankings work](START.md#compare-and-save)

250 of the listings are curated guides. The other 249 are community listings we have not reviewed in depth. Check each project's code, costs and license before you install it.

## More free downloads

| Get it | What it does |
|---|---|
| [108 video plans](WORKFLOWS.md) · [ZIP](https://shamimnasir.github.io/awesome-ai-video-skills/video-skills.zip) | Short prompts that help an AI chat plan a quiz, product video, podcast clip and more. They give you a shot list, not a finished video |
| [3 VFX overlays · ZIP](https://shamimnasir.github.io/awesome-ai-video-skills/vfx-pack.zip) | Gold dust, a blue flare and a light leak. Place above your footage and set blend mode to **Screen** |
| [Clip maker](https://shamimnasir.github.io/awesome-ai-video-skills/playground.html#video-kinetic-headline) | Type a few words and save a silent 4-second title from your browser |
| [Beginner guides · ZIP](https://shamimnasir.github.io/awesome-ai-video-skills/guides.zip) | [Your first edit](GUIDE.md), [skills explained](START.md) and [using your own AI account](SETUP.md) |

Install one plan with its name, for example `npx skills add shamimnasir/awesome-ai-video-skills --skill video-quiz-reveal`.

## Help it grow

[Submit a skill](CONTRIBUTING.md) · [Request a feature](https://github.com/shamimnasir/awesome-ai-video-skills/issues/new?title=Request) · [Technical notes](MAINTAINERS.md) · [♡ Sponsor](SPONSOR.md)

If this saves you an evening, a ⭐ helps other creators find it.

## About the creator

Built by **Nasir Uddin Shamim** in Dhaka, Bangladesh. Say hello [on X](https://x.com/nusagain).

Other projects: [ZellaHQ](https://zellahq.com/) · [ProCreators](https://procreators.io/) · [NerdsX](https://nerdsx.com/) · [PrintXPDF](https://printxpdf.com/) · [Posora](https://posora.com/) · [AI in Bangla](https://aiinbangla.com/)

[MIT License](LICENSE) for the original work here. The Anek Bangla font uses the [SIL Open Font License](skills/paper-story/fonts/OFL.txt). Linked projects have their own terms.
