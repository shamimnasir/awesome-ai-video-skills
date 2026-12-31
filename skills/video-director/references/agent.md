# Make it with agents

Let a coding agent build and render the file for you.

## install: Your first skill

Give an AI agent a repeatable video skill.

Task: Install one skill in an empty folder and ask the agent what it can do.

Prompt:

> I use a coding agent that can run commands. Help me try one video skill safely for [YOUR TOPIC]. Use a new empty folder. Before installing, read the skill instructions and scripts, then tell me in plain language what they run, what they download, whether they need an API key and what could cost money. Wait for my yes. Then install it, make the smallest possible test clip and tell me where the file is. Finish by explaining how to remove everything.

Done when: You have a rendered file, and you know what the agent ran.

## remotion: Remotion clip

Build a video from code you can edit and render again.

Task: Make a 5-second clip with the title and color as settings.

Prompt:

> Create a small Remotion project for a 5-second video about [YOUR TOPIC]. Make it vertical, 1080 by 1920, 30 frames per second. Put the title, colors and length in one settings object at the top. Use one background, one title and one supporting graphic. Show me the preview and three still frames at the start, middle and end before rendering. Then render an MP4. Check the current Remotion license terms and tell me whether my use might need a paid license.

Done when: Changing one word and rendering again takes under a minute of your time.

## hyper: Web page to video

Turn HTML you already understand into motion.

Task: Animate one section of a page you own.

Prompt:

> Use HyperFrames to make a 6-second video about [YOUR TOPIC] from a single HTML page. If I have a website or screenshots I own, use those. Otherwise use type and shapes. Make one idea per scene with no more than three scenes. Every movement must depend on the video time, not on a random value or the clock. Show me still frames before you render. Then export an MP4 and list which lines to edit for the text and colors.

Done when: It renders the same way twice.

## ffmpeg: FFmpeg basics

Trim, resize and join files without opening an editor.

Task: Copy a file, then trim ten seconds from the copy.

Prompt:

> Write FFmpeg commands for my video about [YOUR TOPIC]. First ask me for the file name and what I want done: trim, join, resize, add a voice track, add subtitles, make a GIF or shrink the file. Never overwrite the original. Explain each part of the command in one short line. Include an ffprobe command that checks the length, size and sound of the result. If quality could drop, tell me before I run it.

Done when: The original file is untouched and the new one plays.

## paper: Story from one idea

Get a finished paper-cut film with captions, music and sound.

Task: Install Paper Story and give it one sentence.

Prompt:

> Use the paper-story skill to make a 30-second vertical video about [YOUR TOPIC]. Write it in simple language with one main character. Show me a picture of every scene before you render. After I approve them, render the MP4 and tell me which line in the story file to change if I want a different ending. If the skill is missing, tell me this command and wait: npx skills add shamimnasir/awesome-ai-video-skills --skill paper-story

Done when: You have an MP4 and a story file you can edit.

## review: Review pass

Make the agent look at its own work before you do.

Task: Ask for stills at five moments and a list of faults.

Prompt:

> Review the video you just made about [YOUR TOPIC] before I watch it. Save still frames at the start, at every scene change and at the end, then look at them. Check for text that is cut off, too small or on screen for too short a time, overlaps, empty frames, uneven spacing and spelling. Check that the sound starts and ends cleanly and that the length matches the plan. List what you found, worst first. Fix the top three, then show me before and after stills. Say clearly what you could not check.

Done when: The agent found a problem and fixed it before you noticed.
