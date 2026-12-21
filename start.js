// The quick-start instructions are localized. The rest of the catalog is in English.
const starts = {
 en:['English','Make your first moving title','Hello, world!','Open the example and type a few words.','Pick Vertical for a Reel or Wide for YouTube.','Select “Save video” and stay on this tab for four seconds.','Make my title'],
 es:['Español','Crea tu primer vídeo','¡Hola, mundo!','Abre el ejemplo y cambia el título.','Elige el formato de pantalla.','Pulsa «Save video» y deja esta pestaña abierta y visible durante cuatro segundos.','Probar el ejemplo'],
 pt:['Português','Crie seu primeiro vídeo','Olá, mundo!','Abra o exemplo e altere o título.','Escolha o formato da tela.','Clique em “Save video” e mantenha a aba visível por quatro segundos.','Testar o exemplo'],
 fr:['Français','Créez votre première vidéo','Bonjour le monde !','Ouvrez l’exemple et changez le titre.','Choisissez un format d’écran.','Cliquez sur « Save video » et restez sur cet onglet pendant quatre secondes.','Essayer l’exemple'],
 de:['Deutsch','Dein erster Clip','Hallo Welt!','Öffne das Beispiel und ändere den Titel.','Wähle ein Bildformat.','Klicke auf „Save video“ und bleibe vier Sekunden auf diesem Tab.','Beispiel öffnen'],
 ar:['العربية','أنشئ مقطعك الأول','مرحبًا بالعالم','افتح المثال وغيّر العنوان.','اختر أبعاد الفيديو.','اضغط على «Save video» وابقَ في علامة التبويب هذه لأربع ثوانٍ.','جرّب المثال'],
 hi:['हिन्दी','अपना पहला वीडियो बनाएँ','नमस्ते दुनिया','उदाहरण खोलें और शीर्षक बदलें।','स्क्रीन का आकार चुनें।','“Save video” दबाएँ और चार सेकंड तक इसी टैब पर रहें।','उदाहरण आज़माएँ'],
 bn:['বাংলা','প্রথম ভিডিও তৈরি করুন','হ্যালো বিশ্ব','উদাহরণটি খুলে শিরোনাম বদলান।','স্ক্রিনের অনুপাত বেছে নিন।','“Save video” চাপুন এবং চার সেকেন্ড এই ট্যাবেই থাকুন।','উদাহরণ খুলুন'],
 zh:['中文（简体）','制作你的第一段视频','你好，世界','打开示例并修改标题。','选择画面比例。','点击“Save video”，在当前标签页停留四秒。','打开示例'],
 ja:['日本語','最初の動画を作る','こんにちは世界','サンプルを開き、タイトルを変更します。','画面の比率を選びます。','「Save video」を押して、このタブを表示したまま4秒間待ちます。','サンプルを試す'],
 id:['Bahasa Indonesia','Buat video pertama Anda','Halo dunia!','Buka contoh dan ubah judulnya.','Pilih rasio layar.','Klik “Save video” dan tetap di tab ini selama empat detik.','Coba contoh'],
 ko:['한국어','첫 영상 만들기','안녕하세요','예시를 열고 제목을 바꾸세요.','화면 비율을 선택하세요.','“Save video”를 누르고 이 탭에서 4초 동안 기다리세요.','예시 열기']
}
for(const [code,[name]] of Object.entries(starts)) $('language').add(new Option(name,code))
const locale=navigator.language.split('-')[0]
$('language').value=Object.hasOwn(starts,locale)?locale:'en'
function localize(){
 const code=$('language').value
 const [,heading,,one,two,three,action]=starts[code]
 $('walk').lang=code
 $('walk').dir=code==='ar'?'rtl':'ltr'
 $('intro').textContent=heading
 $('steps').replaceChildren()
 for(const step of [one,two,three])el('li',$('steps'),step)
 $('try').textContent=action
}
$('language').onchange=localize
$('try').onclick=()=>{
 openEditor(recipes.find(r=>r.title==='Kinetic headline'))
 $('label').value=starts[$('language').value][2]
 update()
}
localize()
