# Start with one video skill

[Browse all skills](https://shamimnasir.github.io/awesome-ai-video-skills/directory.html#browse) · [See real examples](https://shamimnasir.github.io/awesome-ai-video-skills/directory.html#showcase) · [Open the free playground](https://shamimnasir.github.io/awesome-ai-video-skills/playground.html)

A skill is a set of instructions for an AI assistant. It may come with scripts or depend on another app. Choose one small task for your first try.

## Try captions without installing anything

1. Open [Remotion Captions](https://shamimnasir.github.io/awesome-ai-video-skills/directory.html#entry/remotion-dev/skills/remotion-captions). Read the summary. The animation is a visual hint. A **Watch demo** link, when present, opens a separate example.
2. Select **Copy prompt**. Open ChatGPT, Claude or Antigravity and paste it into a new chat. Add a transcript you can share, the length of the clip and its language.
3. Try this example if you have no footage yet.

> My clip lasts six seconds. From zero to three seconds I say “Watch the dough double.” From three to six I say “Now fold it once.” Show the two caption lines with their start and stop times. Use plain English. Do not run code or spend credits.

4. Check the wording, then add the lines to the text track in your editor. If timing is off, ask for shorter lines. Sending a prompt uses your account’s usual limits.

This gives you a plan. A chat needs access to the relevant files, software and permissions to create a finished video.

## Install the actual skill in a project

These steps are for creators already using a coding assistant. If you prefer to stay in chat, skip this section.

1. Click **Setup & install**. Read the linked SKILL.md, supporting scripts and current project README. The directory links to a snapshot. The install command uses the current project. Check that both versions still agree.
2. Open a new project folder in Claude Code, Codex or another supported coding environment. Use its terminal, the panel where you can type commands. For Antigravity check whether your installed version offers a compatible project skills folder or a supported choice in the installer. Never select a different assistant just to finish the setup.
3. If the project uses the [skills CLI](https://github.com/vercel-labs/skills), install [Node.js](https://nodejs.org/) if needed. For the example above, list the available skills first.

    npx skills add remotion-dev/skills --list

4. Look for the exact name remotion-captions. If it appears, run the following command. Choose your assistant and the current project when asked. Review the proposed files before confirming.

    npx skills add remotion-dev/skills --skill remotion-captions

5. Reopen the session. Ask “Which caption skills can you see? Use remotion-captions to suggest timings for my six-second transcript. List any missing dependencies before creating files.”
6. If it is missing, check the project folder and the publisher’s installation instructions. Some projects use plugins, external apps or different folder layouts. Installing a skill does not install every video tool it uses.

**For HyperFrames**, start with [the main skill](https://shamimnasir.github.io/awesome-ai-video-skills/directory.html#entry/heygen-com/hyperframes/hyperframes). Ask for a five-second title with your own wording. Request a preview before exporting. **For a voiceover**, check the voice provider’s permission and billing requirements before generating audio.

## Compare and save

- **Most installs** uses rounded, per-skill counts from [skills.sh](https://skills.sh/). A batch install can include several skills. The counts do not tell us how many people use the skill every day.
- **Most repo stars** and **Most forks** apply to the entire GitHub project. Several cards can share one score. Recent updates use the last repository push.
- **Trending this week** uses the increase in repository stars between checks 6 to 8 days apart. Results appear after a week of successful checks. Missing data sorts last.
- **Found on X** links to the post that pointed us to a project. Mentioning a project does not mean the author tested every file. We do not rank by likes or bookmarks.
- **Community index** lists additional public files with a skill name and description. Those entries have no recommended install command. Review before using any external skill. Neither tier is a security certification.
- **Save** keeps a favorite in this browser. **Download list** saves all current matches including those below Show more. It contains prompts and source links. No third-party programs are bundled.
- **Pause previews** stops the illustrations. Use **Watch demo** for linked examples. Their creators own their media.

## Make a free clip instead

[Open the playground](https://shamimnasir.github.io/awesome-ai-video-skills/playground.html). Edit a four-second animation in your browser or [get the original plans](https://shamimnasir.github.io/awesome-ai-video-skills/#skills). The 108 plans and the editing tools are separate resources. You can [follow the playground tutorial](GUIDE.md) without using an AI service.

Never paste API keys or private client material into prompts. Check permissions, model fees, licenses and commercial restrictions before using a project. Stop if an installer asks for unexpected access.
