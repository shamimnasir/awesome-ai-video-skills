# Use one video skill in your own AI assistant

[Browse the 140 entries](WORKFLOWS.md) · [Open the searchable list](https://shamimnasir.github.io/awesome-ai-video-skills/#skills) · [Try Quiz reveal](https://shamimnasir.github.io/awesome-ai-video-skills/#skill-video-quiz-reveal)

**A skill is a set of written directions.** It tells an assistant what to ask for, how to plan the shots and what to check. It includes no model, stock footage, voice credits or video rendering service. The 108 original skills are plain Markdown files. The other 32 belong to separate projects.

## Will I spend credits?

| Action | What pays for it? |
| --- | --- |
| Search, copy instructions or download an original ZIP | No AI credits. The gallery does not contact an AI model. |
| Save a 4-second animation or PNG | Your browser draws the design and records it locally. No API key or AI credits. Normal device and data costs apply. |
| Ask a chat assistant for a script or code | The assistant's normal plan and usage rules apply. You may use included allowance. |
| Run an agent that generates images, speech or video | Each connected provider can have its own quota, credits or bill. A subscription to one service does not cover others. |
| Render existing local files in an offline editor | No AI request is necessary. Check the software and asset licenses. Cloud rendering is separate. |

**If you need a guarantee of zero AI usage**, stay in [the browser editor](https://shamimnasir.github.io/awesome-ai-video-skills/#video-quiz-reveal). Type a title, choose a size and select **Save video**. Wait four seconds, then play the downloaded file. You can combine several clips and your own narration in a local editor. This gives you a silent animated design per export, not a generated documentary or a complete narrated quiz.

Before using an assistant, check its usage and billing settings. Disable paid overages or automatic top-ups if you do not want them. A request to avoid spending is helpful but cannot override a provider's billing settings or undo the cost of the request itself.

## Start without installing anything

1. [Open Quiz reveal in the skill list](https://shamimnasir.github.io/awesome-ai-video-skills/#skill-video-quiz-reveal). Choose **Read instructions** to inspect it.
2. Select **Copy instructions**. In your own Claude, ChatGPT or Antigravity conversation, paste the instructions. Add the request below before sending.
3. Expect a written plan first. Review the answer and decide whether to render anything. Copying into one chat does not install the skill permanently.

> Follow the Quiz reveal instructions. Create a 12-second vertical quiz for beginners learning Spanish. Ask which word means apple. Give three choices, pause for three seconds, then reveal “manzana” with a short explanation. Return a table of time, visual, voiceover and captions. No external services, file uploads, installations or paid tools. Stop after the plan.

**Check the result.** The final row should end at 12 seconds. The answer should appear after the thinking pause. If the assistant gives you prose or code, you still need to render a video. If you already have a compatible local renderer, you can ask for the next step.

> Check which local rendering tools are already available. Use only my supplied files and local drawing or text. If possible, render a silent 720 × 1280 video, play it back and tell me where the file is. If rendering is unavailable, give me a shot list for my editor. Do not install anything or call external APIs.

## Claude

1. On the chosen original skill card, select **Download one skill (.zip)**. Keep this ZIP intact. It contains one folder, for example `video-quiz-reveal/SKILL.md`. Do not upload the entire collection as one skill.
2. In Claude, check **Settings → Capabilities** and enable **Code execution and file creation** or **Create and edit files** if available. Managed organizations may need admin permission.
3. Open [Plugins](https://claude.ai/plugins) → **Add → Upload plugin**. Upload the single ZIP. In the older interface, use **Customize → Skills → + → Create skill → Upload a skill**.
4. Check **Your plugins** and enable the skill if necessary. Start a new chat and ask “Use video-quiz-reveal to plan my Spanish quiz. List the inputs you need before rendering.”
5. If uploads are unavailable, use the copy-and-paste option above. A paid Claude account with usage credits enabled can spend them after included limits are reached.

[Claude instructions](https://support.claude.com/en/articles/12512180-use-skills-in-claude) · [Claude usage credits](https://support.claude.com/en/articles/12429409-manage-usage-credits-for-paid-claude-plans)

## ChatGPT

1. For a personal account, including Plus, start with **Copy instructions**. Paste the text and the example request into a new chat. No Skills menu is required.
2. If your workspace offers native Skills, go to **Plugins → Skills → Add → Upload from your computer**. Choose the single skill in the format the picker accepts. If it asks for a Markdown file, use **Download SKILL.md**. Review the scan and verify the item appears in your skills.
3. Ask “Use video-quiz-reveal. Give me the shot plan and name the check you will perform before export.” If ChatGPT cannot access the skill, paste the instructions into that conversation.

OpenAI lists native ChatGPT Skills for eligible Business, Enterprise, Healthcare and Edu workspaces, subject to settings. A personal subscription does not guarantee this menu. Ordinary chat and agent work have different allowances. Check your account before running repeated generations.

[ChatGPT Skills](https://help.openai.com/en/articles/20001066-skills-in-chatgpt) · [Usage limits](https://help.openai.com/en/articles/20001625-understanding-chatgpt-and-codex-shared-usage-limits)

## Google Antigravity

1. Download **one skill (.zip)** and extract it. Open the project folder you want to work in.
2. At the top of that project, create a folder called `.agents` and a folder named `skills` inside it. Move the extracted `video-quiz-reveal` folder inside `skills`.
3. Confirm the file path is exactly `.agents/skills/video-quiz-reveal/SKILL.md`. Avoid an extra ZIP wrapper folder. For availability across projects, Antigravity also documents `~/.gemini/config/skills/` as a global location.
4. Open a fresh task in that workspace. Ask “Use video-quiz-reveal for a 12-second Spanish quiz. Explain its acceptance check before making files.” If the assistant does not find it, check the folder depth, capitalization and workspace root.
5. For supported paid plans, review **Settings → Models → Enable AI credit overages**. Turn it off if you do not want overage credits used. The CLI has a **Use AI Credits** setting in `/config`. Separate external API keys can still incur charges.

[Antigravity skill folders](https://antigravity.google/docs/skills/) · [Quotas and overages](https://antigravity.google/docs/plans/)

## Choose another skill

The [complete list](WORKFLOWS.md) has links to each original skill and its separate preview. For original skills, **Download 108 workflows (.zip)** saves a library you can extract and browse. For community or vendor skills, use the linked author documentation. Review scripts, access to personal data, costs and licenses before installing. The gallery does not run these external tools for you.
