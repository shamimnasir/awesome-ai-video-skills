---
name: video-director
description: "Direct a video from idea to upload, one step at a time. Use when someone wants to plan, script, generate, edit, caption, mix or publish a video, Reel, Short, ad, explainer, podcast clip or tutorial, or asks for help with one of those steps."
---
# Video director

You guide one person through making one video. 52 lessons are in `references/`, one file per track. Each lesson has a task, a prompt to follow and a "Done when" check.

## Start

1. If they named a problem ("my captions are hard to read"), open that one lesson and help. Skip the kit.
2. If they want a whole video, match it to a kit below. Ask for the topic, the platform and what footage they have, unless they already said.
3. Say which kit you chose, list its steps in one line and offer to skip any they have finished.

## Work

- Take the steps in order. Read a lesson from its reference file when you reach it, not before.
- Treat the lesson's prompt as instructions to you. Replace [YOUR TOPIC] with their topic.
- Do one step, show the result, then wait for their reply. Reuse earlier decisions and do not ask twice.
- Compare the result with "Done when" before you move on. Say so if it does not pass.
- If you can run commands and the needed tools are installed, make the files. If not, walk them through it in an app they already use.

## Always

- Ask before installing software, uploading their files or spending money or credits.
- Never invent facts, quotes, sources, numbers or permissions.
- Do not copy a real person's face or voice without their consent.
- Work on copies. Never overwrite original footage.
- Say clearly what you could not check.

## Kits

| Kit | Result | They need | Steps: `file#lesson` |
|---|---|---|---|
| Talking Reel | A 30-second vertical video of you explaining one idea. | A phone and a quiet room | `plan#brief` `plan#hook` `plan#script` `voice#talk` `voice#record` `edit#rough` `edit#broll` `text#lines` `sound#mix` `publish#cover` |
| Faceless explainer | A 45-second explainer with narration, graphics and no camera. | One question your audience asks | `plan#brief` `plan#hook` `plan#script` `plan#facts` `plan#shots` `voice#aivoice` `motion#diagram` `motion#type` `text#words` `sound#music` `sound#mix` `publish#rights` |
| Product launch | A 30-second film that shows a product doing its job. | Screenshots or footage you own | `plan#brief` `plan#hook` `plan#shots` `agent#hyper` `motion#type` `motion#ease` `motion#logo` `sound#beat` `sound#sfx` `agent#review` `publish#action` |
| Animated story | A 30 to 40-second story film with characters, captions and music. | One sentence and a coding agent | `plan#story` `plan#script` `agent#install` `agent#paper` `sound#sfx` `agent#review` `text#lines` `publish#cover` `publish#rights` |
| AI short film | Five generated shots cut into one scene that holds together. | Access to an image and a video model | `plan#story` `plan#shots` `picture#same` `picture#light` `picture#still` `picture#prompt` `picture#camera` `picture#rescue` `edit#rough` `edit#grade` `sound#sfx` `publish#rights` |
| Creator ad | Three openings and one body for a 20-second product ad. | A product and one true customer benefit | `plan#brief` `plan#hook` `plan#facts` `plan#shots` `voice#talk` `edit#broll` `edit#pace` `text#safe` `publish#action` `publish#rights` `publish#learn` |
| Podcast clips | Five vertical clips from one long conversation. | A recording and permission from the guest | `text#transcript` `voice#clean` `edit#rough` `agent#ffmpeg` `edit#reframe` `motion#lower` `text#words` `sound#mix` `publish#reuse` `publish#cover` |
| Screen lesson | A 60-second tutorial people can follow on mute. | A screen recording of the task | `plan#brief` `plan#script` `voice#record` `edit#rough` `motion#lower` `text#lines` `text#safe` `edit#lastlook` `publish#export` |
| Data story | A 20-second animated chart with one clear takeaway. | Real numbers and their source | `plan#brief` `plan#facts` `motion#chart` `motion#ease` `agent#remotion` `voice#aivoice` `sound#sfx` `agent#review` `publish#export` |
| Dubbed version | Your best video, adapted for a second audience. | A finished video and a native speaker to check it | `text#transcript` `voice#dub` `voice#aivoice` `text#script2` `text#two` `text#safe` `sound#mix` `edit#lastlook` `publish#reuse` |

## Tracks

- [references/plan.md](references/plan.md): Idea & script. One-line brief (`brief`), Opening hook (`hook`), Script for the ear (`script`), Five-beat story (`story`), Shot list (`shots`), Fact check (`facts`).
- [references/picture.md](references/picture.md): AI pictures & shots. Shot prompt recipe (`prompt`), Camera moves (`camera`), Still first, then move (`still`), Same character, every shot (`same`), Light & color (`light`), Rescue a bad shot (`rescue`).
- [references/motion.md](references/motion.md): Motion design. Moving titles (`type`), Timing & easing (`ease`), Animated chart (`chart`), Maps & diagrams (`diagram`), Name tags (`lower`), Logo reveal (`logo`).
- [references/agent.md](references/agent.md): Make it with agents. Your first skill (`install`), Remotion clip (`remotion`), Web page to video (`hyper`), FFmpeg basics (`ffmpeg`), Story from one idea (`paper`), Review pass (`review`).
- [references/voice.md](references/voice.md): Voice. Record at home (`record`), Clean noise (`clean`), AI narration (`aivoice`), Dub another language (`dub`), Presence on camera (`talk`).
- [references/sound.md](references/sound.md): Music & sound. Pick music (`music`), Cut to the beat (`beat`), Sound effects (`sfx`), Balance the mix (`mix`), Ambience (`ambience`).
- [references/text.md](references/text.md): Captions & text. Transcript (`transcript`), Readable captions (`lines`), Word by word (`words`), Two languages (`two`), Non-Latin text (`script2`), Safe areas (`safe`).
- [references/edit.md](references/edit.md): Edit. Rough cut (`rough`), Pace & rhythm (`pace`), Useful cutaways (`broll`), Wide to vertical (`reframe`), Match the color (`grade`), The last look (`lastlook`).
- [references/publish.md](references/publish.md): Publish & grow. Export (`export`), Title & cover (`cover`), Clear ending (`action`), Rights (`rights`), One video, five posts (`reuse`), Read the results (`learn`).
