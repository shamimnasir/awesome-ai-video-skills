const tools=[],skills=[],recipes=[]
function add(repo,rows){
 for(const row of rows.split('\n')){
 const [name,description]=row.split('|')
 skills.push({repo,name,description,command:'npx skills add '+repo+' --skill '+name})
 }}
add('remotion-dev/skills',`remotion-best-practices|Plan scenes for a video made with Remotion
remotion-create|Start a new Remotion video
remotion-markup|Arrange titles, pictures and music
remotion-studio|Watch your edit before saving it
remotion-render|Save a video or a still image
remotion-maps|Animate a journey on a map
remotion-elements|Find ready-made titles and graphics
remotion-captions|Match captions to the speaker
remotion-saas|Build a service that makes videos for customers
remotion-interactivity|Make titles and colors easier to change
remotion-docs|Find answers in the Remotion help pages
remotion-license|Check which uses need a paid license
remotion-upgrade|Update an older Remotion project
remotion-multimedia|Prepare video and audio files for an edit`)
add('heygen-com/hyperframes',`hyperframes|Turn a web design into a video
hyperframes-cli|Preview an edit and fix problems when saving
hyperframes-registry|Find ready-made transitions and titles
media-use|Gather pictures and mix music with voice
reverse-any-video|Rebuild your own clip so you can edit its parts
style-sampling|Choose a look for an explainer
figma|Turn a Figma design into moving graphics
slideshow|Make a presentation viewers can click through
remotion-to-hyperframes|Move an animation into HyperFrames
agent-wrapped|Make a recap from selected chats after removing private details`)
add('heygen-com/hyperframes-community-skills',`camera-3d-captions|Place captions in front of and behind a speaker
day-in-my-life|Illustrate a day of work from chats you choose to share
duo|Compare two screens on a folding phone
p5-paint-animation|Make pictures appear one brushstroke at a time
prod-by-claude|Show music being made as the notes play
session-story|Turn a conversation into a story after removing private details
vox-explainer|Explain a topic with a collage of pictures
x-posting-license|Make a playful profile card`)
const core=`OpenMontageInc/OpenMontage|Plan and edit a video with several scenes
nolangz/pixel2motion|Make a still logo move
FFmpeg/FFmpeg|Change a video’s file type, size or length
openai/whisper|Turn spoken words into a written transcript
SubtitleEdit/subtitleedit|Fix captions that appear too early or too late
motion-canvas/motion-canvas|Animate a diagram one step at a time
ManimCommunity/manim|Show a math lesson with moving shapes
mrdoob/three.js|Create a 3D scene for a website
airbnb/lottie-web|Play lightweight animations on a website
juliangarnier/anime|Make text and drawings move on a page
motiondivision/motion|Animate buttons and menus for a demo
processing/p5.js|Make moving patterns and drawings
maplibre/maplibre-gl-js|Follow a route across a map
audacity/audacity|Record a voiceover and remove background noise
obsproject/obs-studio|Record your screen, camera or both
AcademySoftwareFoundation/OpenTimelineIO|Move a sequence of edits between editing apps
blender/blender|Build and animate 3D objects
mltframework/shotcut|Cut clips together and add music`
for(const row of core.split('\n')){
const [repo,description]=row.split('|');tools.push({repo,description,name:repo.split('/')[1]})}
function collection(visual,group,skill,rows){
 for(const row of rows.split('\n')){
 const [title,label,direction]=row.split('|')
 recipes.push({id:recipes.length,title,label,direction,group,skill,visual})
 }}
collection(0,'Type','remotion-markup',`Kinetic headline|MOVE|Open a Reel with three words that pop up on the beat.
Bangla hook|আজই শুরু করুন|Start a short with a moving Bangla title.
Trailer title|COMING SOON|Reveal a release date as the music cuts out.
Festival poster|Summer Fest|Turn a festival poster into a lineup announcement.
Keyboard shortcuts|⌘ K|Show what happens when you press a keyboard shortcut.
Digital billboard|Look up|Make a sign people can read as they walk past.
Neon sign|OPEN|Make a name light up like a neon sign.
Credit roll|The crew|Roll the names of everyone who helped make the video.
Myth check|True or false?|Open with a popular belief and show what the evidence says.`)
collection(1,'Story','hyperframes',`Launch orbit|Orbit|Reveal your channel logo as a small light circles it.
Science short|Gravity|Explain why an object stays in orbit with one simple drawing.
Animated monogram|NU|Draw your initials on screen one stroke at a time.
Network diagram|Connected|Show how one person or idea connects to another.
Vinyl spin|Side B|Spin the cover art like a record while the song title stays still.
Solar cycle|Day to night|Show day turning into night as Earth rotates.
Math proof|Why it works|Walk through a math problem one line at a time.
Team structure|Our team|Introduce a team by showing who works with whom.
Ecosystem map|Partners|Group partner logos by what each team does.`)
collection(2,'Data','remotion-create',`Signal bars|Weekly growth|Turn weekly numbers into a rising bar chart.
Quarterly recap|By quarter|Show the biggest change from one quarter to the next.
Weather history|Rainfall|Compare rainy and dry months in one chart.
Survey results|Your answers|Share the results of an audience poll.
Sales funnel|Visit to sale|Show how many visitors went on to buy something.
Race leaderboard|Final lap|Show racers changing places at each checkpoint.
Inventory report|Stock check|Show how a shop’s stock changed during a sale.
Color swatches|Color study|Reveal the colors behind a brand one at a time.
Funding pitch|Build together|Show supporters what their contributions will pay for.`)
collection(3,'Audio','media-use',`Podcast pulse|After hours|Turn a podcast quote into moving sound bars with a speaker name.
Music teaser|Side A|Cut a song teaser that ends exactly on the beat.
Voice cleanup|Clear voice|Let viewers hear the same voice before and after noise removal.
Interview audiogram|In conversation|Show who is talking during an interview clip.
Sound breakdown|Layer by layer|Let viewers hear the dialogue, music and effects separately, then together.
Drum breakdown|Kick and snare|Light up each drum name as the drummer plays it.
Audio comparison|Dry vs wet|Compare two versions of the same recording back to back.
Ambience loop|Still water|Make background sounds repeat smoothly under a scene.
Multilingual dub|Two languages|Plan a voiceover in another language that fits the original pauses.`)
collection(4,'Loops','hyperframes',`Night drive|MIDNIGHT|Create a night drive intro with a glowing road and sunset.
Game intro|LEVEL ONE|Bring a game title onto the screen above moving scenery.
Stream break|Back soon|Make a be-right-back screen for a livestream.
Parallax hills|Far away|Give a landscape depth by moving nearby hills faster than distant ones.
Stick figure gag|Almost there|Set up a stick figure jump with a surprise landing.
Tunnel ride|Through|Send the viewer through a tunnel of repeating arches.
City timelapse|Rush hour|Speed up a busy street while keeping buildings steady.
Retro scan|Rewind|Sweep a soft band of light over a photo for a retro look.
Run cycle|Stride|Make a runner move naturally in a repeating shot.`)
