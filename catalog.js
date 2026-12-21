const tools=[],skills=[],recipes=[]
function add(repo,rows){
 for(const row of rows.split('\n')){
 const [name,description]=row.split('|')
 skills.push({repo,name,description,command:'npx skills add '+repo+' --skill '+name})
 }}
add('remotion-dev/skills',`remotion-best-practices|Plan React compositions
remotion-create|Scaffold a video project
remotion-markup|Arrange media, type and motion
remotion-studio|Preview a composition
remotion-render|Render video or stills
remotion-maps|Animate routes and markers
remotion-elements|Find reusable components
remotion-captions|Build timed subtitles
remotion-saas|Architect video apps
remotion-interactivity|Make controls editable
remotion-docs|Look up APIs
remotion-license|Review licensing options
remotion-upgrade|Migrate existing projects
remotion-multimedia|Process media assets`)
add('heygen-com/hyperframes',`hyperframes|Produce HTML video
hyperframes-cli|Preview and debug renders
hyperframes-registry|Find editable motion blocks
media-use|Source assets and mix audio
reverse-any-video|Reconstruct your own footage
style-sampling|Choose an explainer style
figma|Animate design assets
slideshow|Build a navigable deck
remotion-to-hyperframes|Port existing animations
agent-wrapped|Create a recap from history. Redact private data first`)
add('heygen-com/hyperframes-community-skills',`camera-3d-captions|Place words around a speaker in depth
day-in-my-life|Illustrate work history. Redact private data first
duo|Show two views on a foldable phone
p5-paint-animation|Paint text and images on screen
prod-by-claude|Sync code and music
session-story|Animate a session. Redact private data first
vox-explainer|Produce a collage essay
x-posting-license|Create a playful profile ID animation`)
const core=`OpenMontageInc/OpenMontage|Assemble multi-scene videos
nolangz/pixel2motion|Animate raster logos
FFmpeg/FFmpeg|Transcode and filter video
openai/whisper|Transcribe speech locally
SubtitleEdit/subtitleedit|Correct subtitle timing
motion-canvas/motion-canvas|Animate diagrams in TypeScript
ManimCommunity/manim|Explain math in Python
mrdoob/three.js|Build browser 3D scenes
airbnb/lottie-web|Play vector animations
juliangarnier/anime|Animate SVG and DOM
motiondivision/motion|Animate interfaces
processing/p5.js|Draw generative sketches
maplibre/maplibre-gl-js|Animate map views
audacity/audacity|Edit voiceovers
obsproject/obs-studio|Capture screens and cameras
AcademySoftwareFoundation/OpenTimelineIO|Exchange timelines
blender/blender|Animate 3D assets
mltframework/shotcut|Edit footage`
for(const row of core.split('\n')){
const [repo,description]=row.split('|');tools.push({repo,description,name:repo.split('/')[1]})}
function collection(visual,group,skill,rows){
 for(const row of rows.split('\n')){
 const [title,label,direction]=row.split('|')
 recipes.push({id:recipes.length,title,label,direction,group,skill,visual})
 }}
collection(0,'Type','remotion-markup',`Kinetic headline|MOVE|Cut three verbs on successive beats, scaling the active verb from 80 percent. Hold the final word for a second.
Bangla hook|আজই শুরু করুন|Use a Bengali font and animate whole words. Leave room above vowel marks and check shaping on a phone.
Trailer title|COMING SOON|Expose a release date through letter masks. Drop audio before the reveal and check the time zone.
Festival poster|Summer Fest|Reveal performers by approved billing tier. Pin date and venue and preserve sponsor clear space.
Keyboard shortcuts|⌘ K|Show the key combination before its result. Test Windows and Mac equivalents on the specified app version.
Digital billboard|Look up|Use venue dimensions. Test readability from a simulated viewing distance and keep the brand legible at the loop seam.
Neon sign|OPEN|Trace tubes from supplied lettering. Keep the core crisp under a broad glow and drift the intensity without flashing.
Credit roll|The crew|Roll the approved names at constant speed. Fit the longest role and reconcile every credit with the source.
Myth check|True or false?|Pose the claim as a question, reveal dated evidence and end on the supported conclusion with uncertainty visible.`)
collection(1,'Story','hyperframes',`Launch orbit|Orbit|Tilt orbital paths around the brand name. Sweep a satellite in front then resolve to a clean logo hold.
Science short|Gravity|Show tangential speed and gravity on a simplified orbit. Label the diagram as illustrative and answer one misconception.
Animated monogram|NU|Separate supplied vector initials into strokes. Trace internal details first and compare the resting silhouette to the source.
Network diagram|Connected|Group supplied nodes by category. Highlight one dependency path at a time and check edge direction against the graph.
Vinyl spin|Side B|Rotate the supplied label around the spindle at the selected RPM. Keep track information outside the disc.
Solar cycle|Day to night|Rotate a globe under fixed lighting with a consistent axis tilt. Mark accelerated time and match the initial orientation.
Math proof|Why it works|State the proposition, define symbols and animate one justified transformation per beat. Check excluded cases.
Team structure|Our team|Place the lead at center and expand reporting groups by level. Check shared roles against the current org chart.
Ecosystem map|Partners|Group approved partner marks into rings by function. Maintain equal logo weight and avoid implying unconfirmed partnerships.`)
collection(2,'Data','remotion-create',`Signal bars|Weekly growth|Read my dated series. Reveal bars from zero, show units and cite the dataset. Never invent values.
Quarterly recap|By quarter|Preserve missing quarters as gaps. Highlight the largest confirmed change and label the comparison period.
Weather history|Rainfall|Plot monthly totals with fixed scale and station ID. Separate missing measurements from dry days.
Survey results|Your answers|Show sample size and exact question. Flag multi-select questions and explain rounding discrepancies.
Sales funnel|Visit to sale|Track one cohort across stages. Show conversion from the prior step and suppress zero-denominator ratios.
Race leaderboard|Final lap|Sort by elapsed time at checkpoints. Preserve ties and mark withdrawals separately from finishes.
Inventory report|Stock check|Reconcile opening stock plus ledger movements with closing stock. Separate reserved and available amounts.
Color swatches|Color study|Use the supplied design tokens for animated bars. Label hex codes and sample the final render to verify color.
Funding pitch|Build together|Split the budget by documented use. Label prototype images and distinguish planned targets from completed work.`)
collection(3,'Audio','media-use',`Podcast pulse|After hours|Use real audio amplitude for mirrored bars. Duck the music during speech and label the speaker.
Music teaser|Side A|Pick eight cleared bars. Pulse on transients, reveal the track title once and cut on a bar boundary.
Voice cleanup|Clear voice|Sample noise from a silent gap. Compare identical phrases at equal loudness and check for metallic artifacts.
Interview audiogram|In conversation|Use speaker timestamps to change waveform color. Cross-check every quote with the recording.
Sound breakdown|Layer by layer|Solo ambience, foley and score before playing the full mix. Mark sync points and check summed peaks.
Drum breakdown|Kick and snare|Separate supplied stems into lanes. Light a lane at each transient and compare the result to the tempo grid.
Audio comparison|Dry vs wet|Align raw and processed tracks to sample onset. Alternate loudness-matched excerpts with clear labels.
Ambience loop|Still water|Crossfade a cleared ambience bed at matching textures. Inspect the join on headphones and drive motion from low frequencies.
Multilingual dub|Two languages|Segment at speaker pauses. Fit approved translations with authorized voices and flag rushed dialogue for rewrite.`)
collection(4,'Loops','hyperframes',`Night drive|MIDNIGHT|Scroll the ground toward camera beneath a striped sun. Match the grid phase across the seam.
Game intro|LEVEL ONE|Create an original arcade title over terrain. Travel whole tile widths and keep the title stationary.
Stream break|Back soon|Leave an empty webcam region and show the confirmed return time only if available. Provide a static fallback.
Parallax hills|Far away|Separate foreground, hills and sky with hidden overlaps. Move each by a whole tile distance at a different rate.
Stick figure gag|Almost there|Stage a jump with anticipation and a harmless surprise landing. Plant the feet and maintain limb lengths.
Tunnel ride|Through|Repeat arch geometry at equal distances. Move the camera by one arch spacing and check near-plane clipping.
City timelapse|Rush hour|Stabilize on the skyline and smooth exposure shifts. Blend matching traffic patterns around the loop point.
Retro scan|Rewind|Run one soft scan band through a supplied still and wrap it offscreen. Preserve a clean text layer above the effect.
Run cycle|Stride|Key contact, compression, passing and lift poses. Move the ground under the planted foot without sliding.`)
