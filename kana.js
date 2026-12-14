/* 히라가나·가타카나 입문 코스 (일본어를 전혀 모르는 사람을 위한 시작 코스)
 * 화면 순서: 글자표(눌러서 소리 듣기) → 행별 레슨(あ행~ぱ행, 요음, 촉음·장음) → 전체 시험
 * - 진행 상황은 LS("jp-kana")에 프로필별로 저장합니다. 소리는 미리 만든 VOICEVOX 음성(audio/kana, tools/make-kana-audio.js)이고, 없으면 기기 내장 음성이에요.
 */
(function(){
const H=[["あ","a","아"],["い","i","이"],["う","u","우"],["え","e","에"],["お","o","오"],
["か","ka","카"],["き","ki","키"],["く","ku","쿠"],["け","ke","케"],["こ","ko","코"],
["さ","sa","사"],["し","shi","시"],["す","su","스"],["せ","se","세"],["そ","so","소"],
["た","ta","타"],["ち","chi","치"],["つ","tsu","츠"],["て","te","테"],["と","to","토"],
["な","na","나"],["に","ni","니"],["ぬ","nu","누"],["ね","ne","네"],["の","no","노"],
["は","ha","하"],["ひ","hi","히"],["ふ","fu","후"],["へ","he","헤"],["ほ","ho","호"],
["ま","ma","마"],["み","mi","미"],["む","mu","무"],["め","me","메"],["も","mo","모"],
["や","ya","야"],["ゆ","yu","유"],["よ","yo","요"],
["ら","ra","라"],["り","ri","리"],["る","ru","루"],["れ","re","레"],["ろ","ro","로"],
["わ","wa","와"],["を","wo","오"],["ん","n","응"]];
const D=[["が","ga","가"],["ぎ","gi","기"],["ぐ","gu","구"],["げ","ge","게"],["ご","go","고"],
["ざ","za","자"],["じ","ji","지"],["ず","zu","즈"],["ぜ","ze","제"],["ぞ","zo","조"],
["だ","da","다"],["ぢ","ji","지"],["づ","zu","즈"],["で","de","데"],["ど","do","도"],
["ば","ba","바"],["び","bi","비"],["ぶ","bu","부"],["べ","be","베"],["ぼ","bo","보"],
["ぱ","pa","파"],["ぴ","pi","피"],["ぷ","pu","푸"],["ぺ","pe","페"],["ぽ","po","포"]];
const Y=[["きゃ","kya","캬"],["きゅ","kyu","큐"],["きょ","kyo","쿄"],["しゃ","sha","샤"],["しゅ","shu","슈"],["しょ","sho","쇼"],
["ちゃ","cha","차"],["ちゅ","chu","추"],["ちょ","cho","초"],["にゃ","nya","냐"],["にゅ","nyu","뉴"],["にょ","nyo","뇨"],
["ひゃ","hya","햐"],["ひゅ","hyu","휴"],["ひょ","hyo","효"],["みゃ","mya","먀"],["みゅ","myu","뮤"],["みょ","myo","묘"],
["りゃ","rya","랴"],["りゅ","ryu","류"],["りょ","ryo","료"],
["ぎゃ","gya","갸"],["ぎゅ","gyu","규"],["ぎょ","gyo","교"],["じゃ","ja","자"],["じゅ","ju","주"],["じょ","jo","조"],
["びゃ","bya","뱌"],["びゅ","byu","뷰"],["びょ","byo","뵤"],["ぴゃ","pya","퍄"],["ぴゅ","pyu","퓨"],["ぴょ","pyo","표"]];
const toK=s=>s.replace(/[ぁ-ゖ]/g,c=>String.fromCharCode(c.charCodeAt(0)+0x60));
const toH=s=>s.replace(/[ァ-ヶ]/g,c=>String.fromCharCode(c.charCodeAt(0)-0x60));
/* 레슨 목록 — 한 줄(행)마다 레슨 하나 */
const LESSONS=[
 {g:"기본 글자(오십음도)",label:"あ행",chars:H.slice(0,5),tip:"모음 5개예요: あ(아) い(이) う(우) え(에) お(오). 우리말 '아 이 우 에 오'와 거의 같습니다. う는 입술을 둥글게 내밀지 않고 가볍게 발음해요. 모든 글자의 기본이 되는 소리입니다.",
  ktip:"ア イ ウ エ オ는 히라가나 あ い う え お와 소리가 같습니다. 가타카나는 직선 위주의 각진 글자예요. 길게 끄는 소리는 ー로 써요(예: ケーキ=케-키)."},
 {g:"기본 글자(오십음도)",label:"か행",chars:H.slice(5,10),tip:"か(카) き(키) く(쿠) け(케) こ(코). 단어 첫머리에서는 'ㅋ'에 가깝고, 단어 가운데서는 'ㄲ'처럼 가볍게 들립니다."},
 {g:"기본 글자(오십음도)",label:"さ행",chars:H.slice(10,15),tip:"さ(사) し(시) す(스) せ(세) そ(소). し는 '시', す는 입술을 펴고 '스'에 가깝게 발음해요."},
 {g:"기본 글자(오십음도)",label:"た행",chars:H.slice(15,20),tip:"た(타) ち(치) つ(츠) て(테) と(토). ち는 '치', つ는 혀끝을 윗니 뒤에 대고 '츠'라고 해 보세요."},
 {g:"기본 글자(오십음도)",label:"な행",chars:H.slice(20,25),tip:"な(나) に(니) ぬ(누) ね(네) の(노). 우리말 'ㄴ' 소리와 같아서 쉬워요. ぬ와 め, ね와 れ는 모양이 비슷하니 구분해 보세요."},
 {g:"기본 글자(오십음도)",label:"は행",chars:H.slice(25,30),tip:"は(하) ひ(히) ふ(후) へ(헤) ほ(호). ふ는 입술을 모아 '후'와 '푸' 사이로 가볍게 내요. 조사로 쓰는 は는 'wa(와)'로 읽어요(예: 私は → 와타시와), 조사 へ는 'e(에)'로 읽습니다.",
  ktip:"ハ(하) ヒ(히) フ(후) ヘ(헤) ホ(호). ヘ는 히라가나 へ와 거의 같은 모양이에요. 가타카나는 외래어에 많이 써요(예: ホテル 호텔)."},
 {g:"기본 글자(오십음도)",label:"ま행",chars:H.slice(30,35),tip:"ま(마) み(미) む(무) め(메) も(모). 우리말 'ㅁ' 소리와 같아요."},
 {g:"기본 글자(오십음도)",label:"や행",chars:H.slice(35,38),tip:"や(야) ゆ(유) よ(요), 세 글자뿐이에요. や행에는 い·え 소리가 없습니다. 이 글자들은 작게 써서 다른 글자 뒤에 붙이기도 해요(요음, 뒤에서 배워요).",
  ktip:"ヤ(야) ユ(유) ヨ(요). 세 글자뿐이에요. 작게 써서 다른 글자 뒤에 붙이기도 해요(요음)."},
 {g:"기본 글자(오십음도)",label:"ら행",chars:H.slice(38,43),tip:"ら(라) り(리) る(루) れ(레) ろ(로). 우리말 'ㄹ'과 'ㄷ' 사이의 가벼운 소리예요. 혀끝으로 윗잇몸을 톡 치듯이 발음합니다."},
 {g:"기본 글자(오십음도)",label:"わ행 · ん",chars:H.slice(43,46),tip:"わ(와) を(오) ん(응). を는 'wo'라고 쓰지만 소리는 'o(오)'이고, 조사(〜을/를)로만 씁니다. ん은 받침 소리라 뒤에 오는 글자에 따라 'ㄴ·ㅇ·ㅁ'처럼 들려요(ほん=홍, さんぽ=삼포).",
  ktip:"ワ(와) ヲ(오) ン(응). ヲ는 일상에서 거의 쓰지 않아요. ン은 받침 소리예요(パン=팡, ペン=펜). シ·ソ와 ツ·ン이 헷갈리기 쉬워서 '헷갈리는 글자'에서 구분해 보세요."},
 {g:"탁음 · 반탁음 (점이 붙은 글자)",label:"が행",chars:D.slice(0,5),tip:"か행 글자에 점 두 개(゛)가 붙으면 'ㄱ' 소리가 돼요: が(가) ぎ(기) ぐ(구) げ(게) ご(고). 단어 가운데에서는 코를 살짝 울리는 'ㅇ' 소리로 들릴 때도 있습니다."},
 {g:"탁음 · 반탁음 (점이 붙은 글자)",label:"ざ행",chars:D.slice(5,10),tip:"さ행에 점(゛)이 붙으면 'ㅈ' 소리가 됩니다: ざ(자) じ(지) ず(즈) ぜ(제) ぞ(조)."},
 {g:"탁음 · 반탁음 (점이 붙은 글자)",label:"だ행",chars:D.slice(10,15),tip:"た행에 점(゛)이 붙으면 'ㄷ' 소리: だ(다) ぢ(지) づ(즈) で(데) ど(도). ぢ와 づ는 じ·ず와 소리가 같고 거의 쓰지 않습니다."},
 {g:"탁음 · 반탁음 (점이 붙은 글자)",label:"ば행",chars:D.slice(15,20),tip:"は행에 점(゛)이 붙으면 'ㅂ' 소리: ば(바) び(비) ぶ(부) べ(베) ぼ(보)."},
 {g:"탁음 · 반탁음 (점이 붙은 글자)",label:"ぱ행",chars:D.slice(20,25),tip:"は행에 동그라미(゜)가 붙으면 'ㅍ' 소리(반탁음): ぱ(파) ぴ(피) ぷ(푸) ぺ(페) ぽ(포)."},
 {g:"요음 (작은 ゃ ゅ ょ)",label:"きゃ·しゃ·ちゃ·にゃ",chars:Y.slice(0,12),tip:"い단 글자(き し ち に) 뒤에 작은 や·ゆ·よ를 붙이면 한 글자처럼 합쳐 읽어요: きゃ(캬) きゅ(큐) きょ(쿄). 작게 쓰는 것이 포인트예요(きや와 きゃ는 다릅니다).",
  ktip:"キ シ チ ニ 뒤에 작은 ャ ュ ョ를 붙이면 한 글자처럼 합쳐 읽어요: キャ(캬) キュ(큐) キョ(쿄)."},
 {g:"요음 (작은 ゃ ゅ ょ)",label:"ひゃ·みゃ·りゃ",chars:Y.slice(12,21),tip:"ひ み り에도 같은 방식으로 붙어요: ひゃ(햐) みゃ(먀) りゃ(랴)."},
 {g:"요음 (작은 ゃ ゅ ょ)",label:"ぎゃ·じゃ·びゃ·ぴゃ",chars:Y.slice(21,33),tip:"점이 있는 글자에도 붙습니다: ぎゃ(갸) じゃ(자) びゃ(뱌) ぴゃ(퍄). じゃ·じゅ·じょ는 '자·주·조'로 읽어요."},
 {g:"특수 표기",label:"작은 っ · 장음",chars:[],special:true,tip:"작은 っ(ッ)는 뒤 소리를 짧게 막는 받침입니다: がっこう(각꼬-), きって(킫테). 소리를 길게 끄는 장음은 히라가나는 모음을 하나 더 써요(おかあさん, おおきい, ありがとう). 가타카나는 ー로 써요(コーヒー=코-히-).",
  ktip:"작은 ッ는 뒤 소리를 짧게 막는 받침이에요: サッカー(삭카-), ネット(넷토). 장음은 ー로 씁니다: コーヒー(코-히-), ケーキ(케-키)."}
];
LESSONS.forEach((L,i)=>L.i=i);
const CORE=15;   /* 기본 글자(10)+탁음·반탁음(5)까지가 필수 코스. 요음·작은 っ·장음은 선택(더 배우기)입니다 */
/* 단어(표기, 뜻). 어느 레슨에서 읽을 수 있는지는 글자로 자동 계산해요 */
const WH=[["あい","사랑"],["いえ","집"],["うえ","위"],["あお","파랑"],["あう","만나다"],["いい","좋다"],["おおい","많다"],
["かお","얼굴"],["いけ","연못"],["くち","입"],["こえ","목소리"],["あき","가을"],["えき","역"],["かく","쓰다"],["きく","듣다"],["かい","조개"],["ここ","여기"],["あかい","빨갛다"],["いか","오징어"],
["さけ","술"],["すし","초밥"],["せかい","세계"],["しお","소금"],["あさ","아침"],["いし","돌"],["おかし","과자"],["すいか","수박"],["さかな","생선"],["かさ","우산"],["あおい","파랗다"],
["たこ","문어"],["つき","달"],["てがみ","편지"],["とけい","시계"],["あした","내일"],["たかい","높다·비싸다"],["ちかく","근처"],["いくつ","몇 개"],["あつい","덥다"],["こたえ","대답"],["うた","노래"],
["なつ","여름"],["にく","고기"],["ぬの","천"],["ねこ","고양이"],["のり","김"],["いぬ","개"],["さくら","벚꽃"],["なに","무엇"],["おなか","배(몸)"],["にし","서쪽"],["ねる","자다"],["こねこ","새끼 고양이"],
["はな","꽃"],["ひと","사람"],["ふね","배(선박)"],["へや","방"],["ほし","별"],["はは","엄마"],["ひかり","빛"],["はる","봄"],["ふく","옷"],["ひこうき","비행기"],
["まど","창문"],["みみ","귀"],["むし","벌레"],["もも","복숭아"],["まめ","콩"],["うみ","바다"],["あめ","비"],["みせ","가게"],["こめ","쌀"],["かめ","거북이"],
["やま","산"],["ゆき","눈(雪)"],["よる","밤"],["やすみ","휴일"],["ゆめ","꿈"],["やさい","채소"],["よむ","읽다"],["やすい","싸다"],
["くるま","자동차"],["れきし","역사"],["ろく","6"],["くり","밤(栗)"],["らいねん","내년"],["りす","다람쥐"],["さる","원숭이"],
["わたし","나"],["ほん","책"],["みかん","귤"],["かわ","강"],["わに","악어"],["せんせい","선생님"],["れんしゅう","연습"],["ほんだな","책장"],
["かぎ","열쇠"],["ぎんこう","은행"],["ごはん","밥"],["かがみ","거울"],["えがお","웃는 얼굴"],["かぜ","바람"],["ぞう","코끼리"],["ざる","소쿠리"],["ひざ","무릎"],
["だいがく","대학"],["からだ","몸"],["でんわ","전화"],["ともだち","친구"],["だれ","누구"],["かばん","가방"],["ばら","장미"],["ぶどう","포도"],["へび","뱀"],["ぱん","빵"],["えんぴつ","연필"],["さんぽ","산책"],
["しゃしん","사진"],["おちゃ","차(茶)"],["しゅくだい","숙제"],["ひゃく","100"],["りょこう","여행"],["びょういん","병원"],["じゃがいも","감자"],["ぎゅうにゅう","우유"],["きゃく","손님"],["ちょうちょう","나비"],
["がっこう","학교"],["ざっし","잡지"],["きって","우표"],["にっき","일기"],["せっけん","비누"],["おおきい","크다"],["ありがとう","고맙습니다"],["おとうさん","아버지"],["ゆうびん","우편"]];
const WK=[["ココア","코코아"],["キウイ","키위"],["ケーキ","케이크"],["コアラ","코알라"],
["スイカ","수박"],["ソース","소스"],["スカイ","하늘(sky)"],["キス","키스"],["アイス","아이스크림"],["ケース","케이스"],["スーツ","정장"],["シーソー","시소"],
["テスト","시험"],["タクシー","택시"],["チーズ","치즈"],["スタート","출발"],["タイ","태국"],["ツアー","투어"],["セーター","스웨터"],
["ナイフ","나이프"],["ノート","공책"],["ネクタイ","넥타이"],["ナース","간호사"],["ニース","니스(도시)"],
["ヒーター","히터"],["ハート","하트"],["ハーフ","절반"],["ホース","호스"],["ヘア","머리카락"],["ハイスクール","고등학교"],
["マスク","마스크"],["メモ","메모"],["マイク","마이크"],["モーター","모터"],["ミキサー","믹서"],["メニュー","메뉴"],
["タイヤ","타이어"],["ヨーヨー","요요"],["ユーモア","유머"],["ヤード","야드"],
["ライス","밥(rice)"],["リスト","목록"],["ルール","규칙"],["レモン","레몬"],["ラーメン","라멘"],["ロケット","로켓"],["カメラ","카메라"],["ミルク","우유"],["ホテル","호텔"],
["ワイン","와인"],["パン","빵"],["ペン","펜"],["メロン","멜론"],["ランチ","점심"],["ペンギン","펭귄"],["レストラン","레스토랑"],
["ゲーム","게임"],["ガス","가스"],["ガム","껌"],["ギター","기타"],["ゴール","골"],["ゼロ","제로"],["ズボン","바지"],["ダンス","댄스"],["ドア","문"],["ドラマ","드라마"],["デザート","디저트"],
["バス","버스"],["ビール","맥주"],["ボール","공"],["ピアノ","피아노"],["ポスト","우체통"],["プール","수영장"],["ピザ","피자"],["ベッド","침대"],
["シャツ","셔츠"],["ジュース","주스"],["チョコレート","초콜릿"],["ジャム","잼"],["キャンプ","캠프"],["シャワー","샤워"],["ニュース","뉴스"],["シャンプー","샴푸"],["ジャズ","재즈"],["チャンス","기회"],
["サッカー","축구"],["ネット","인터넷"],["コーヒー","커피"],["ホットケーキ","핫케이크"],["チケット","티켓"],["ラッキー","행운"],["バッグ","가방"]];
const charLesson={}; LESSONS.forEach(L=>L.chars.forEach(c=>{ charLesson[c[0]]=L.i; }));
const SPECIAL=LESSONS.findIndex(L=>L.special);
function reqOf(word){ const w=toH(word); let req=-1;
  for(let n=0;n<w.length;n++){ const c=w[n]; let r;
    if(c==="ー") r=0; else if(c==="っ") r=SPECIAL;
    else if("ゃゅょ".includes(c)){ r=charLesson[w[n-1]+c]; }
    else r=charLesson[c];
    if(r===undefined) return 99; req=Math.max(req,r); }
  return req; }
const pool=k=>(k?WK:WH).map(([w,m])=>({w,m,req:reqOf(w)})).filter(x=>x.req<99);
function lessonWords(L,k){ const P=pool(k); let nw=P.filter(x=>x.req===L.i); if(nw.length<4){ const cs=new Set(L.chars.map(c=>toH(c[0]))); const rev=P.filter(x=>x.req<L.i&&[...toH(x.w)].some(ch=>cs.has(ch))); nw=nw.concat(shuffle(rev).slice(0,4-nw.length)); } return nw.slice(0,8); }
const lessonChars=(L,k)=>k?L.chars.map(([c,r,ko])=>[toK(c),r,ko]):L.chars;
const lessonLabel=(L,k)=>k?toK(L.label):L.label;
const key=(L,k)=>(k?"k":"h")+L.i;
const done=()=>LS.get("jp-kana",{done:{}});
const save=d=>LS.set("jp-kana",d);
const canVoice=()=>Object.keys(window.KANA_AUDIO||{}).length>0 || "speechSynthesis" in window && speechSynthesis.getVoices().some(v=>/^ja/i.test(v.lang));
/* 미리 만든 자연스러운 음성(audio/kana, 청해와 같은 VOICEVOX 목소리)이 있으면 그걸 틀고, 없으면 기기 음성으로 읽습니다 */
const kanaKey=(t,pre)=>{ let h=5381,g=7; const s=(pre||"kana4|")+t; for(let i=0;i<s.length;i++){ h=((h*33)^s.charCodeAt(i))>>>0; g=(g*131+s.charCodeAt(i))>>>0; } return h.toString(36)+g.toString(36); };
let kAud=null;
const say=(t,r)=>{ try{
  const A=window.KANA_AUDIO||{}; let k=kanaKey(toH(t));
  /* 가타카나는 가타카나 글자 그대로 만든 전용 음성(kana5)이 있으면 그걸 써요. 외래어 억양이 더 자연스럽습니다 */
  if(/[ァ-ヶー]/.test(t)){ const kk=kanaKey(t,"kana5|"); if(A[kk]) k=kk; }
  if(A[k]){ try{ speechSynthesis.cancel(); }catch(e){} if(kAud){ try{ kAud.pause(); }catch(e){} } kAud=new Audio("audio/kana/"+k+".m4a"); kAud.play().catch(()=>speakJa(t,r||.8)); return; }
  speakJa(t,r||.8); }catch(e){} };
const inq=on=>{ document.body.classList.toggle("inq",!!on); document.body.classList.remove("kcardmode"); };   /* 다른 글자 화면으로 가면 카드 전체 화면 모드도 풀립니다 */
const root=()=>$("quizView");
const ST=document.createElement("style");
ST.textContent=`.kana{max-width:640px;margin:0 auto}.kana h2{margin:4px 0 2px;font-size:24px}.kana h3{margin:22px 0 8px;font-size:17px}
.kana .sub{margin:2px 0 10px;line-height:1.55}
.kseg{display:grid;grid-template-columns:1fr 1fr;gap:6px;background:var(--chip);border-radius:14px;padding:4px;margin:12px 0}
.kseg button{border:0;background:transparent;border-radius:11px;padding:12px 6px;font:inherit;font-size:16px;font-weight:700;color:var(--sub);cursor:pointer;line-height:1.3}
.kseg button small{display:block;font-weight:500;font-size:12px}
.kseg button.on{background:var(--card);color:var(--accent);box-shadow:0 1px 4px rgba(0,0,0,.12)}
.kguide{display:flex;gap:8px;margin:6px 0 4px;font-size:13px;color:var(--sub)}.kguide span{flex:1;background:var(--chip);border-radius:10px;padding:8px 6px;text-align:center;line-height:1.35}.kguide b{display:block;color:var(--text);font-size:14px}
.kchart{display:grid;grid-template-columns:46px repeat(5,minmax(0,1fr));gap:5px;margin:8px 0}
.kchart .rl{display:flex;align-items:center;justify-content:center;font-size:12px;font-weight:700;color:var(--accent);background:var(--accent-soft);border-radius:8px}
.kchart .hd{font-size:11px;color:var(--sub);text-align:center}
.kgrid{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:6px;margin:10px 0}
.kc{background:var(--card);border:1px solid var(--line);border-radius:12px;padding:8px 0 6px;text-align:center;cursor:pointer;font:inherit;color:var(--text);min-height:62px}
.kc b{display:block;font-size:26px;line-height:1.2}.kc small{display:block;font-size:11px;color:var(--sub)}.kc.empty{visibility:hidden;border:0}
.kc:active{background:var(--accent-soft)}
.kc small.bs{font-size:11px;color:var(--accent);font-weight:700}
.kdet{border:1px solid var(--line);border-radius:14px;background:var(--card);margin:10px 0;padding:0 12px}.kdet summary{padding:12px 2px;font-weight:700;cursor:pointer}
.kcta{display:flex;align-items:center;gap:12px;width:100%;text-align:left;background:var(--accent);color:#fff;border:0;border-radius:18px;padding:14px 16px;margin:14px 0 4px;font:inherit;cursor:pointer}
.kcta .kg{font-size:34px;line-height:1}.kcta b{display:block;font-size:17px}.kcta small{opacity:.85}
.kgh{margin:20px 0 6px;font-size:13px;font-weight:700;color:var(--sub);display:flex;justify-content:space-between}
.klesson{display:flex;align-items:center;gap:12px;width:100%;text-align:left;background:var(--card);border:1.5px solid var(--line);border-radius:16px;padding:11px 14px;margin:7px 0;font:inherit;color:var(--text);cursor:pointer}
.klesson .kn{width:32px;height:32px;border-radius:50%;background:var(--accent-soft);color:var(--accent);display:flex;align-items:center;justify-content:center;font-weight:700;flex:none;font-size:14px}
.klesson.ok .kn{background:var(--accent);color:#fff}.klesson .kt{flex:1;min-width:0}.klesson b{display:block;font-size:16px}.klesson small{color:var(--sub);font-size:12px}
.klesson .kp{font-size:20px;letter-spacing:.06em;white-space:nowrap;color:var(--text);opacity:.75}
.ktip{background:var(--accent-soft);border-radius:12px;padding:12px 14px;margin:10px 0;font-size:14px;line-height:1.65}
.kbig{font-size:84px;text-align:center;margin:10px 0;line-height:1.2}.kword{font-size:44px;text-align:center;margin:10px 0}
.ksim{display:flex;flex-wrap:wrap;gap:6px;margin-bottom:6px}.ksim .kc{width:72px}
.kbtns{display:grid;gap:8px;margin-top:16px}

.kwtop{display:flex;align-items:center;justify-content:space-between;margin:6px 0}.kwtop .cnt{font-size:14px;color:var(--sub);font-weight:700}
.kwhead{text-align:center;margin:6px 0 10px}.kwhead b{font-size:30px}.kwhead small{display:block;color:var(--sub);font-size:14px;margin-top:2px}
.kwbox{position:relative;margin:8px auto;border:2px solid var(--line);border-radius:16px;background:var(--card);overflow:hidden;touch-action:none;user-select:none;-webkit-user-select:none}
.kwbox svg,.kwbox canvas{position:absolute;inset:0;width:100%;height:100%}
.kwbox canvas{touch-action:none;cursor:crosshair}
.kwgrid line{stroke:var(--line);stroke-width:.6;stroke-dasharray:3 3}
.kwg path{fill:none;stroke:var(--line);stroke-width:6;stroke-linecap:round;stroke-linejoin:round;opacity:.9}
.kwa path{fill:none;stroke:var(--accent);stroke-width:5;stroke-linecap:round;stroke-linejoin:round;stroke-dasharray:1;stroke-dashoffset:1;opacity:0}
.kwn text{font-size:8px;font-weight:700;fill:var(--accent);text-anchor:middle;dominant-baseline:central}.kwn circle{fill:var(--card);stroke:var(--accent);stroke-width:.8}
.kwbar{display:grid;grid-template-columns:repeat(4,1fr);gap:6px;margin:10px 0}
.kwbar button{border:1.5px solid var(--line);background:var(--card);color:var(--text);border-radius:12px;padding:10px 2px;font:inherit;font-size:13px;font-weight:700;cursor:pointer;line-height:1.3}
.kwbar button.on{background:var(--accent-soft);border-color:var(--accent);color:var(--accent)}
.kwnav{display:grid;grid-template-columns:1fr 1fr;gap:8px}
.kchead{display:flex;align-items:center;justify-content:space-between;gap:8px;margin:0 0 4px}
.kstars{display:flex;gap:2px;font-size:22px;line-height:1}.kstars i{font-style:normal;color:var(--line)}.kstars i.on{color:#ffb800;text-shadow:0 1px 0 rgba(180,110,0,.35)}
.kbird{display:flex;align-items:center;gap:8px;margin:2px 0 6px}.kbird img{width:54px;height:auto;flex:none}
.kbub{position:relative;background:var(--card);border:1.5px solid var(--line);border-radius:18px;padding:9px 14px;font-weight:700;font-size:15px;line-height:1.35}
.kbub:before{content:"";position:absolute;left:-7px;top:50%;margin-top:-6px;width:12px;height:12px;background:var(--card);border-left:1.5px solid var(--line);border-bottom:1.5px solid var(--line);transform:rotate(45deg)}
.kcard{text-align:center;background:linear-gradient(160deg,color-mix(in srgb,var(--k1) 16%,#fff),color-mix(in srgb,var(--k2) 22%,#fff));border:1.5px solid color-mix(in srgb,var(--k2) 22%,#fff);border-radius:30px;padding:14px 16px 14px;margin:4px 0 12px;box-shadow:0 6px 18px color-mix(in srgb,var(--k2) 14%,transparent);color:#2b2f55}
.kcard .kch{display:block;margin:0 auto;border:0;background:#fff;color:var(--k2);font:inherit;font-size:92px;line-height:1.15;font-weight:700;width:170px;border-radius:44px;padding:4px 0 6px;box-shadow:0 3px 10px color-mix(in srgb,var(--k2) 16%,transparent);cursor:pointer;animation:kpop .5s ease both}
.kcard .kch:active{transform:scale(.92)}
@keyframes kpop{0%{transform:scale(.6) rotate(-8deg);opacity:0}70%{transform:scale(1.08) rotate(2deg)}100%{transform:none;opacity:1}}
.kcard .kro{font-size:34px;font-weight:800;margin-top:6px;}.kcard .kro small{font-size:17px;font-weight:700;opacity:.7;margin-left:4px}
.kcard .kexl{margin-top:10px;font-size:12px;font-weight:800;opacity:.82;letter-spacing:.02em}
.kcard .kex{display:inline-flex;align-items:center;gap:10px;margin-top:4px;background:#fff;color:#2b2f55;border:1.5px solid color-mix(in srgb,var(--k2) 18%,#fff);font:inherit;border-radius:18px;padding:6px 18px 6px 10px;cursor:pointer;text-align:left}
.kcard .kex img{display:block;flex:none}.kcard .kexw b{font-size:22px;margin-right:8px}.kcard .kexw span{font-size:15px;color:#555a82;font-weight:700}
.kcard .kexp{font-style:normal;display:block;font-size:13px;font-weight:700;color:#4b5075;margin:1px 0 1px}
.kcard .kex:active{transform:scale(.97)}
.kcard .khint{margin-top:8px;font-size:13px;font-weight:700;opacity:.78}
/* 글자 카드: 화면을 가득 채워요 (화면 높이에 맞춰 글자·그림 크기가 자동으로 조절되고, 버튼은 맨 아래) */
.kfull{display:flex;flex-direction:column;min-height:calc(100dvh - 56px - env(safe-area-inset-bottom,0px))}
.kfull .kcard{flex:1;display:flex;flex-direction:column;justify-content:center;align-items:center;margin:4px 0 10px;padding:12px 16px 14px}
.kfull .kcard .kch{font-size:clamp(84px,12.5dvh,150px);width:clamp(150px,20dvh,236px);border-radius:clamp(36px,6dvh,52px);padding:4px 0 8px}
.kfull .kcard .kro{font-size:clamp(26px,4.4dvh,40px);margin-top:6px}
.kfull .kcard .kexl{margin-top:clamp(8px,2dvh,18px)}
.kfull .kcard .kex{margin-top:6px;padding:7px 18px 7px 10px;border-radius:20px}.kfull .kcard .kex img{width:clamp(44px,7dvh,64px);height:clamp(44px,7dvh,64px)}.kfull .kcard .kexw b{font-size:clamp(20px,3.3dvh,26px)}.kfull .kcard .kexw span{font-size:15px}
.kfull .kcard .khint{margin-top:clamp(6px,1.6dvh,14px)}
.kfull .kcb{margin-top:auto}
.ktrace{display:block!important}.ktrace .kwbox{max-width:min(300px,78vw)!important;margin:6px auto}.ktrace .ktbar{grid-template-columns:repeat(4,1fr);margin:8px 0 0}
.kmn{margin-top:8px;max-width:100%;font-size:13px;line-height:1.5;font-weight:700;color:#2b2f55;background:rgba(255,255,255,.78);border-radius:14px;padding:7px 12px;text-align:left}
.kints{display:flex;flex-direction:column;gap:10px;margin-top:14px}.kint{display:flex;gap:12px;align-items:flex-start;border:1px solid var(--line);border-radius:14px;padding:12px 14px;background:var(--card)}.kint i{flex:none;font-style:normal;width:26px;height:26px;border-radius:50%;background:var(--accent-soft);color:var(--accent-text);display:grid;place-items:center;font-size:13px;font-weight:800}.kint b{display:block;font-size:15px}.kint span{display:block;font-size:13.5px;color:var(--sub);margin-top:2px;line-height:1.5}
.ktlinks{display:flex;justify-content:center;gap:18px;margin:10px 0 4px}.ktlinks button,.ktoff{border:0;background:none;color:var(--sub);font:inherit;font-size:13px;font-weight:700;text-decoration:underline;cursor:pointer;padding:6px}.ktoff{display:block;margin:4px auto 0}
.krest{flex:1;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;gap:6px;padding:10px 4px}.krbig{font-size:56px;line-height:1}
.krchars{display:flex;gap:8px;flex-wrap:wrap;justify-content:center;margin:8px 0}.krchars button{border:0;background:#fff;color:var(--k2);font:inherit;font-size:34px;font-weight:700;width:56px;height:62px;border-radius:16px;box-shadow:0 2px 8px rgba(0,0,0,.12);cursor:pointer}
@media(max-height:660px){.kfull .kcard{padding-top:8px;padding-bottom:8px}.kfull .kcard .kch,.kfull.kfirst .kcard .kch{font-size:54px;width:96px;border-radius:28px;padding:2px 0 4px}.kfull .kcard .kro{font-size:24px;margin-top:2px}.kfull .kcard .kexl,.kfull .kcard .khint{display:none}.kfull .kcard .kex{margin-top:4px;padding:4px 14px 4px 8px}.kfull .kcard .kex img{width:36px;height:36px}.kfull .kcard .kexw b{font-size:18px}.kfull .ktipin{font-size:12px;line-height:1.4;padding:6px 10px;margin-top:6px}.kbird img{width:40px}.kbub{padding:5px 12px;font-size:13px}}
.kfull .ktipin{margin-top:10px;font-size:13px;line-height:1.5;font-weight:600;color:#2b2f55;text-align:left;background:rgba(255,255,255,.7);border-radius:14px;padding:9px 12px;max-width:100%}
.kfull.kfirst .kcard .kch{font-size:clamp(70px,calc((100dvh - 640px)/1.15),230px);width:clamp(130px,min(calc((100dvh - 640px)*1.5),70vw),320px);border-radius:clamp(32px,calc((100dvh - 640px)*.42),72px)}
/* 키 큰 폰에서는 카드 안의 글자·그림도 더 커져서 빈 곳 없이 꽉 차요 (화면 높이 780 부근에서는 기존 크기) */
.kfull .kcard .kch{font-size:clamp(84px,calc((100dvh - 520px)/1.15),250px);width:clamp(150px,min(calc((100dvh - 520px)*1.5),76vw),340px);border-radius:clamp(36px,calc((100dvh - 520px)*.42),76px)}
.kfull .kcard .kro{font-size:clamp(26px,calc(100dvh*.05),46px)}
.kfull .kcard .kexl{margin-top:clamp(8px,calc(100dvh*.025),30px)}
.kfull .kcard .kex img{width:clamp(44px,calc(100dvh*.075),84px);height:clamp(44px,calc(100dvh*.075),84px)}
.kfull .kcard .kexw b{font-size:clamp(20px,calc(100dvh*.036),32px)}
}
html body .kana .kcb .kgo{background:linear-gradient(150deg,var(--k1),var(--k2))!important;color:#fff!important;box-shadow:none!important;border-bottom-color:color-mix(in srgb,var(--k2) 60%,#000)!important}
@media(max-width:380px){.klesson .kp{font-size:16px}.kc b{font-size:23px}}`;
document.head.appendChild(ST);
let K={tab:"h"};
const cellBtn=c=>c?`<button class="kc" data-kana="say" data-t="${c[0]}"><b>${c[0]}</b><small>${c[2]} · ${c[1]}</small></button>`:`<span class="kc empty"></span>`;
function chartHTML(k){
  const map=a=>a.map(([c,r,ko])=>[k?toK(c):c,r,ko]);
  const base=map(H), rows=[["あ행",base.slice(0,5)],["か행",base.slice(5,10)],["さ행",base.slice(10,15)],["た행",base.slice(15,20)],["な행",base.slice(20,25)],["は행",base.slice(25,30)],["ま행",base.slice(30,35)],["や행",[base[35],null,base[36],null,base[37]]],["ら행",base.slice(38,43)],["わ행",[base[43],null,base[44],null,base[45]]]];
  const th=["あ단","い단","う단","え단","お단"].map(x=>`<span class="hd">${k?toK(x):x}</span>`).join("");
  return `<div class="kchart"><span></span>${th}${rows.map(([l,a])=>`<span class="rl">${k?toK(l):l}</span>${a.map(cellBtn).join("")}`).join("")}</div>`;
}
const curOf=(d,k)=>{ const c=d.cur; return c&&typeof c.k!=="number"?c[k?"k":"h"]:null; };
/* 탁음·반탁음은 규칙만 간단히 알려 주니, 기본 10행을 마치면 자동으로 완료로 칩니다 */
function autoDk(k){ const d=done(); if(d.done[key(LESSONS[9],k)]&&!LESSONS.slice(10,15).every(L=>d.done[key(L,k)])){ LESSONS.slice(10,15).forEach(L=>{ d.done[key(L,k)]=true; }); save(d); } }
function nextLesson(k){ autoDk(k);  const d=done().done; return LESSONS.slice(0,CORE).find(L=>!d[key(L,k)]); }
function renderHome(){
  inq(false); const k=K.tab==="k", T0=s=>k?toK(s):s, d=done().done, doneN=LESSONS.slice(0,10).filter(L=>d[key(L,k)]).length, nx=nextLesson(k);
  const cu=curOf(done(),k), cuL=cu&&LESSONS[cu.i]&&!d[key(LESSONS[cu.i],k)]?LESSONS[cu.i]:null, tgt=cuL||nx;
  root().innerHTML=`<div class="kana"><div class="kchead"><button class="back" data-kana="gohome">${ic("back")}홈으로</button></div><h2 style="margin-bottom:8px">일본어 글자</h2>
  <button class="pill sm" data-kana="intro" style="margin:0 0 10px">히라가나·가타카나가 무엇입니까?</button><div class="kseg"><button class="${k?"":"on"}" data-kana="tab" data-t="h">히라가나<small>ひらがな</small></button><button class="${k?"on":""}" data-kana="tab" data-t="k">가타카나<small>カタカナ</small></button></div>
  ${k&&LESSONS.slice(0,10).filter(L=>d["h"+L.i]).length<5?`<div class="ktip">가타카나는 히라가나를 어느 정도 익힌 뒤에 하면 훨씬 쉬워요. 히라가나부터 하셔도 괜찮습니다.</div>`:""}
  ${tgt?`<button class="kcta" data-kana="learn" data-k="${k?"k":"h"}"><span class="kg">${(lessonChars(tgt,k)[0]||[k?"ッ":"っ"])[0]}</span><span><b>${(doneN||cuL?"이어서 배우기":"카드로 배우기 시작")+": "+lessonLabel(tgt,k)}</b><small>${cuL&&cu.c>0?(cu.c+1)+"번째 글자부터":"한 글자씩 소리와 그림으로"}</small></span></button>`:`<div class="ktip">레슨을 모두 마쳤어요! 아래에서 전체 시험에 도전해 보세요.</div>`}
  ${doneN<2?`<details class="kdet"><summary>글자표 전체 보기 <small style="font-weight:400;color:var(--sub)">· 눌러서 소리 듣기</small></summary>${chartHTML(k)}</details>`:`<h3>글자표 <small style="font-weight:400;color:var(--sub)">· 눌러서 소리 듣기</small></h3>${chartHTML(k)}`}
  <h3>소리가 바뀌는 글자 <small style="font-weight:400;color:var(--sub)">· 규칙만 알면 돼요</small></h3>
  <details class="kdet"><summary>점이 붙으면 소리가 바뀌어요 (탁음·반탁음)</summary><div style="padding-bottom:10px"><p class="sub" style="margin:0 0 8px">か(카)에 점 둘 ゛을 붙이면 が(가), は(하)에 동그라미 ゜를 붙이면 ぱ(파)가 됩니다.</p><div class="kgrid" style="grid-template-columns:repeat(5,minmax(0,1fr))">${["が","ざ","だ","ば","ぱ"].map(c=>{ const r=D.find(x=>x[0]===c); return cellBtn([T0(c),r[1],r[2]]); }).join("")}</div><p class="sub" style="margin:8px 0 0">ぢ·づ는 じ·ず와 소리가 같고 거의 안 써요.</p></div></details>
  <details class="kdet"><summary>작은 ゃ ゅ ょ가 붙으면 한 소리예요 (요음)</summary><div style="padding-bottom:10px"><p class="sub" style="margin:0 0 8px">き + ゃ = きゃ(캬)처럼 두 글자를 한 박자로 읽습니다. 예) ひゃく(백), びょういん(병원)</p><div class="kgrid" style="grid-template-columns:repeat(3,minmax(0,1fr))">${["きゃ","しゅ","ちょ"].map(c=>{ const r=Y.find(x=>x[0]===c); return cellBtn([T0(c),r[1],r[2]]); }).join("")}</div></div></details>
  <details class="kdet"><summary>작은 っ · 길게 끄는 소리 ー</summary><div style="padding-bottom:10px"><p class="sub" style="margin:0">작은 ${T0("っ")}는 뒤 소리를 짧게 막아요: ${T0("きって")}(킷테, 우표). 길게 끄는 소리는 ${k?"ー":"あ·い·う 같은 모음"}로 늘립니다: ${k?"ケーキ(케-키)":"おかあさん(어머니)"}.</p></div></details>
  <details class="kdet"><summary>행별로 골라서 보기 (${doneN} / 10 완료)</summary><div class="kgrid" style="grid-template-columns:repeat(5,minmax(0,1fr));padding-bottom:10px">${LESSONS.slice(0,10).map(L=>`<button class="kc" data-kana="lesson" data-i="${L.i}"><b style="font-size:17px">${d[key(L,k)]?"✓ ":""}${lessonLabel(L,k).slice(0,2)}</b></button>`).join("")}</div></details>
  <div class="kbtns" style="grid-template-columns:repeat(3,1fr);margin-top:18px"><button class="cta sec" data-kana="writeall">따라 쓰기</button><button class="cta sec" data-kana="confuse">헷갈리는 글자</button><button class="cta" data-kana="final">전체 시험</button></div>${Object.keys(window.KANA_AUDIO||{}).length?`<div class="jcredit">Microsoft Azure AI Speech (Nanami)</div>`:""}</div>`;
}
function renderConfuse(){
  inq(false);
  const pairs=[["さ","き"],["ぬ","め"],["ろ","る"],["わ","れ","ね"],["は","ほ"],["あ","お"],["シ","ツ"],["ソ","ン"],["ク","ケ"],["ウ","ワ"],["フ","ワ"],["ミ","シ"]];
  const info={"さ":"さ(사)는 아래가 열려 있어요","き":"き(키)는 가로선이 두 줄입니다","ぬ":"ぬ(누)는 꼬리가 둥글게 감겨요","め":"め(메)는 꼬리 없이 열려 있습니다","ろ":"ろ(로)는 끝이 열려 있어요","る":"る(루)는 끝에 동그란 고리가 있습니다","わ":"わ(와)는 뾰족하게 꺾여요","れ":"れ(레)는 오른쪽 아래가 꺾입니다","ね":"ね(네)는 끝에 고리가 있어요","は":"は(하)는 오른쪽이 닫혀 있습니다","ほ":"ほ(호)는 가로선이 한 줄 더 있어요","あ":"あ(아)는 가운데서 교차해 안으로 말립니다","お":"お(오)는 위에 점이 있고 오른쪽이 말려요","シ":"シ(시)는 점 두 개가 옆으로 누워요(↘)","ツ":"ツ(츠)는 점 두 개가 위에서 아래로 내려와요(↓)","ソ":"ソ(소)는 점 하나가 위로 짧고 선이 비스듬합니다","ン":"ン(응)은 점이 아래에서 위로(↗) 올라가요","ク":"ク(쿠)는 위 획이 짧게 시작합니다","ケ":"ケ(케)는 가로선이 먼저 나와요","ウ":"ウ(우)는 위에 점이 있습니다","ワ":"ワ(와)는 점 없이 뚜껑만 있어요","フ":"フ(후)는 한 획으로 꺾입니다","ミ":"ミ(미)는 가로선 세 줄이에요"};
  root().innerHTML=`<div class="kana"><button class="back" data-kana="home">${ic("back")}입문 코스</button><h2>헷갈리는 글자</h2><div class="sub">모양이 비슷해서 자주 틀리는 글자예요. 눌러서 소리도 들어 보세요.</div>
  ${pairs.map(p=>`<div class="ktip"><div class="ksim">${p.map(c=>`<button class="kc" data-kana="say" data-t="${c}"><b>${c}</b></button>`).join("")}</div>${p.map(c=>info[c]||"").filter(Boolean).join("<br>")}</div>`).join("")}</div>`;
}
function renderLesson(L,k){
  inq(false);
  const ch=lessonChars(L,k), words=lessonWords(L,k), nxt=LESSONS[L.i+1], prv=LESSONS[L.i-1];
  root().innerHTML=`<div class="kana"><button class="back" data-kana="home">${ic("back")}글자표·레슨 목록</button><h2>레슨 ${L.i+1}. ${lessonLabel(L,k)}</h2><div class="sub">${k?"가타카나":"히라가나"} · ${L.g}</div>
  <div class="ktip">${k?(L.ktip||toK(L.tip)):L.tip}</div>
  ${ch.length?`<div class="kgrid" style="grid-template-columns:repeat(${ch.length%3===0&&ch.length>5?3:5},minmax(0,1fr))">${ch.map(cellBtn).join("")}</div>`:""}
  <h3>${ch.length?"이 글자가 들어간 단어":"단어로 읽어 보기"}</h3>${words.length?`<div class="kgrid" style="grid-template-columns:repeat(2,minmax(0,1fr))">${words.map(x=>`<button class="kc" data-kana="say" data-t="${x.w}"><b style="font-size:22px">${x.w}</b>${koRead(x.w)?`<small>${koRead(x.w)}</small>`:""}<small>${x.m}</small></button>`).join("")}</div>`:`<div class="sub">이 행에서는 아직 읽을 수 있는 단어가 없어요.</div>`}
  <div class="kbtns">${ch.length?`<button class="cta" data-kana="cards" data-i="${L.i}">카드로 한 글자씩 배우기</button>`:""}${ch.length?`<button class="cta sec" data-kana="write" data-i="${L.i}">글자 따라 쓰기</button>`:""}${words.some(x=>x.w.length<=5)?`<button class="cta sec" data-kana="writew" data-i="${L.i}">단어 따라 쓰기</button>`:""}
  <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px"><button class="cta sec" data-kana="lesson" data-i="${prv?prv.i:L.i}" ${prv?"":"disabled"}>‹ 이전 레슨</button><button class="cta sec" data-kana="lesson" data-i="${nxt?nxt.i:L.i}" ${nxt?"":"disabled"}>다음 레슨 ›</button></div></div></div>`;
}
/* 문제 만들기 */
function mkQuestions(targets,optChars,words,wordPool,n){
  const voice=canVoice(), qs=[], kos=[...new Set(optChars.map(c=>c[2]))];
  let types=targets.length?(voice?["hear","ko","kana","word"]:["ko","kana","word"]):["word"]; if(!wordPool.length||wordPool.length<4||!words.length) types=types.filter(t=>t!=="word");
  if(!types.length) types=["ko"];
  const mix=(good,all)=>shuffle([good,...shuffle([...new Set(all)].filter(x=>x!==good)).slice(0,3)]);
  for(let i=0;i<n;i++){ const t=types[i%types.length];
    if(t==="word"){ const w=words[Math.floor(Math.random()*words.length)]; qs.push({t:"word",big:w.w,ans:w.m,opts:mix(w.m,wordPool.map(x=>x.m)),say:w.w,note:`${w.w} = ${w.m}`}); continue; }
    const c=targets[Math.floor(Math.random()*targets.length)];
    if(t==="hear") qs.push({t,ans:c[0],opts:mix(c[0],optChars.map(x=>x[0])),say:c[0],note:`${c[0]} = ${c[2]} (${c[1]})`});
    else if(t==="kana") qs.push({t,big:c[2],sub:"이 소리의 글자는?",ans:c[0],opts:mix(c[0],optChars.map(x=>x[0])),say:c[0],note:`${c[2]} = ${c[0]} (${c[1]})`});
    else qs.push({t:"ko",big:c[0],sub:"이 글자는 어떻게 읽을까요?",ans:c[2],opts:mix(c[2],kos),say:c[0],note:`${c[0]} = ${c[2]} (${c[1]})`}); }
  return qs;
}
function startLesson(L,k,nq){
  const targets=lessonChars(L,k); const prev=LESSONS.slice(0,L.i).flatMap(x=>lessonChars(x,k));
  const optChars=targets.concat(shuffle(prev).slice(0,10)); if(optChars.length<4) optChars.push(...lessonChars(LESSONS[LESSONS.length>0?0:0],k));
  const wp=pool(k).filter(x=>x.req<=L.i), words=lessonWords(L,k).map(x=>({w:x.w,m:x.m}));
  K={...K,tab:k?"k":"h",lessonI:L.i,k,title:`레슨 ${L.i+1} · ${lessonLabel(L,k)}`,lessonKey:key(L,k),qs:mkQuestions(targets,optChars,words,wp.map(x=>({w:x.w,m:x.m})),nq||10),i:0,score:0,sel:null}; renderQ();
}
function startFinal(k){
  const all=LESSONS.slice(0,CORE).flatMap(L=>lessonChars(L,k)), wp=pool(k).map(x=>({w:x.w,m:x.m}));
  K={...K,tab:k?"k":"h",lessonI:null,k,title:(k?"가타카나":"히라가나")+" 전체 시험",lessonKey:null,qs:mkQuestions(all,all,wp,wp,20),i:0,score:0,sel:null}; renderQ();
}
function renderQ(){
  const q=K.qs[K.i]; if(!q) return renderResult(); inq(true);
  const prompts={hear:"들리는 글자는?",ko:q.sub,kana:q.sub,word:"이 단어의 뜻은?"}, dn=K.sel!==null;
  const big=q.t==="hear"?`<button class="cta sec" data-kana="replay" style="max-width:240px;margin:14px auto">소리 듣기 ▶</button>`:`<div class="${q.t==="word"?"kword":"kbig"}">${q.big}</div>`;
  root().innerHTML=`<div class="kana"><div class="qtop"><button class="qx" data-kana="home" aria-label="그만하기">×</button><div class="prog"><div style="width:${Math.round(K.i/K.qs.length*100)}%"></div></div></div>
  <div class="sub">${K.title} · ${K.i+1} / ${K.qs.length}</div><div class="sub jprompt" style="text-align:center">${prompts[q.t]}</div>${big}
  <div class="opts4">${q.opts.map((o,i)=>{ let c=""; if(dn){ if(o===q.ans) c="correct"; else if(i===K.sel) c="wrong"; } return `<button class="opt ${c}" data-kana="ans" data-i="${i}" ${dn?"disabled":""}><kbd>${i+1}</kbd><span style="font-size:${/[ぁ-んァ-ヶー]/.test(o)?"24px":"inherit"}">${o}</span></button>`; }).join("")}</div>
  ${dn?`<div class="reveal ${q.opts[K.sel]===q.ans?"ok":"ng"}" style="position:static;margin-top:14px;border-radius:16px"><div class="rvt">${q.opts[K.sel]===q.ans?"정답이에요!":"아쉽습니다"}</div><div>${q.note}</div><div class="qbtns"><button class="cta" data-kana="next">${K.i+1>=K.qs.length?"결과 보기":"계속하기"}</button></div></div>`:""}</div>`;
  if(!dn&&q.t==="hear") setTimeout(()=>{ if(K&&K.qs&&K.qs[K.i]===q&&K.sel===null) say(q.say); },200);
}
function renderResult(){
  inq(false); try{ window.NEXT&&NEXT.mark("practice"); }catch(e){} const n=K.qs.length, pct=Math.round(K.score/n*100), ok=pct>=70;
  if(ok&&K.lessonKey){ const d=done(); d.done[K.lessonKey]=true; save(d); try{ if(window.PATH) PATH.kanaDone(K.lessonKey); }catch(e){} }
  const nxt=K.lessonI!=null?LESSONS[K.lessonI+1]:null;
  root().innerHTML=`<div class="kana" style="text-align:center"><h2>${K.title} 결과</h2><div class="score" style="font-size:44px;margin:16px 0">${K.score} / ${n}</div>
  <div class="sub">${ok?(K.lessonKey?"합격! 이 레슨을 완료로 표시했어요.":"잘했어요!"):"70% 이상이면 완료로 표시됩니다. 글자표를 한 번 더 보고 다시 도전해 보세요."}</div>
  <div class="qbtns" style="flex-direction:column;align-items:stretch;max-width:380px;margin:18px auto 0">${ok&&window.NEXT?`${NEXT.btnHtml()}<button class="cta sec" data-kana="again">다시 풀기</button>`:ok&&nxt?`<button class="cta" data-kana="lesson" data-i="${nxt.i}">다음 레슨: ${lessonLabel(nxt,K.k)}</button><button class="cta sec" data-kana="again">다시 풀기</button>`:`<button class="cta" data-kana="again">다시 풀기</button>`}<button class="cta sec" data-kana="home">글자표·레슨 목록으로</button></div></div>`;
  if(ok&&typeof sakura==="function") sakura(14);
}

/* ---------- 따라 쓰기 ---------- */
const SK=()=>window.KSTROKE||{};
let W=null, wTok=0;
function wItems(a){ return a.filter(x=>[...x.t].every(c=>SK()[c])); }
function startWrite(items,title,back){ W={items:wItems(items),i:0,guide:true,title,back,strokes:[]}; renderWrite(); window.scrollTo(0,0); }
function traceBox(t,guide){
  const cs=[...t], n=cs.length, ST_=SK();
  const grid=cs.map((c,j)=>`<g transform="translate(${j*109},0)"><line x1="54.5" y1="4" x2="54.5" y2="105"/><line x1="4" y1="54.5" x2="105" y2="54.5"/></g>`).join("");
  const gp=cs.map((c,j)=>`<g transform="translate(${j*109},0)">${ST_[c].map(d=>`<path d="${d}"/>`).join("")}</g>`).join("");
  const ap=cs.map((c,j)=>`<g transform="translate(${j*109},0)">${ST_[c].map(d=>`<path d="${d}" pathLength="1"/>`).join("")}</g>`).join("");
  const nums=cs.map((c,j)=>ST_[c].map((d,m)=>{ const q=d.match(/^M\s*(-?[\d.]+)[ ,]+(-?[\d.]+)/i); if(!q) return ""; return `<g transform="translate(${j*109+Math.max(7,Math.min(102,+q[1]-6))},${Math.max(7,Math.min(102,+q[2]-6))})"><circle r="5"/><text>${m+1}</text></g>`; }).join("")).join("");
  return `<div class="kwbox" id="kwbox" style="aspect-ratio:${n} / 1;max-width:${Math.min(360,n*260)}px">
   <svg viewBox="0 0 ${109*n} 109" aria-hidden="true"><g class="kwgrid">${grid}</g><g class="kwg" id="kwg" style="${guide?"":"display:none"}">${gp}</g><g class="kwn" id="kwn" style="${guide?"":"display:none"}">${nums}</g><g class="kwa" id="kwa">${ap}</g></svg>
   <canvas id="kwc"></canvas></div>`;
}
function renderWrite(){
  inq(false); const it=W.items[W.i], n=[...it.t].length, cs=[...it.t], ST_=SK();
  root().innerHTML=`<div class="kana"><button class="back" data-kana="wback">${ic("back")}돌아가기</button><h2>${W.title}</h2>
  <div class="kwtop"><span class="cnt">${W.i+1} / ${W.items.length}</span><span class="sub" style="margin:0">손가락(마우스)으로 따라 써 보세요</span></div>
  <div class="kwhead"><b>${it.t}</b><small>${it.sub||""}</small></div>
  ${traceBox(it.t,W.guide)}
  <div class="kwbar"><button data-kana="wanim">▶ 획순<br>보기</button><button data-kana="wundo">↶ 한 획<br>지우기</button><button data-kana="wclear">전부<br>지우기</button><button data-kana="wguide" class="${W.guide?"on":""}">밑그림<br>${W.guide?"켜짐":"꺼짐"}</button></div>
  <div class="kbtns" style="margin-top:6px"><button class="cta sec" data-kana="wsay">소리 듣기</button><div class="kwnav"><button class="cta sec" data-kana="wprev" ${W.i?"":"disabled"}>‹ 이전</button><button class="cta" data-kana="wnext">${W.i+1<W.items.length?"다음 ›":"완료 "}</button></div></div>
  <div class="sub" style="margin-top:14px;font-size:12px">획 순서 데이터: KanjiVG (CC BY-SA 3.0). 밑그림을 끄면 보지 않고 써 볼 수 있습니다. 막히면 '획순 보기'를 눌러요.</div></div>`;
  setupCanvas();
}
function setupCanvas(){
  const box=$("kwbox"), cv=$("kwc"); if(!box||!cv) return; const dpr=window.devicePixelRatio||1; W.strokes=[];
  const fit=()=>{ const r=box.getBoundingClientRect(); cv.width=Math.round(r.width*dpr); cv.height=Math.round(r.height*dpr); draw(); };
  const ctx=cv.getContext("2d");
  const col=()=>getComputedStyle(document.body).getPropertyValue("--text").trim()||"#222";
  function draw(){ ctx.clearRect(0,0,cv.width,cv.height); ctx.lineCap="round"; ctx.lineJoin="round"; ctx.strokeStyle=col(); ctx.lineWidth=Math.max(5,cv.height*0.055)*1; ctx.fillStyle=ctx.strokeStyle;
    W.strokes.forEach(st=>{ if(st.length===1){ ctx.beginPath(); ctx.arc(st[0][0]*dpr,st[0][1]*dpr,ctx.lineWidth/2,0,6.3); ctx.fill(); return; } ctx.beginPath(); st.forEach((p,i)=>i?ctx.lineTo(p[0]*dpr,p[1]*dpr):ctx.moveTo(p[0]*dpr,p[1]*dpr)); ctx.stroke(); }); }
  W.redraw=draw; fit();
  const pt=e=>{ const r=cv.getBoundingClientRect(); return [e.clientX-r.left,e.clientY-r.top]; };
  let cur=null;
  cv.addEventListener("pointerdown",e=>{ e.preventDefault(); try{cv.setPointerCapture(e.pointerId);}catch(x){} cur=[pt(e)]; W.strokes.push(cur); draw(); });
  cv.addEventListener("pointermove",e=>{ if(!cur) return; e.preventDefault(); const evs=e.getCoalescedEvents?e.getCoalescedEvents():[e]; (evs.length?evs:[e]).forEach(x=>cur.push(pt(x))); draw(); });
  const end=e=>{ cur=null; }; cv.addEventListener("pointerup",end); cv.addEventListener("pointercancel",end);
  cv.addEventListener("touchmove",e=>e.preventDefault(),{passive:false});
}
async function wAnimate(){
  const tok=++wTok, g=$("kwa"); if(!g) return; const ps=[...g.querySelectorAll("path")];
  ps.forEach(p=>{ p.style.transition="none"; p.style.strokeDashoffset="1"; p.style.opacity="0"; }); void g.getBoundingClientRect();
  for(const p of ps){ if(tok!==wTok) return; p.style.opacity="1"; void p.getBoundingClientRect(); p.style.transition="stroke-dashoffset .7s ease"; p.style.strokeDashoffset="0"; await new Promise(r=>setTimeout(r,820)); }
  await new Promise(r=>setTimeout(r,900)); if(tok===wTok) ps.forEach(p=>{ p.style.transition="none"; p.style.strokeDashoffset="1"; p.style.opacity="0"; });
}
function wNav(d){ wTok++; const n=W.i+d; if(n<0) return; if(n>=W.items.length){ toast("다 썼어요! 잘했어요"); wBack(); return; } W.i=n; renderWrite(); window.scrollTo(0,0); }
function wBack(){ wTok++; const b=W&&W.back; W=null; if(b&&b.i!=null){ renderLesson(LESSONS[b.i],b.k); } else renderHome(); window.scrollTo(0,0); }
/* 글자별 관련 단어와 그림. 그림은 Google Noto Emoji(Apache License 2.0, img/emoji/LICENSE.txt) */
const KW={"h":{"あ":["あめ","비","1f327"],"い":["いぬ","개","1f436"],"う":["うさぎ","토끼","1f430"],"え":["えんぴつ","연필","270f"],"お":["おにぎり","주먹밥","1f359"],"か":["かさ","우산","2602"],"き":["きのこ","버섯","1f344"],"く":["くるま","자동차","1f697"],"け":["けいたい","휴대폰","1f4f1"],"こ":["こおり","얼음","1f9ca"],"さ":["さかな","물고기","1f41f"],"し":["しか","사슴","1f98c"],"す":["すし","초밥","1f363"],"せ":["せかい","세계","1f30d"],"そ":["そら","하늘","2601"],"た":["たまご","달걀","1f95a"],"ち":["ちず","지도","1f5fa"],"つ":["つき","달","1f319"],"て":["て","손","270b"],"と":["とり","새","1f426"],"な":["なす","가지","1f346"],"に":["にじ","무지개","1f308"],"ぬ":["ぬいぐるみ","인형","1f9f8"],"ね":["ねこ","고양이","1f431"],"の":["のみもの","음료","1f964"],"は":["はな","꽃","1f338"],"ひ":["ひこうき","비행기","2708"],"ふ":["ふね","배","1f6a2"],"へ":["へび","뱀","1f40d"],"ほ":["ほし","별","2b50"],"ま":["まど","창문","1fa9f"],"み":["みかん","귤","1f34a"],"む":["むし","벌레","1f41b"],"め":["め","눈","1f441"],"も":["もも","복숭아","1f351"],"や":["やま","산","26f0"],"ゆ":["ゆき","눈","2744"],"よ":["よる","밤","1f303"],"ら":["らいおん","사자","1f981"],"り":["りんご","사과","1f34e"],"る":["さる","원숭이","1f412"],"れ":["れもん","레몬","1f34b"],"ろ":["ろうそく","양초","1f56f"],"わ":["わに","악어","1f40a"],"を":["ほんを","책을","1f4d6"],"ん":["ぱん","빵","1f35e"],"が":["がっこう","학교","1f3eb"],"ぎ":["ぎんこう","은행","1f3e6"],"ぐ":["ぐんて","장갑","1f9e4"],"げ":["げんかん","현관","1f6aa"],"ご":["ごはん","밥","1f35a"],"ざ":["ざっし","잡지","1f4f0"],"じ":["じてんしゃ","자전거","1f6b2"],"ず":["ずぼん","바지","1f456"],"ぜ":["かぜ","바람","1f4a8"],"ぞ":["ぞう","코끼리","1f418"],"だ":["だんご","경단","1f361"],"で":["でんしゃ","전철","1f683"],"ど":["どうぶつ","동물","1f43e"],"ば":["ばなな","바나나","1f34c"],"び":["びょういん","병원","1f3e5"],"ぶ":["ぶた","돼지","1f437"],"べ":["べんとう","도시락","1f371"],"ぼ":["ぼうし","모자","1f9e2"],"ぱ":["ぱん","빵","1f35e"],"ぴ":["ぴあの","피아노","1f3b9"],"ぷ":["ぷりん","푸딩","1f36e"],"ぺ":["ぺん","펜","1f58a"],"ぽ":["ぽすと","우체통","1f4ee"]},"k":{"ア":["アイス","아이스크림","1f366"],"イ":["イルカ","돌고래","1f42c"],"ウ":["ウマ","말","1f434"],"エ":["エビ","새우","1f990"],"オ":["オレンジ","오렌지","1f34a"],"カ":["カメラ","카메라","1f4f7"],"キ":["キウイ","키위","1f95d"],"ク":["クッキー","쿠키","1f36a"],"ケ":["ケーキ","케이크","1f370"],"コ":["コーヒー","커피","2615"],"サ":["サッカー","축구","26bd"],"シ":["シャツ","셔츠","1f455"],"ス":["スイカ","수박","1f349"],"セ":["セーター","스웨터","1f9e5"],"ソ":["ソファ","소파","1f6cb"],"タ":["タクシー","택시","1f695"],"チ":["チーズ","치즈","1f9c0"],"ツ":["ツリー","트리","1f384"],"テ":["テレビ","텔레비전","1f4fa"],"ト":["トマト","토마토","1f345"],"ナ":["ナッツ","견과류","1f95c"],"ニ":["ニンジン","당근","1f955"],"ヌ":["ヌードル","국수","1f35c"],"ネ":["ネクタイ","넥타이","1f454"],"ノ":["ノート","공책","1f4d3"],"ハ":["ハート","하트","2764"],"ヒ":["ヒヨコ","병아리","1f425"],"フ":["フルーツ","과일","1f353"],"ヘ":["ヘリコプター","헬리콥터","1f681"],"ホ":["ホテル","호텔","1f3e8"],"マ":["マスク","마스크","1f637"],"ミ":["ミルク","우유","1f95b"],"ム":["ムービー","영화","1f3ac"],"メ":["メロン","멜론","1f348"],"モ":["モモ","복숭아","1f351"],"ヤ":["ヤギ","염소","1f410"],"ユ":["ユニコーン","유니콘","1f984"],"ヨ":["ヨット","요트","26f5"],"ラ":["ラーメン","라면","1f35c"],"リ":["リス","다람쥐","1f43f"],"ル":["ルビー","루비","1f48e"],"レ":["レモン","레몬","1f34b"],"ロ":["ロケット","로켓","1f680"],"ワ":["ワイン","와인","1f377"],"ン":["ペンギン","펭귄","1f427"],"ガ":["ガソリン","휘발유","26fd"],"ギ":["ギター","기타","1f3b8"],"グ":["グラス","유리잔","1f943"],"ゲ":["ゲーム","게임","1f3ae"],"ゴ":["ゴリラ","고릴라","1f98d"],"ザ":["ピザ","피자","1f355"],"ジ":["ジュース","주스","1f9c3"],"ズ":["ズボン","바지","1f456"],"ゾ":["ゾウ","코끼리","1f418"],"ダ":["ダンス","춤","1f483"],"デ":["デザート","디저트","1f368"],"ド":["ドア","문","1f6aa"],"バ":["バナナ","바나나","1f34c"],"ビ":["ビール","맥주","1f37a"],"ブ":["ブドウ","포도","1f347"],"ベ":["ベッド","침대","1f6cf"],"ボ":["ボール","공","1f3c0"],"パ":["パン","빵","1f35e"],"ピ":["ピアノ","피아노","1f3b9"],"プ":["プリン","푸딩","1f36e"],"ペ":["ペン","펜","1f58a"],"ポ":["ポスト","우체통","1f4ee"]}};


/* 단어의 한국어 발음(한글 표기): 글자마다 소리를 한글로 옮기고, っ는 받침 ㅅ, ん은 받침 ㄴ, 길게 끄는 소리는 '-'로 보입니다 */
const KR_SM={"ぁ":"아","ぃ":"이","ぅ":"우","ぇ":"에","ぉ":"오"};
function koRead(w){
  const tb={}; [...H,...D].forEach(c=>tb[c[0]]=c[2]); Y.forEach(c=>tb[c[0]]=c[2]);
  const vowOf=s=>{ const m={"아":"a","이":"i","우":"u","에":"e","오":"o"}; const last=(s||"").slice(-1); const jung=["ㅏ","ㅣ","ㅜ","ㅔ","ㅗ"]; const code=last.charCodeAt(0)-0xAC00; if(code<0||code>11171) return ""; const j=Math.floor((code%588)/28); return {0:"a",2:"a",20:"i",13:"u",17:"u",14:"u",18:"u",6:"e",7:"e",1:"e",5:"e",3:"e",8:"o",12:"o",9:"o",10:"o",11:"o",4:"e",15:"u",16:"u",19:"i"}[j]||""; };
  const addBat=(syl,bat)=>{ const c=syl.charCodeAt(0)-0xAC00; if(c<0||c>11171||c%28) return syl+bat; const T={"ㄴ":4,"ㅅ":19}; return String.fromCharCode(0xAC00+c+T[bat]); };
  const s=toH(w), out=[]; let pend=null;
  for(let i=0;i<s.length;i++){
    const c=s[i], n=s[i+1];
    if(c==="ん"){ if(out.length&&out[out.length-1]==="-") out.pop(); if(out.length){ out[out.length-1]=addBat(out[out.length-1],"ㄴ"); } else out.push("ㄴ"); continue; }
    if(c==="っ"){ pend=true; if(out.length) out[out.length-1]=addBat(out[out.length-1],"ㅅ"); continue; }
    if(c==="ー"){ out.push("-"); continue; }
    let syl=null;
    if(n&&/[ゃゅょ]/.test(n)&&tb[c+n]){ syl=tb[c+n]; i++; }
    else if(n&&KR_SM[n]&&(c==="ふ"||c==="う"||c==="て"||c==="で"||c==="し"||c==="じ"||c==="ち"||c==="つ")){ const m={"ふぁ":"파","ふぃ":"피","ふぇ":"페","ふぉ":"포","てぃ":"티","でぃ":"디","うぃ":"위","うぇ":"웨","うぉ":"워","しぇ":"셰","じぇ":"제","ちぇ":"체"}[c+n]; if(m){ syl=m; i++; } }
    if(!syl) syl=tb[c];
    if(!syl) return "";
    /* 길게 끄는 소리: 같은 모음이 이어지거나(あ+あ), お단+う, え단+い */
    const prev=out.length?out[out.length-1]:"";
    const pv=vowOf(prev.replace(/[ㄴㅅ]$/,"")), cv={"あ":"a","い":"i","う":"u","え":"e","お":"o"}[c];
    if(cv&&prev&&prev!=="-"&&((cv===pv)||(c==="う"&&pv==="o")||(c==="い"&&pv==="e"))&&!pend){ out.push("-"); continue; }
    out.push(syl); pend=null; }
  return out.join("").replace(/-ㄴ/g,"-ㄴ"); }
/* 글자 하나씩 카드로 배우기: 큰 글자 + 소리 + 읽는 법 + 예시 단어 → 다 보면 확인 퀴즈 */
let C=null;
function startCards(L,k,at){ const chars=lessonChars(L,k); if(!chars.length){ renderLesson(L,k); return; } C={L,k,i:Math.min(Math.max(+at||0,0),chars.length-1),chars,words:lessonWords(L,k)}; renderCard(); }
const KC=[["#ff8a5c","#ff5a7a"],["#ffb02e","#ff7a2e"],["#4cc9a0","#2a9d8f"],["#5bb6ff","#4a7bff"],["#a07cff","#6c4ff0"],["#ff7eb6","#e0508f"],["#7bd36a","#3fae5a"],["#ffc93c","#ff9a1f"]];
const CHEER=["따라 해 봐요!","잘하고 있어요!","소리 내서 읽어 봐요","좋습니다, 한 번 더!","멋져요!"];
/* 글자 모양 힌트: kana-mnemo.js의 한 줄 설명, 탁음·반탁음은 규칙으로 만듭니다 */
function mnemo(c,k){
  const t=((window.KANA_MNEMO||{})[k?"k":"h"]||{})[c]; if(t) return t;
  const hc=toH(c), di=D.findIndex(x=>x[0]===hc); if(di<0) return "";
  const r=DKROWS.find(x=>di>=x[3]&&di<x[3]+5); if(!r) return ""; const b=H[r[2]+(di-r[3])], T=x=>k?toK(x):x;
  return `${T(b[0])}(${b[2]})에 ${r[3]===20?"동그라미(゜)":"점 두 개(゛)"}를 붙인 글자예요. 소리가 '${D[di][2]}'로 바뀝니다.`;
}
const traceOn=()=>{ try{ return localStorage.getItem("jp-ktrace")!=="0"; }catch(e){ return true; } };
const canTrace=c=>traceOn()&&!!SK()[c];
/* 카드 안에서 바로 따라 쓰기: 듣고 → 획순을 보고 → 한 번 써 보기 */
function renderTrace(){
  inq(false); document.body.classList.add("kcardmode"); const {L,k,chars,i}=C, c=chars[i], last=i===chars.length-1, col=KC[L.i%KC.length];
  W={items:[{t:c[0],sub:c[2]+" · "+c[1]}],i:0,guide:true,title:"",strokes:[],inline:true};
  root().innerHTML=`<div class="kana" style="--k1:${col[0]};--k2:${col[1]}"><div class="kfull"><div class="kchead"><button class="back" data-kana="gohome">${ic("back")}홈으로</button><span class="kstars" aria-label="${i+1}번째 글자">${chars.map((_,j)=>`<i class="${j<=i?"on":""}">★</i>`).join("")}</span></div>
  <div class="kbird"><img src="img/coach.png?v=5" alt=""><div class="kbub">획순을 보고 한 번만 써 보세요. 틀려도 괜찮아요!</div></div>
  <div class="kcard ktrace"><div class="kro" style="margin:0 0 6px">${c[0]} <small>${c[2]} · ${c[1]}</small></div>${traceBox(c[0],true)}
   <div class="kwbar ktbar"><button data-kana="wanim">▶ 획순<br>보기</button><button data-kana="csay">🔊 소리<br>듣기</button><button data-kana="wundo">↶ 한 획<br>지우기</button><button data-kana="wclear">전부<br>지우기</button></div></div>
  <div class="kbtns kcb" style="grid-template-columns:1fr 2fr"><button class="cta sec" data-kana="cprev">‹ 이전</button>
   <button class="cta kgo" data-kana="${last?"cdone":"cnext"}">${last?(L.i<9?"다 썼어요! 다음으로 ›":"다 썼어요! 끝났어요"):"다음 글자 ›"}</button></div>
  <div class="ktlinks"><button type="button" data-kana="ctskip" class="ktsk">안 쓰고 넘어가기</button><button type="button" data-kana="ctoff">따라쓰기 끄기</button></div></div></div>`;
  window.scrollTo(0,0); setupCanvas(); setTimeout(wAnimate,350);
}
/* 한 행이 끝나면 바로 다음으로 넘기지 않고, 쉬어 가거나 확인할 수 있게 합니다 */
function renderRowDone(){
  inq(false); document.body.classList.add("kcardmode"); const {L,k,chars}=C, nx=LESSONS[L.i+1], col=KC[L.i%KC.length], d=done().done, n=LESSONS.slice(0,10).filter(x=>d[key(x,k)]).length;
  root().innerHTML=`<div class="kana" style="--k1:${col[0]};--k2:${col[1]}"><div class="kfull"><div class="kchead"><button class="back" data-kana="gohome">${ic("back")}홈으로</button></div>
  <div class="krest"><div class="krbig">🎉</div><h2>${lessonLabel(L,k)} 끝! 잘했어요</h2>
   <div class="krchars">${chars.map(c=>`<button type="button" data-kana="say" data-t="${c[0]}">${c[0]}</button>`).join("")}</div>
   <p class="sub">${n} / 10 행 완료. 한 번에 다 외우지 않아도 돼요. 오늘은 여기서 쉬어도 좋습니다.</p></div>
  <div class="kbtns kcb"><button class="cta kgo" data-kana="rquiz">방금 배운 글자 확인하기 (6문제)</button>
   ${nx?`<button class="cta sec" data-kana="rnext">다음 행 이어서: ${lessonLabel(nx,k)}</button>`:""}<button class="cta sec" data-kana="gohome">오늘은 여기까지</button></div></div></div>`;
  window.scrollTo(0,0); try{ if(typeof sakura==="function") sakura(10); }catch(e){}
}
function cFinish(){ const {L,k}=C, d=done(); d.done[key(L,k)]=true; if(d.cur&&typeof d.cur.k!=="number") delete d.cur[k?"k":"h"]; save(d); try{ if(window.PATH) PATH.kanaDone(key(L,k)); }catch(e){}
  toast(lessonLabel(L,k)+" 완료! 잘했어요"); try{ window.NEXT&&NEXT.mark("learn"); }catch(e){} if(L.i===9) autoDk(k); const nx=L.i<9?LESSONS[L.i+1]:null; if(nx){ renderRowDone(); } else { C=null; K={tab:k?"k":"h"}; renderHome(); window.scrollTo(0,0); } }
function renderCard(){
  inq(false); document.body.classList.add("kcardmode"); const {L,k,chars,i}=C, c=chars[i], last=i===chars.length-1, col=KC[L.i%KC.length];
  if(C.step===1&&canTrace(c[0])) return renderTrace(); C.step=0; const tr=canTrace(c[0]), mn=mnemo(c[0],k);
  const kv=(KW[k?"k":"h"]||{})[c[0]], ex=kv?{w:kv[0],m:kv[1],img:kv[2]}:C.words.find(x=>x.w.includes(c[0])||toH(x.w).includes(toH(c[0])));
  const say1=i===0?`${c[2]}~ 소리 내서 따라 해 보세요!`:last?"마지막 글자예요! 거의 다 왔어요!":CHEER[i%CHEER.length];
  root().innerHTML=`<div class="kana" style="--k1:${col[0]};--k2:${col[1]}"><div class="kfull${i===0?" kfirst":""}"><div class="kchead"><button class="back" data-kana="gohome">${ic("back")}홈으로</button><span class="kstars" aria-label="${i+1}번째 글자">${chars.map((_,j)=>`<i class="${j<=i?"on":""}">★</i>`).join("")}</span></div>
  <div class="kbird"><img src="img/coach.png?v=5" alt=""><div class="kbub">${say1}</div></div>
  <div class="kcard"><button type="button" class="kch" data-kana="csay" aria-label="${c[2]} 소리 듣기">${c[0]}</button>
   <div class="kro">${c[2]} <small>${c[1]}</small></div>
   <button type="button" class="pill sm kplay" data-kana="csay">소리 듣기 ▶</button>
   ${mn?`<div class="kmn">💡 ${mn}</div>`:""}
   ${ex?`<div class="kexl">관련 단어</div><button type="button" class="kex" data-kana="wsay1" data-t="${ex.w}">${ex.img?`<img src="img/emoji/${ex.img}.png" alt="" width="52" height="52">`:""}<span class="kexw"><b>${ex.w}</b><span>${ex.m}</span>${koRead(ex.w)?`<i class="kexp">${koRead(ex.w)}</i>`:""}</span></button>`:""}
   <div class="khint">글자와 그림을 눌러 보세요. 소리가 나요</div>${traceOn()?"":`<button type="button" class="ktoff" data-kana="ctron">✍ 따라쓰기 다시 켜기</button>`}${i===0?`<details class="ktipd"><summary>이 행 소리 설명 보기</summary><div class="ktipin">${k?(L.ktip||toK(L.tip)):L.tip}</div></details>`:""}</div>
  <div class="kbtns kcb" style="grid-template-columns:1fr 2fr">
   <button class="cta sec" data-kana="cprev" ${i?"":"disabled"}>‹ 이전</button>
   ${tr?`<button class="cta kgo" data-kana="cnext">✍ 따라 써 보기 ›</button>`:last?`<button class="cta kgo" data-kana="cdone">${L.i<9?"다 배웠습니다! 다음 행으로 ›":"다 배웠어요! 끝났어요"}</button>`:`<button class="cta kgo" data-kana="cnext">다음 글자 ›</button>`}</div>
  </div></div>`;
  try{ const d=done(); d.cur=(d.cur&&typeof d.cur.k!=="number")?d.cur:{}; d.cur[k?"k":"h"]={i:L.i,c:i}; save(d); }catch(e){}
  window.scrollTo(0,0); setTimeout(()=>say(c[0]),150);
}
/* 탁음·반탁음 / 요음은 글자 하나씩이 아니라 규칙과 표로 한눈에 알려줍니다 */
const DKROWS=[["か","が",5,0],["さ","ざ",10,5],["た","だ",15,10],["は","ば",25,15],["は","ぱ",25,20]];
function renderDakuten(k){
  inq(false); const T=c=>k?toK(c):c;
  const rows=DKROWS.map(([bl,dl,hi,di],r)=>{ const cs=D.slice(di,di+5), bs=H.slice(hi,hi+5);
    return `<div class="kgh"><span>${T(bl)}행 + ${r===4?"゜(동그라미)":"゛(점 두 개)"} → ${T(dl)}행</span><span>${r===4?"ㅍ 소리":r===3?"ㅂ 소리":r===0?"ㄱ 소리":r===1?"ㅈ 소리":"ㄷ 소리"}</span></div>
    <div class="kgrid">${cs.map((c,i)=>`<button class="kc" data-kana="say" data-t="${T(c[0])}"><small class="bs">${T(bs[i][0])} →</small><b>${T(c[0])}</b><small>${c[2]} · ${c[1]}</small></button>`).join("")}</div>`; }).join("");
  root().innerHTML=`<div class="kana"><div class="kchead"><button class="back" data-kana="gohome">${ic("back")}홈으로</button></div>
  <h2>${k?"가타카나":"히라가나"} · 탁음 · 반탁음</h2><div class="sub">글자를 새로 외우는 게 아니라, <b>점 하나로 소리가 바뀌는 규칙</b>만 알면 됩니다.</div>
  <div class="ktip"><b>゛(점 두 개)</b>를 붙이면 소리가 부드럽게 탁해져요. か(카) → が(가), さ(사) → ざ(자), た(타) → だ(다), は(하) → ば(바).<br><b>゜(동그라미)</b>는 は행에만 붙습니다. は(하) → ぱ(파), 소리가 ㅍ으로 바뀌어요.</div>
  ${rows}
  <div class="ktip">알아 두면 좋아요: じ와 ぢ, ず와 づ는 소리가 같습니다. ぢ·づ는 거의 쓰지 않아서 じ·ず만 기억하면 돼요.</div>
  <div class="kbtns"><button class="cta kgo" data-kana="dkdone" style="--k1:var(--accent);--k2:var(--accent-dk)">알겠습니다! 다 봤어요</button></div></div>`;
  window.scrollTo(0,0);
}
function renderYoon(k){
  inq(false); const T=c=>k?toK(c):c; const rows=[]; for(let i=0;i<Y.length;i+=3) rows.push(Y.slice(i,i+3));
  root().innerHTML=`<div class="kana"><div class="kchead"><button class="back" data-kana="gohome">${ic("back")}홈으로</button></div>
  <h2>${k?"가타카나":"히라가나"} · 요음</h2><div class="sub">큰 글자 뒤에 <b>작은 ゃ ゅ ょ</b>를 붙이면, 두 글자가 <b>한 소리</b>로 합쳐져요.</div>
  <div class="ktip">き(키) + ゃ = きゃ(캬), し(시) + ゅ = しゅ(슈), ち(치) + ょ = ちょ(쵸). 작은 글자는 앞 글자와 붙여서 <b>한 박자</b>로 읽습니다. 예) ひゃく(백), びょういん(병원)</div>
  <div class="kgrid" style="grid-template-columns:repeat(3,minmax(0,1fr))">${Y.map(([c,r,ko])=>cellBtn([T(c),r,ko])).join("")}</div>
  <div class="kbtns"><button class="cta kgo" data-kana="yodone" style="--k1:var(--accent);--k2:var(--accent-dk)">알겠습니다! 다 봤어요</button></div></div>`;
  window.scrollTo(0,0);
}
const markDone=(ids,k)=>{ const d=done(); ids.forEach(i=>{ d.done[key(LESSONS[i],k)]=true; try{ if(window.PATH) PATH.kanaDone(key(LESSONS[i],k)); }catch(e){} }); save(d); };
/* ---------- 글자 맞추기 (왕초보 게임): 글자 하나와 한글 소리를 짝짓습니다. 시간 제한·감점 없음 ---------- */
let KG=null;
function kgame(mode){
  if(!mode){ stopG(); G={type:"km"};
    root().innerHTML=`<div class="qbox gbox" style="max-width:480px"><div class="qm-h"><h2>글자 맞추기</h2></div>
    <p class="sub" style="text-align:center">글자를 누르면 소리가 납니다.<br>같은 소리를 오른쪽에서 골라 짝을 맞춰요.<br>시간 제한도, 감점도 없습니다.</p>
    <div class="qbtns" style="flex-direction:column;align-items:stretch"><button class="cta" data-kana="kgo" data-m="h">히라가나 (あ い う)</button><button class="cta" data-kana="kgo" data-m="k">가타카나 (ア イ ウ)</button><button class="cta sec" data-kana="kgo" data-m="m">히라가나·가타카나 섞어서</button><button class="pill" data-act="gquit">뒤로</button></div></div>`; return; }
  const base=H.filter(r=>r[0]!=="を"); KG={m:mode,base,round:0,total:5,miss:0,pairs:0,seen:new Set()}; krRound();
}
function krRound(){
  const k=KG, n=Math.min(base_n(k),k.base.length), pool=k.base.slice(0,n), pick=[], used=new Set();
  shuffle(pool).forEach(r=>{ if(pick.length<4&&!used.has(r[2])){ used.add(r[2]); pick.push(r); } });
  k.cur=pick.map(r=>({id:r[0],c:k.m==="k"?toK(r[0]):k.m==="m"&&Math.random()<.5?toK(r[0]):r[0],ko:r[2],h:r[0]}));
  k.right=shuffle(k.cur); k.sel=null; k.done=new Set(); k.bad=null; k.busy=false; krRender();
}
const base_n=k=>14+k.round*8;   /* 처음엔 앞쪽(あ행~) 글자 위주, 갈수록 넓어져요 */
function krRender(){
  const k=KG; if(!k) return;
  const L=k.cur.map(x=>`<button class="opt ${k.done.has(x.id)?"good":k.sel===x.id?"sel":""}" data-kana="kpick" data-side="l" data-id="${x.id}" style="font-size:30px;font-weight:800;min-height:64px">${x.c}</button>`).join("");
  const R=k.right.map(x=>`<button class="opt ${k.done.has(x.id)?"good":k.bad===x.id?"bad":""}" data-kana="kpick" data-side="r" data-id="${x.id}" style="font-size:22px;font-weight:800;min-height:64px">${x.ko}</button>`).join("");
  root().innerHTML=`<div class="qbox gbox" style="max-width:480px"><div class="gstat"><span>${k.round+1} / ${k.total} 판</span><span class="gsc"><small>맞힌 짝</small><b>${k.pairs}</b></span><button class="pill sm" data-act="gquit" aria-label="게임 나가기">나가기</button></div>
  <p class="sub" style="text-align:center">${k.sel?"같은 소리를 오른쪽에서 고릅니다":"왼쪽 글자를 눌러 보세요 (소리가 나요)"}</p>
  <div class="gcols"><div class="gcol">${L}</div><div class="gcol">${R}</div></div>
  <div class="qbtns"><button class="pill" data-act="gquit">그만하기</button></div></div>`;
}
/* 나가기를 누르면 진행 중이던 판을 끊어서, 뒤늦게 화면이 다시 그려지지 않게 합니다 */
document.addEventListener("click",e=>{ if(e.target.closest('[data-act="gquit"]')) KG=null; },true);
function krPick(side,id){
  const k=KG; if(!k||k.busy||k.done.has(id)) return;
  if(side==="l"){ k.sel=id; try{ say(id); }catch(e){} krRender(); return; }
  if(!k.sel){ toast("먼저 왼쪽 글자를 눌러 보세요"); return; }
  if(k.sel===id){ k.done.add(id); k.pairs++; k.sel=null; try{ sfx("ok"); }catch(e){} krRender();
    if(k.done.size===k.cur.length){ k.busy=true; const kk=k; setTimeout(()=>{ if(KG!==kk) return; kk.round++; kk.round>=kk.total?krEnd():krRound(); },700); } }
  else { k.miss++; k.bad=id; k.busy=true; try{ sfx("ng"); }catch(e){} krRender(); const kk=k; setTimeout(()=>{ if(KG!==kk) return; kk.bad=null; kk.sel=null; kk.busy=false; krRender(); },600); }
}
function krEnd(){
  const k=KG; KG=null; try{ stopG(); questInc("gm"); questCheck(); }catch(e){}
  const msg=k.miss===0?"한 번도 안 틀렸어요! 대단해요":k.miss<=3?"아주 잘했어요":"괜찮습니다, 한 번 더 하면 더 잘 맞춰요";
  root().innerHTML=`<div class="qbox gbox gres" style="max-width:480px"><div class="gres-top"><div class="score">${k.pairs}쌍</div><div class="rank">${msg}</div><div class="sub gres-note">틀린 횟수 ${k.miss}번</div></div>
  <div class="gres-acts"><button class="pill on" data-act="gstart" data-g="kmatch">한 번 더</button><button class="pill" data-act="again">처음으로</button></div></div>`;
}
/* 처음 오는 왕초보용 설명: 히라가나·가타카나가 뭔지부터 알려 줘요 */
function renderIntro(k){
  const row=(n,t,s)=>`<div class="kint"><i>${n}</i><div><b>${t}</b><span>${s}</span></div></div>`;
  root().innerHTML=`<div class="kana"><div class="kchead"><button class="back" data-kana="gohome">${ic("back")}홈으로</button></div>
  <h2>일본어 글자, 딱 3가지만</h2><div class="sub">처음이어도 괜찮아요. 천천히 해요.</div>
  <div class="kints">${row(1,"글자는 소리 하나씩","あ = 아, い = 이. 한글의 ㄱㄴㄷ처럼 '소리 글자'예요.")}
  ${row(2,"히라가나부터","동글동글한 기본 글자 46개. 가타카나는 그다음에 해요.")}
  ${row(3,"하루 한 줄이면 충분","5글자씩 카드로 보고, 듣고, 따라 써요. 나가도 이어서 할 수 있어요.")}</div>
  <details class="kdet" style="margin-top:14px"><summary>글자 종류가 더 궁금해요</summary><div style="padding:0 0 10px;font-size:14px;line-height:1.7"><b>히라가나</b> あ い う — 일본어의 기본 글자<br><b>가타카나</b> ア イ ウ — 외국어·외래어를 적을 때<br><b>한자</b> 日 本 語 — 뜻을 가진 글자<br><span style="color:var(--sub)">あ い う え お(아 이 우 에 오)가 모음이고, か き く け こ처럼 자음이 붙어 한 줄씩 늘어나요.</span></div></details>
  <div class="kbtns"><button class="cta kgo" data-kana="introgo" data-k="${k?"k":"h"}" style="--k1:var(--accent);--k2:var(--accent-dk)">시작하기</button></div></div>`;
  window.scrollTo(0,0);
}
const introSeen=()=>{ try{ return !!localStorage.getItem("jp-kana-intro"); }catch(e){ return true; } };
function learn(k){ k=!!k; K={tab:k?"k":"h"}; setView("quiz"); document.body.classList.add("kanamode");
  if(!introSeen()&&!Object.keys(done().done||{}).length){ renderIntro(k); return; }
  const d=done(), cu=curOf(d,k); /* 중간에 나갔으면 그 글자부터 이어서 */
  if(cu&&LESSONS[cu.i]&&!d.done[key(LESSONS[cu.i],k)]&&(cu.c>0||cu.i>0)){ try{ toast("지난번에 하던 곳부터 이어서 해요"); }catch(e){} startCards(LESSONS[cu.i],k,cu.c); return; }
  const nl=nextLesson(k)||LESSONS[0]; startCards(nl,k); }
function open(tab){ K={tab:(typeof tab==="string"&&tab)||K.tab||"h"}; setView("quiz"); document.body.classList.add("kanamode"); renderHome(); window.scrollTo(0,0); }
document.addEventListener("click",e=>{
  const b=e.target.closest("[data-kana]"); if(!b) return; const a=b.dataset.kana;
  if(a!=="open"&&a!=="learn"&&!root().contains(b)) return;
  const L=LESSONS[+b.dataset.i];
  if(a==="open") open();
  else if(a==="learn") learn(b.dataset.k==="k");
  else if(a==="kgo") kgame(b.dataset.m);
  else if(a==="kpick") krPick(b.dataset.side,b.dataset.id);
  else if(a==="intro") renderIntro(K.tab==="k");
  else if(a==="introgo"){ try{ localStorage.setItem("jp-kana-intro","1"); }catch(e){} learn(b.dataset.k==="k"); }
  else if(a==="cards") startCards(L,K.tab==="k");
  else if(a==="csay"&&C) say(C.chars[C.i][0]);
  else if(a==="wsay1") say(b.dataset.t);
  else if(a==="cnext"&&C){ if(!C.step&&canTrace(C.chars[C.i][0])){ C.step=1; } else { C.step=0; C.i++; } renderCard(); }
  else if(a==="ctskip"&&C){ if(C.i+1>=C.chars.length) cFinish(); else { C.step=0; C.i++; renderCard(); } }
  else if(a==="ctoff"&&C){ try{ localStorage.setItem("jp-ktrace","0"); }catch(e){} toast("따라쓰기를 껐어요. 카드 화면에서 다시 켤 수 있어요"); if(C.i+1>=C.chars.length) cFinish(); else { C.step=0; C.i++; renderCard(); } }
  else if(a==="ctron"&&C){ try{ localStorage.setItem("jp-ktrace","1"); }catch(e){} C.step=0; renderCard(); }
  else if(a==="cprev"&&C&&(C.i||C.step)){ if(C.step) C.step=0; else { C.i--; C.step=0; } renderCard(); }
  else if(a==="cdone"&&C){ cFinish(); }
  else if(a==="rquiz"&&C){ K={tab:C.k?"k":"h"}; startLesson(C.L,C.k,6); window.scrollTo(0,0); }
  else if(a==="rnext"&&C){ startCards(LESSONS[C.L.i+1],C.k); }
  else if(a==="home"){ K={tab:K.tab||"h"}; renderHome(); window.scrollTo(0,0); }
  else if(a==="exit"){ inq(false); setView("quiz"); }
  else if(a==="dk") renderDakuten(K.tab==="k");
  else if(a==="yo") renderYoon(K.tab==="k");
  else if(a==="dkdone"){ const kk=K.tab==="k"; markDone([10,11,12,13,14],kk); try{ toast("탁음·반탁음 완료! 잘했어요"); }catch(e){} K={tab:kk?"k":"h"}; renderHome(); window.scrollTo(0,0); }
  else if(a==="yodone"){ const kk=K.tab==="k"; markDone([15,16,17],kk); try{ toast("요음 완료! 잘했어요"); }catch(e){} K={tab:kk?"k":"h"}; renderHome(); window.scrollTo(0,0); }
  else if(a==="gohome"){ inq(false); setView("home"); window.scrollTo(0,0); }
  else if(a==="tab"){ K={tab:b.dataset.t}; renderHome(); }
  else if(a==="say") say(b.dataset.t);
  else if(a==="confuse"){ renderConfuse(); window.scrollTo(0,0); }
  else if(a==="lesson"){ K={...K}; renderLesson(L,K.tab==="k"); window.scrollTo(0,0); }
  else if(a==="write"){ const k=K.tab==="k"; startWrite(lessonChars(L,k).map(([c,r,ko])=>({t:c,sub:ko+" · "+r})),"글자 따라 쓰기 · "+lessonLabel(L,k),{i:L.i,k}); }
  else if(a==="writew"){ const k=K.tab==="k"; startWrite(lessonWords(L,k).filter(x=>x.w.length<=5).map(x=>({t:x.w,sub:x.m})),"단어 따라 쓰기 · "+lessonLabel(L,k),{i:L.i,k}); }
  else if(a==="writeall"){ const k=K.tab==="k"; startWrite(H.map(([c,r,ko])=>({t:k?toK(c):c,sub:ko+" · "+r})),(k?"가타카나":"히라가나")+" 따라 쓰기",{}); }
  else if(a==="wback") wBack();
  else if(a==="wnext") wNav(1);
  else if(a==="wprev") wNav(-1);
  else if(a==="wsay"&&W) say(W.items[W.i].t);
  else if(a==="wanim") wAnimate();
  else if(a==="wundo"&&W){ W.strokes.pop(); W.redraw&&W.redraw(); }
  else if(a==="wclear"&&W){ W.strokes=[]; W.redraw&&W.redraw(); }
  else if(a==="wguide"&&W){ W.guide=!W.guide; const keep=W.strokes; renderWrite(); W.strokes=keep; W.redraw&&W.redraw(); }
  else if(a==="start"){ startLesson(L,K.tab==="k"); window.scrollTo(0,0); }
  else if(a==="final"){ startFinal(K.tab==="k"); window.scrollTo(0,0); }
  else if(a==="ans"){ if(!K.qs||K.sel!==null) return; K.sel=+b.dataset.i; const q=K.qs[K.i]; if(q.opts[K.sel]===q.ans) K.score++; renderQ(); }
  else if(a==="next"){ K.i++; K.sel=null; renderQ(); window.scrollTo(0,0); }
  else if(a==="replay") say(K.qs[K.i].say);
  else if(a==="again"){ if(K.lessonI!=null) startLesson(LESSONS[K.lessonI],K.k); else startFinal(K.k); window.scrollTo(0,0); }
});
function openLesson(i,k){ K={tab:k?"k":"h"}; setView("quiz"); document.body.classList.add("kanamode"); renderLesson(LESSONS[i],k); window.scrollTo(0,0); }
function kcheck(){ const k=K.tab==="k"||(!done().done["h0"]&&!!done().done["k0"]); const d=done().done; let L=null; LESSONS.slice(0,CORE).forEach(x=>{ if(d[key(x,k)]) L=x; }); if(!L) L=LESSONS[0]; K={tab:k?"k":"h"}; startLesson(L,k,6); window.scrollTo(0,0); }
window.KANA={open,openLesson,learn,kgame,check:kcheck};
})();
