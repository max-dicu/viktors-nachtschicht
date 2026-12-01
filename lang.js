'use strict';
// Viktors Nachtschicht: Sprachen + Sprachwahl als Überwachungs-Monitor (grünes Terminal, Kanäle)
(function () {
  if (!window.LangKit) return;
  const data = `Nachtwache · Viktors Spielscheune|Night watch · Viktor's Play Barn|Paza de noapte · Hambarul de joacă al lui Viktor|Нощна стража · Игралната плевня на Виктор|Gece nöbeti · Viktor'un Oyun Ahırı|Ночной дозор · Игровой амбар Виктора
Vier Viktors. Ein Daniel. Zwei Türen. Halte bis 6 Uhr durch.|Four Viktors. One Daniel. Two doors. Hold out until 6 a.m.|Patru Viktori. Un Daniel. Două uși. Rezistă până la ora 6.|Четири Виктора. Един Даниел. Две врати. Издръж до 6 сутринта.|Dört Viktor. Bir Daniel. İki kapı. Sabah 6'ya kadar dayan.|Четыре Виктора. Один Даниэль. Две двери. Продержись до 6 утра.
Neues Spiel|New game|Joc nou|Нова игра|Yeni oyun|Новая игра
Weiter: Nacht 2|Continue: night 2|Continuă: noaptea 2|Напред: нощ 2|Devam: 2. gece|Дальше: ночь 2
Q / E Licht · A / D Türen · Leertaste Kamera|Q / E light · A / D doors · Space camera|Q / E lumină · A / D uși · Spațiu cameră|Q / E светлина · A / D врати · Интервал камера|Q / E ışık · A / D kapılar · Boşluk kamera|Q / E свет · A / D двери · Пробел камера
Koop mit bis zu 4 Leuten|co-op with up to 4 people|co-op cu până la 4 oameni|кооп до 4 души|4 kişiye kadar ortak oyun|кооп до 4 человек
👥 Mehrspieler (bis 4)|👥 Multiplayer (up to 4)|👥 Multiplayer (până la 4)|👥 Мултиплейър (до 4)|👥 Çok oyunculu (4'e kadar)|👥 Мультиплеер (до 4)
👥 Mehrspieler|👥 Multiplayer|👥 Multiplayer|👥 Мултиплейър|👥 Çok oyunculu|👥 Мультиплеер
Bis zu 4 Wächter teilen sich Büro, Türen und Strom. Jeder hat seine eigene Kamera.|Up to 4 guards share the office, doors and power. Everyone has their own camera.|Până la 4 paznici împart biroul, ușile și curentul. Fiecare are camera lui.|До 4 пазачи делят офиса, вратите и тока. Всеки има своя камера.|4 bekçiye kadar ofisi, kapıları ve elektriği paylaşır. Herkesin kendi kamerası var.|До 4 охранников делят офис, двери и электричество. У каждого своя камера.
Raum erstellen|Create room|Creează cameră|Създай стая|Oda oluştur|Создать комнату
– oder –|– or –|– sau –|– или –|– veya –|– или –
Beitreten|Join|Intră|Влез|Katıl|Войти
An den neuen Nachtwächter|To the new night guard|Către noul paznic de noapte|До новия нощен пазач|Yeni gece bekçisine|Новому ночному сторожу
Willkommen. Ein paar Dinge, die dir keiner sagt:|Welcome. A few things nobody tells you:|Bun venit. Câteva lucruri pe care nu ți le spune nimeni:|Добре дошъл. Няколко неща, които никой не ти казва:|Hoş geldin. Kimsenin sana söylemediği birkaç şey:|Добро пожаловать. Пара вещей, о которых тебе никто не скажет:
Hier heißen alle Viktor. Alle vier. Frag nicht warum.|Everyone here is called Viktor. All four. Don't ask why.|Aici toți se numesc Viktor. Toți patru. Nu întreba de ce.|Тук всички се казват Виктор. И четиримата. Не питай защо.|Burada herkesin adı Viktor. Dördü de. Neden diye sorma.|Здесь всех зовут Виктор. Всех четверых. Не спрашивай почему.
Nachts laufen sie herum. Auf den Kameras siehst du, wo sie gerade stehen.|At night they walk around. On the cameras you can see where they are.|Noaptea umblă de colo-colo. Pe camere vezi unde sunt.|Нощем се разхождат. На камерите виждаш къде са.|Geceleri dolaşırlar. Kameralarda nerede olduklarını görürsün.|Ночью они бродят. На камерах видно, где они стоят.
Im Türrahmen siehst du sie nur mit Licht. Steht einer da: Tür zu, bis er weg ist.|In the doorway you only see them with light. If one is there: close the door until he's gone.|În ușă îi vezi doar cu lumină. Dacă e unul acolo: închide ușa până pleacă.|На вратата ги виждаш само със светлина. Ако някой стои там: затвори вратата, докато си тръгне.|Kapı aralığında onları sadece ışıkla görürsün. Biri oradaysa: gidene kadar kapıyı kapat.|В дверном проёме их видно только со светом. Если кто-то стоит: закрой дверь, пока не уйдёт.
Türen, Licht und Kameras ziehen Strom. Ist der Strom weg, bist du mit ihnen allein.|Doors, light and cameras use power. When the power is gone, you're alone with them.|Ușile, lumina și camerele consumă curent. Când curentul se duce, ești singur cu ei.|Вратите, светлината и камерите харчат ток. Свърши ли токът, оставаш сам с тях.|Kapılar, ışık ve kameralar elektrik harcar. Elektrik biterse onlarla yalnız kalırsın.|Двери, свет и камеры тратят электричество. Кончится свет – ты с ними один.
Der Viktor in der Abstellkammer (Kamera 3) wächst, wenn ihn keiner ansieht. Schau oft nach ihm. Wenn er rennt, dann zur linken Tür.|The Viktor in the storage room (camera 3) grows when nobody looks at him. Check on him often. When he runs, it's to the left door.|Viktorul din debara (camera 3) crește când nu se uită nimeni la el. Verifică-l des. Când fuge, fuge spre ușa din stânga.|Виктор в килера (камера 3) расте, когато никой не го гледа. Проверявай го често. Когато тича, тича към лявата врата.|Depodaki Viktor (kamera 3) kimse bakmazsa büyür. Ona sık bak. Koşarsa sol kapıya koşar.|Виктор в кладовке (камера 3) растёт, когда на него не смотрят. Проверяй его почаще. Если побежит – то к левой двери.
Und dann ist da noch Daniel. Er heißt nicht Viktor und er ist auch nicht dünn. Er wohnt in der Küche, wo die Kamera kaputt ist, aber du hörst ihn mit Töpfen werfen.|And then there's Daniel. He isn't called Viktor and he isn't thin. He lives in the kitchen where the camera is broken, but you can hear him throwing pots.|Și mai e Daniel. Nu se numește Viktor și nici nu e slab. Locuiește în bucătărie, unde camera e stricată, dar îl auzi aruncând cu oale.|И после е Даниел. Не се казва Виктор и не е слаб. Живее в кухнята, където камерата е счупена, но го чуваш как хвърля тенджери.|Bir de Daniel var. Adı Viktor değil, zayıf da değil. Kameranın bozuk olduğu mutfakta yaşar ama tencere fırlattığını duyarsın.|А ещё есть Даниэль. Его зовут не Виктор, и он не худой. Он живёт на кухне, где сломана камера, но слышно, как он бросает кастрюли.
Daniel ist schwer. Wenn er kommt, hörst du es. Lass die Tür zu, bis er aufgibt. Jeder Schlag gegen die Tür kostet Strom.|Daniel is heavy. When he comes, you'll hear it. Keep the door shut until he gives up. Every hit on the door costs power.|Daniel e greu. Când vine, îl auzi. Ține ușa închisă până renunță. Fiecare lovitură în ușă costă curent.|Даниел е тежък. Когато идва, ще го чуеш. Дръж вратата затворена, докато се откаже. Всеки удар по вратата струва ток.|Daniel ağırdır. Geldiğinde duyarsın. Vazgeçene kadar kapıyı kapalı tut. Kapıya her vuruş elektrik harcar.|Даниэль тяжёлый. Когда он идёт, это слышно. Держи дверь закрытой, пока он не сдастся. Каждый удар по двери стоит электричества.
Halt durch bis 6 Uhr. – V.|Hold out until 6 a.m. – V.|Rezistă până la ora 6. – V.|Издръж до 6 сутринта. – В.|Sabah 6'ya kadar dayan. – V.|Продержись до 6 утра. – В.
Q / E: Licht links / rechts · A / D: Tür links / rechts · Leertaste: Kamera|Q / E: light left / right · A / D: door left / right · Space: camera|Q / E: lumină stânga / dreapta · A / D: ușă stânga / dreapta · Spațiu: cameră|Q / E: светлина ляво / дясно · A / D: врата ляво / дясно · Интервал: камера|Q / E: ışık sol / sağ · A / D: kapı sol / sağ · Boşluk: kamera|Q / E: свет слева / справа · A / D: дверь слева / справа · Пробел: камера
Schicht beginnen|Start shift|Începe tura|Започни смяната|Vardiyaya başla|Начать смену
Nacht|Night|Noaptea|Нощ|Gece|Ночь
Strom|Power|Curent|Ток|Elektrik|Энергия
STROM|POWER|CURENT|ТОК|ELEKTRİK|ЭНЕРГИЯ
Tür links · A|Door left · A|Ușă stânga · A|Врата ляво · A|Sol kapı · A|Дверь слева · A
Licht links · Q|Light left · Q|Lumină stânga · Q|Светлина ляво · Q|Sol ışık · Q|Свет слева · Q
▲ Kamera|▲ Camera|▲ Cameră|▲ Камера|▲ Kamera|▲ Камера
Licht rechts · E|Light right · E|Lumină dreapta · E|Светлина дясно · E|Sağ ışık · E|Свет справа · E
Tür rechts · D|Door right · D|Ușă dreapta · D|Врата дясно · D|Sağ kapı · D|Дверь справа · D
TÜR|DOOR|UȘĂ|ВРАТА|KAPI|ДВЕРЬ
LICHT|LIGHT|LUMINĂ|СВЕТЛИНА|IŞIK|СВЕТ
KAMERA|CAMERA|CAMERĂ|КАМЕРА|KAMERA|КАМЕРА
LINKS · A|LEFT · A|STÂNGA · A|ЛЯВО · A|SOL · A|СЛЕВА · A
LINKS · Q|LEFT · Q|STÂNGA · Q|ЛЯВО · Q|SOL · Q|СЛЕВА · Q
RECHTS · E|RIGHT · E|DREAPTA · E|ДЯСНО · E|SAĞ · E|СПРАВА · E
RECHTS · D|RIGHT · D|DREAPTA · D|ДЯСНО · D|SAĞ · D|СПРАВА · D
DU|YOU|TU|ТИ|SEN|ТЫ
Abstellkammer|Storage room|Debara|Килер|Depo|Кладовка
Bühne|Stage|Scenă|Сцена|Sahne|Сцена
Küche|Kitchen|Bucătărie|Кухня|Mutfak|Кухня
Ostecke|East corner|Colțul de est|Източен ъгъл|Doğu köşesi|Восточный угол
Ostflur|East hall|Holul de est|Източен коридор|Doğu koridoru|Восточный коридор
Speisesaal|Dining hall|Sala de mese|Трапезария|Yemekhane|Столовая
Waschraum|Restroom|Toaletă|Тоалетна|Tuvalet|Туалет
Westecke|West corner|Colțul de vest|Западен ъгъл|Batı köşesi|Западный угол
Westflur|West hall|Holul de vest|Западен коридор|Batı koridoru|Западный коридор
ABSTELLKAMMER|STORAGE ROOM|DEBARA|КИЛЕР|DEPO|КЛАДОВКА
BÜHNE|STAGE|SCENĂ|СЦЕНА|SAHNE|СЦЕНА
KÜCHE|KITCHEN|BUCĂTĂRIE|КУХНЯ|MUTFAK|КУХНЯ
OSTECKE|EAST CORNER|COLȚUL DE EST|ИЗТОЧЕН ЪГЪЛ|DOĞU KÖŞESİ|ВОСТОЧНЫЙ УГОЛ
OSTFLUR|EAST HALL|HOLUL DE EST|ИЗТОЧЕН КОРИДОР|DOĞU KORİDORU|ВОСТОЧНЫЙ КОРИДОР
SPEISESAAL|DINING HALL|SALA DE MESE|ТРАПЕЗАРИЯ|YEMEKHANE|СТОЛОВАЯ
WASCHRAUM|RESTROOM|TOALETĂ|ТОАЛЕТНА|TUVALET|ТУАЛЕТ
WESTECKE|WEST CORNER|COLȚUL DE VEST|ЗАПАДЕН ЪГЪЛ|BATI KÖŞESİ|ЗАПАДНЫЙ УГОЛ
WESTFLUR|WEST HALL|HOLUL DE VEST|ЗАПАДЕН КОРИДОР|BATI KORİDORU|ЗАПАДНЫЙ КОРИДОР
SYS OK|SYS OK|SIST OK|СИСТ OK|SİS OK|СИСТ OK
KAMERA DEAKTIVIERT|CAMERA DISABLED|CAMERĂ DEZACTIVATĂ|КАМЕРАТА Е ИЗКЛЮЧЕНА|KAMERA DEVRE DIŞI|КАМЕРА ОТКЛЮЧЕНА
– NUR AUDIO –|– AUDIO ONLY –|– DOAR AUDIO –|– САМО ЗВУК –|– SADECE SES –|– ТОЛЬКО ЗВУК –
AUSGANG|EXIT|IEȘIRE|ИЗХОД|ÇIKIŞ|ВЫХОД
BITTE LÄCHELN|PLEASE SMILE|ZÂMBIȚI, VĂ ROG|МОЛЯ, УСМИХНИ СЕ|LÜTFEN GÜLÜMSE|ПОЖАЛУЙСТА, УЛЫБНИСЬ
GEBURTSTAG FEIERN|CELEBRATE YOUR BIRTHDAY|SĂRBĂTOREȘTE-ȚI ZIUA|ПРАЗНУВАЙ РОЖДЕН ДЕН|DOĞUM GÜNÜ KUTLA|ОТПРАЗДНУЙ ДЕНЬ РОЖДЕНИЯ
MIT VIKTOR|WITH VIKTOR|CU VIKTOR|С ВИКТОР|VIKTOR İLE|С ВИКТОРОМ
VIKTOR SIEHT DICH|VIKTOR SEES YOU|VIKTOR TE VEDE|ВИКТОР ТЕ ВИЖДА|VIKTOR SENİ GÖRÜYOR|ВИКТОР ВИДИТ ТЕБЯ
WILL SPIELEN|WANTS TO PLAY|VREA SĂ SE JOACE|ИСКА ДА ИГРАЕ|OYNAMAK İSTİYOR|ХОЧЕТ ИГРАТЬ
und Daniel|and Daniel|și Daniel|и Даниел|ve Daniel|и Даниэль
Menü|Menu|Meniu|Меню|Menü|Меню
Nacht 6 nochmal|Night 6 again|Noaptea 6 din nou|Нощ 6 отново|6. gece tekrar|Ночь 6 снова
Nacht 5 überstanden. Nacht 6 ist freigeschaltet. Die Viktors sind sehr stolz auf dich.|Night 5 survived. Night 6 is unlocked. The Viktors are very proud of you.|Ai supraviețuit nopții 5. Noaptea 6 e deblocată. Viktorii sunt foarte mândri de tine.|Оцеля нощ 5. Нощ 6 е отключена. Викторите са много горди с теб.|5. geceyi atlattın. 6. gece açıldı. Viktorlar seninle çok gurur duyuyor.|Ночь 5 пережита. Ночь 6 открыта. Викторы очень тобой гордятся.
Nacht 6 überstanden. Die Viktors applaudieren. Lange.|Night 6 survived. The Viktors applaud. For a long time.|Ai supraviețuit nopții 6. Viktorii aplaudă. Mult.|Оцеля нощ 6. Викторите ръкопляскат. Дълго.|6. geceyi atlattın. Viktorlar alkışlıyor. Uzun uzun.|Ночь 6 пережита. Викторы аплодируют. Долго.
Viktor mit dem Hut stand schon eine Weile rechts im Türrahmen.|Viktor with the hat had been standing in the right doorway for a while.|Viktor cu pălărie stătea de ceva vreme în ușa din dreapta.|Виктор с шапката стоеше от известно време в дясната врата.|Şapkalı Viktor bir süredir sağ kapıda duruyordu.|Виктор в шляпе уже давно стоял в правом дверном проёме.
Viktor kam durch die linke Tür. Du hast ihn nicht gehört.|Viktor came through the left door. You didn't hear him.|Viktor a intrat pe ușa din stânga. Nu l-ai auzit.|Виктор влезе през лявата врата. Не го чу.|Viktor sol kapıdan girdi. Onu duymadın.|Виктор вошёл через левую дверь. Ты его не услышал.
Viktor hat den Kopf schief gelegt und ist einfach reingekommen.|Viktor tilted his head and just walked in.|Viktor și-a înclinat capul și pur și simplu a intrat.|Виктор наклони глава и просто влезе.|Viktor başını yana eğdi ve öylece içeri girdi.|Виктор склонил голову набок и просто вошёл.
Der lange Viktor ist ausgewachsen und den Westflur heruntergerannt.|Tall Viktor finished growing and ran down the west hall.|Viktor cel lung a crescut de tot și a fugit pe holul de vest.|Дългият Виктор порасна докрай и се втурна по западния коридор.|Uzun Viktor büyümesini tamamladı ve batı koridorundan koştu.|Длинный Виктор дорос и побежал по западному коридору.
Daniel hat sich durch den Türrahmen gequetscht. Er ist nicht Viktor. Er ist schlimmer.|Daniel squeezed through the doorway. He is not Viktor. He is worse.|Daniel s-a strecurat prin ușă. Nu e Viktor. E mai rău.|Даниел се провря през вратата. Той не е Виктор. По-лош е.|Daniel kapıdan sıkışarak geçti. O Viktor değil. Daha kötü.|Даниэль протиснулся в дверь. Он не Виктор. Он хуже.
Der Strom war weg. Viktor nicht.|The power was gone. Viktor wasn't.|Curentul a dispărut. Viktor nu.|Токът изчезна. Виктор – не.|Elektrik gitti. Viktor gitmedi.|Свет пропал. Виктор – нет.
Viktor hat dich gefunden.|Viktor found you.|Viktor te-a găsit.|Виктор те намери.|Viktor seni buldu.|Виктор нашёл тебя.
❌ Verbindung zum Host verloren|❌ Lost connection to host|❌ Conexiunea cu gazda s-a pierdut|❌ Връзката с домакина е изгубена|❌ Sunucuyla bağlantı koptu|❌ Связь с хостом потеряна
❌ Der Raum ist voll (max. 4)|❌ The room is full (max. 4)|❌ Camera e plină (max. 4)|❌ Стаята е пълна (макс. 4)|❌ Oda dolu (en fazla 4)|❌ Комната полна (макс. 4)
❌ Der Host hat das Spiel verlassen|❌ The host left the game|❌ Gazda a părăsit jocul|❌ Домакинът напусна играта|❌ Sunucu oyundan çıktı|❌ Хост покинул игру
⏳ Nur der Host kann die Nacht starten|⏳ Only the host can start the night|⏳ Doar gazda poate porni noaptea|⏳ Само домакинът може да започне нощта|⏳ Geceyi sadece sunucu başlatabilir|⏳ Только хост может начать ночь`;
  const msgs = [
    [/^Nacht (\d) überstanden\. Die Viktors gehen zurück auf die Bühne\.$/, ['Night $1 survived. The Viktors go back on stage.', 'Ai supraviețuit nopții $1. Viktorii se întorc pe scenă.', 'Оцеля нощ $1. Викторите се връщат на сцената.', '$1. geceyi atlattın. Viktorlar sahneye dönüyor.', 'Ночь $1 пережита. Викторы возвращаются на сцену.']],
    [/^Nacht (\d) wiederholen$/, ['Repeat night $1', 'Repetă noaptea $1', 'Повтори нощ $1', '$1. geceyi tekrarla', 'Повторить ночь $1']],
    [/^CAM (\d+) · (.+)$/, ['CAM $1 · $2', 'CAM $1 · $2', 'КАМ $1 · $2', 'KAM $1 · $2', 'КАМ $1 · $2']],
    [/^STROM (\d+)%$/, ['POWER $1%', 'CURENT $1%', 'ТОК $1%', 'ELEKTRİK %$1', 'ЭНЕРГИЯ $1%']]
  ];
  const css = `.lk-root{background:#020402;font-family:VT323,monospace;color:#9fd4a6;flex-direction:column;padding:16px;transition:opacity .4s}
.lk-root.lk-out{opacity:0}
.lk-root::before{content:'';position:fixed;inset:0;pointer-events:none;background:repeating-linear-gradient(0deg,rgba(0,0,0,.45) 0 2px,transparent 2px 3px),radial-gradient(ellipse at center,transparent 55%,rgba(0,0,0,.85));z-index:1}
.lk-root .lk-box{position:relative;border:2px solid rgba(159,212,166,.5);padding:18px 22px;min-width:min(520px,94vw);box-shadow:0 0 40px rgba(80,200,120,.15) inset;text-shadow:0 0 6px rgba(120,255,150,.6)}
.lk-root .lk-top{display:flex;justify-content:space-between;font-size:18px;opacity:.8}
.lk-root .lk-rec{color:#ff4040;animation:lkRec 1s steps(2) infinite}@keyframes lkRec{50%{opacity:0}}
.lk-root .lk-q{font-size:clamp(24px,5vw,38px);margin:12px 0 14px}
.lk-root .lk-q b{display:inline-block;width:.55em;animation:lkRec 1s steps(2) infinite}
.lk-root button{display:block;width:100%;text-align:left;font-family:VT323,monospace;font-size:clamp(22px,4vw,30px);color:#9fd4a6;background:none;border:0;padding:4px 8px;cursor:pointer;letter-spacing:2px;text-shadow:inherit}
.lk-root button::before{content:'  ';white-space:pre}
.lk-root button:hover,.lk-root button:focus-visible,.lk-root button.lk-cur{background:#9fd4a6;color:#031006;outline:none;text-shadow:none}
.lk-root button.lk-cur::before{content:'► '}
@media (max-height:470px){.lk-root .lk-box{padding:8px 14px}.lk-root .lk-q{margin:4px 0 6px;font-size:22px}.lk-root button{font-size:19px;padding:1px 8px}.lk-root .lk-list{columns:2}}`;
  const HEAD = ['SPRACHE WÄHLEN', 'SELECT LANGUAGE', 'ALEGE LIMBA', 'ИЗБЕРИ ЕЗИК', 'DİL SEÇİN', 'ВЫБЕРИТЕ ЯЗЫК'];
  window.LANG = LangKit.create({
    key: 'nachtschicht', data, msgs, css,
    render(root, LANGS, cur, choose) {
      root.insertAdjacentHTML('beforeend', '<div class="lk-box"><div class="lk-top"><span>CAM 00 · BÜRO</span><span class="lk-rec">● REC</span></div><div class="lk-q">&gt; <span></span><b>_</b></div><div class="lk-list"></div></div>');
      const l = root.querySelector('.lk-list'), q = root.querySelector('.lk-q span');
      let k = 0; q.textContent = HEAD[0]; const iv = setInterval(() => { if (!root.isConnected) return clearInterval(iv); k = (k + 1) % HEAD.length; q.textContent = HEAD[k]; }, 1300);
      LANGS.forEach(([id, name], i) => { const b = document.createElement('button'); if (id === cur) b.className = 'lk-cur'; b.textContent = `[CH${i + 1}] ${name.toUpperCase()}`; b.onclick = () => choose(id); l.appendChild(b); });
    },
    button() { const a = document.querySelector('#menu .actions'); if (!a) return null; const b = document.createElement('button'); b.className = 'btn'; b.textContent = '🌍 Sprache'; a.appendChild(b); return b; }
  });
})();
