---
name: paper-story
description: "Turn one idea into a finished paper-cut story video (MP4) with animated characters, word-by-word captions, original music and sound effects. Use when someone asks for an animated story, a Reel, Short or TikTok, a fable, a kids' story, a folk tale, a brand story or an explainer told as a story, in Bangla, English or another language. Renders locally with Chrome and ffmpeg. No API key, AI credits or npm install."
---
# Paper Story

You write a small JSON story file. `render.mjs` turns it into a finished film that looks like a paper theatre: layered cut paper, jointed puppets, drifting cameras, captions, music and sound. Every frame is drawn by code, so any word or colour can change and be rendered again.

Run commands from this skill's folder, or use the full path to `render.mjs`. Save the user's story and video in their project, not in this folder.

## Before you start

Check once: `node --version` (22 or newer), `ffmpeg -version`, and Chrome, Edge or Chromium. If something is missing, say what and ask before installing it.

## Steps

1. **Get the idea.** One sentence is enough. If the user did not say, use their own language, vertical `9:16` and about 30 seconds. State those choices and carry on. Ask only when the idea itself is unclear.
2. **Write the story** with the rules below. Show the lines and ending to the user as plain text. If they asked you to just make it, keep going.
3. **Write the JSON.** Start from [stories/lantern.en.json](stories/lantern.en.json) or [stories/lantern.bn.json](stories/lantern.bn.json).
4. **Look before you render.** This takes seconds and makes one picture per scene:

   ```bash
   node render.mjs my-story.json sheet.png --stills
   ```

   Open `sheet.png` and look at it. Fix every scene where a face is covered, a character is cut off, two things overlap, or the picture does not show what the line says.
5. **Render.** Expect a few minutes for a 30-second vertical video.

   ```bash
   node render.mjs my-story.json my-story.mp4
   ```
6. **Check the result.** Pull a few frames with ffmpeg and look at them. Then give the user the MP4 and the JSON, and say how to change a line.

Never say the video is finished without having looked at frames from it.

## Writing a story people finish

- **Title is the hook.** 3 to 6 words that raise a question. "The Girl Who Mailed Light" works. "A Story About Kindness" does not.
- **5 to 8 scenes. One line each, 6 to 14 words.** One action per line. Read it aloud.
- **Want, trouble, turn, payoff.** Show what someone wants, what goes wrong, the moment it changes, then an ending that answers the title.
- **Show it, do not explain it.** "The neighbour laughed" beats "People did not support her".
- **Ending line:** under 6 words, worth sending to a friend. Not a lecture.
- Write directly in the target language. Do not translate an English draft word for word. For Bangla, use spoken Bangla and end sentences with `।`.
- Keep facts true. For a real event or person, check sources first and tell the user which ones. Never invent quotes. Do not retell a copyrighted story or copy a known character.

## Directing

- Change the setting, time or shot in every scene. Let time follow feeling: `storm` for trouble, `dawn` or `day` for relief.
- Use `medium` or `close` when a feeling matters. Use `wide` for places and journeys.
- Two characters who talk should face each other, near x 0.28 and 0.72.
- Place characters between x 0.2 and 0.8. For someone walking in, start at x -0.2.
- One or two props per scene. A prop that returns, such as the lantern, ties the story together.

## Story file

Only `scenes` is required. Wrong values stop the render with a list of what to fix.

| Field | Values |
|---|---|
| `title`, `ending` | Large text over the first and last scene |
| `lang` | `en`, `bn`, `ar`, `hi`, `ja`… Sets word breaks and right-to-left text |
| `size` | `9:16` (default), `16:9`, `1:1` |
| `music` | `tender` (default), `bright`, `tense`, `none` |
| `effects` | `false` turns off paper, water, rain and chime sounds |
| `credit` | Small text at the end. Optional |
| `font` | Path to a font file. Bangla and Latin are included. Other scripts use the computer's fonts unless you set one |
| `cast` | Named characters, see below |
| `scenes` | List of scenes, see below |

**Cast member:** `size` 0.4 to 1.5 (a child is about 0.85), `hair` short, long, bun, braids, cap, scarf, bald, curly · `wear` shirt, dress, long · colours as `#rrggbb`: `skin`, `top`, `bottom`, `trim`, `shoes`, `haircolor`, `beard` (a colour adds a beard).

**Scene**

| Field | Values |
|---|---|
| `text` | The caption line |
| `setting` | village, river, sea, city, forest, room, hills |
| `time` | dawn, day, dusk, night, storm |
| `weather` | none, rain, snow, stars, fireflies, petals, fog |
| `camera` | push (default), pull, left, right, still |
| `shot` | wide (default), medium, close |
| `focus` | 0 to 1, the point the camera moves toward |
| `seconds` | Leave out to fit the words or the voice |
| `voice` | Path to an audio file for this line |
| `headline` | Large text over this scene |
| `actors` | `who`, `x`, `to` (move to), `y`, `face` left or right, `pose`, `mood`, `holds` (any prop), `color` (of the held prop), `in`: `"boat"` |
| `props` | `type`, `x`, `to`, `y`, `size`, `color`, `motion`, `lit` (adds a lantern), `front` (draws over actors) |

`pose` stand, walk, talk, wave, point, hold, sit, row, cheer, think
`mood` calm, happy, sad, surprised, worried, angry
`type` lantern, paperboat, boat, tree, kite, book, phone, letter, coin, heart, flower, bird, star, lamp, clock, box, table, umbrella
`motion` still, float, rise, drop, spin, swing, fly

`x` runs 0 (left) to 1 (right). `y` is measured from the ground: -0.2 is higher, 0.03 is closer to the viewer.

## Adding a voice

The film works without one. To add narration, make one audio file per line and set `voice` in each scene. Leave out `seconds`: scenes stretch to fit and the music dips under the speech.

The user can record on a phone, or you can use a voice tool they already have. Tell them the cost first, and never clone a voice without the owner's permission.

## When something is not in the list

If a story needs a prop or setting that does not exist, first retell the moment with what is here. If the user wants it added, draw it in `engine.js` next to the others with `sheet()`, add its name to the list at the top of that file, then check it with `--stills`.

## License

The code, sample stories and generated music are MIT. You can publish and sell the videos you make. The included Anek Bangla font uses the SIL Open Font License ([fonts/OFL.txt](fonts/OFL.txt)).
