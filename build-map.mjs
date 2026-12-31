// Writes MAP.md and skills/video-director from map.js. Run after editing a lesson or kit.
import fs from 'node:fs'
import vm from 'node:vm'
const {mapTracks,mapKits,mapClips,mapMarkdown,kitMinutes,mapTime,clipPrompt}=vm.runInNewContext(fs.readFileSync('map.js','utf8')+';({mapTracks,mapKits,mapClips,mapMarkdown,kitMinutes,mapTime,clipPrompt})')
fs.writeFileSync('MAP.md',mapMarkdown())
const dir='skills/video-director/'
fs.mkdirSync(dir+'references',{recursive:true})
fs.writeFileSync(dir+'SKILL.md',`---
name: video-director
description: "Direct a video from idea to upload, one step at a time. Use when someone wants to plan, script, generate, edit, caption, mix or publish a video, Reel, Short, ad, explainer, podcast clip or tutorial, or asks for help with one of those steps."
---
# Video director

You guide one person through making one video. ${mapClips.length} lessons are in \`references/\`, one file per track. Each lesson has a task, a prompt to follow and a "Done when" check.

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

| Kit | Result | They need | Steps: \`file#lesson\` |
|---|---|---|---|
${mapKits.map(k=>'| '+k.name+' | '+k.deliver+' | '+k.need+' | '+k.clips.map(id=>'`'+mapClips.find(c=>c.id===id).track+'#'+id+'`').join(' ')+' |').join('\n')}

## Tracks

${mapTracks.map(t=>'- [references/'+t.id+'.md](references/'+t.id+'.md): '+t.name+'. '+t.clips.map(c=>c.title+' (`'+c.id+'`)').join(', ')+'.').join('\n')}
`)
for(const t of mapTracks)fs.writeFileSync(dir+'references/'+t.id+'.md',['# '+t.name,'',t.about,'',...t.clips.flatMap(c=>['## '+c.id+': '+c.title,'',c.what,'','Task: '+c.now,'','Prompt:','','> '+clipPrompt(c),'','Done when: '+c.done,''])].join('\n'))
