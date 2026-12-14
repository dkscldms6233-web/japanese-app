/* "다음 할 일" 안내 + 오늘의 코스(3칸)
 * - 처음 배우는 사람이 "지금 뭘 해야 하지?" 하고 멈추지 않도록, 앱이 다음 한 가지를 정해 큰 버튼으로 보여 줍니다.
 * - 오늘의 코스 3칸: ① 새로 배우기(글자 한 행 또는 단어 한 단계) ② 확인하기(복습·퀴즈) ③ 오늘의 문장 읽기. 날짜가 바뀌면 처음부터.
 * - 기록 키: jp-course {d:날짜, learn, practice, sentence}
 */
(function(){
const A=()=>window.APP, E=s=>A().E?A().E(s):String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const get=(k,d)=>A().LS.get(k,d), set=(k,v)=>A().LS.set(k,v);
const course=()=>{ const c=get("jp-course",null), t=A().today(); return c&&c.d===t?c:{d:t,learn:0,practice:0,sentence:0}; };
function mark(kind){ try{ const c=course(); if(!(kind in c)) return; c[kind]=(c[kind]||0)+1; set("jp-course",c); }catch(e){} }
const kdone=()=>(get("jp-kana",{done:{}}).done)||{};
const kcount=ch=>{ const d=kdone(); return Math.min(15,Object.keys(d).filter(k=>k[0]===ch&&d[k]&&+k.slice(1)<15).length); };
const kanaPhase=()=>{ const beg=!!A().prefs().beginner, started=Object.keys(kdone()).length>0; return (beg||started)&&(kcount("h")<15||kcount("k")<15); };

/* 새로 배우기 */
function learnT(){
  const h=kcount("h"), k=kcount("k"), d=kdone(), beg=!!A().prefs().beginner, started=Object.keys(d).length>0;
  if((beg||started)&&h<15) return {kind:"kana",k:"h",icon:"あ",title:h?"히라가나 이어서 배우기":"히라가나 배우기",sub:`${h} / 15 · 한 번에 한 행씩, 5글자만`};
  if((beg||started)&&k<15) return {kind:"kana",k:"k",icon:"ア",title:k?"가타카나 이어서 배우기":"가타카나 배우기",sub:`${k} / 15 · 외래어에 많이 써요`};
  const n=window.PATH&&PATH.nextNode&&PATH.nextNode();
  if(n) return {kind:"word",id:n.id,icon:"語",title:`${n.L} 단어 · ${n.label}`,sub:"20개를 카드로 보고 퀴즈로 확인해요"};
  return {kind:"quiz",icon:"問",title:"퀴즈로 실력 쌓기",sub:"배운 단어를 가볍게 풀어 봐요"};
}
/* 확인하기: 복습할 단어가 있으면 복습, 글자 단계면 방금 배운 글자 퀴즈, 아니면 퀴즈 */
function practiceT(){
  const due=window.PATH&&PATH.due?PATH.due():0;
  if(due>0) return {kind:"review",icon:"復",title:`복습 ${Math.min(due,10)}개`,sub:"잊기 전에 한 번 더 봐요"};
  if(kanaPhase()&&window.KANA&&KANA.check) return {kind:"kcheck",icon:"✓",title:"배운 글자 확인하기",sub:"6문제, 1분이면 끝나요"};
  return {kind:"quiz",icon:"問",title:"퀴즈로 확인하기",sub:"배운 걸 가볍게 풀어 봐요"};
}
const sentT=()=>({kind:"sentence",icon:"文",title:"오늘의 문장 읽기",sub:"한 문장만 소리 내어 읽어 봐요"});
/* 글자 단계에서는 3번째 칸이 "한 행 더"(글자 두 행 배우기), 그 뒤에는 "오늘의 문장" */
function slots(){ const c=course(), kp=kanaPhase(); return [{key:"learn",label:"배우기",done:c.learn>0,t:learnT()},{key:"practice",label:"확인하기",done:c.practice>0,t:practiceT()},kp?{key:"sentence",label:"한 행 더",done:c.learn>1,t:{...learnT(),title:"한 행 더 배우기",sub:"오늘 두 행이면 아주 잘한 거예요"}}:{key:"sentence",label:"오늘의 문장",done:c.sentence>0,t:sentT()}]; }
function get_(){ const S=slots(), nx=S.find(x=>!x.done); return nx?{...nx.t,slot:nx.key,all:false}:{...S[0].t,slot:"learn",all:true,title:"더 공부하기: "+S[0].t.title}; }
function run(t){
  t=t||get_(); const k=t.kind;
  try{
    if(k==="kana"){ window.KANA.learn(t.k==="k"); }
    else if(k==="word"){ PATH.startNode(t.id); }
    else if(k==="review"){ PATH.review(); }
    else if(k==="kcheck"){ KANA.check(); }
    else if(k==="sentence"){ A().setView("today"); }
    else { A().setView("quiz"); }
  }catch(e){ try{ A().setView("quiz"); }catch(x){} }
  window.scrollTo(0,0);
}
function homeHtml(lvp){
  const S=slots(), nx=get_(), dn=S.filter(x=>x.done).length, all=dn===3;
  const steps=kanaPhase()?(()=>{ const h=kcount("h"),k=kcount("k"); const st=[["히라가나",h,15],["가타카나",k,15],["단어",0,1],["퀴즈",0,1]]; const cur=h<15?0:k<15?1:2;
    return `<div class="nxr" aria-label="공부 순서"><em class="nxrl">전체 코스</em>${st.map((x,i)=>`<span class="${i<cur||(i<2&&x[1]>=x[2])?"dn":i===cur?"now":""}"><i>${i<cur?"✓":i+1}</i>${x[0]}</span>`).join("")}</div>`; })():"";
  const due=window.PATH&&PATH.due?PATH.due():0, kp=kanaPhase();
  const say=all?"코스 끝! 정말 잘했어요":dn===2?"마지막 한 칸이에요, 거의 다 왔어요!":dn===1?"벌써 한 칸 했어요! 하나만 더 해 볼까요?":kp?"한 행, 다섯 글자만 해요. 금방 끝나요!":(due>0&&nx.kind!=="review")?(due>10?"복습할 단어가 기다리고 있어요":`복습할 단어 ${due}개가 기다리고 있어요`):"딱 10분만, 같이 해 봐요!";
  const cur=S.findIndex(x=>!x.done);
  const path=S.map((x,i)=>`${i?`<span class="nxln${S[i-1].done?" dn":""}"></span>`:""}<button type="button" class="nxn${x.done?" dn":i===cur?" now":""}" data-nxt="${x.key}"><i>${x.done?"✓":i+1}</i><span>${x.label}</span></button>`).join("");
  /* 크리스마스 홈 장식(12/18~25): 소나무 화환·네온 전구·쌓인 눈은 학습 카드 안에, 떨어지는 눈은 홈 화면에서만 */
  const XMAS_DECO=(()=>{ const cs=["#ff3d6e","#ffe14d","#3dffa8","#3dc8ff","#c86bff"]; let lv="",bu="",sn="";
    for(let i=0;i<26;i++){ const x=i*15.5, y=12+Math.sin(i*.5)*6; lv+=`<g transform="translate(${x} ${y}) rotate(${(i%2?-1:1)*(25+(i*7)%20)})"><path d="M0 0C6-3 14-3 20 0 14 3 6 3 0 0z" fill="${i%3?"#1f7a45":"#2f9e5b"}"/></g>`; }
    for(let i=0;i<8;i++){ const x=24+i*52, y=14+Math.sin(x/15.5*.5)*6; lv+=`<circle cx="${x}" cy="${y+3}" r="4" fill="#e5484d"/>`; }
    for(let i=0;i<7;i++){ const x=40+i*52+(i%2?8:0), y=16+Math.sin(x/15.5*.5)*6, c=cs[i%5]; bu+=`<line x1="${x}" y1="${y}" x2="${x}" y2="${y+10}" stroke="#0a1226"/><circle cx="${x}" cy="${y+16}" r="10" fill="${c}" opacity=".4" filter="url(#xbl)"/><circle cx="${x}" cy="${y+16}" r="5" fill="${c}"/><circle cx="${x}" cy="${y+16}" r="2" fill="#fff"/>`; }
    for(let i=0;i<30;i++){ const sz=2+(i*7%5), du=8+(i*5%9), de=-(i*3%14); sn+=`<i style="left:${(i*37)%100}%;width:${sz}px;height:${sz}px;animation-duration:${du}s;animation-delay:${de}s"></i>`; }
    return `<span class="xmd" aria-hidden="true"><svg viewBox="0 0 390 64" preserveAspectRatio="none"><defs><filter id="xbl" x="-100%" y="-100%" width="300%" height="300%"><feGaussianBlur stdDeviation="4"/></filter></defs>${lv}${bu}</svg></span><span class="xms" aria-hidden="true"><svg viewBox="0 0 390 18" preserveAspectRatio="none"><path d="M0 18V10Q30 2 60 10T120 10T180 8T240 10T300 8T360 10T390 8V18z"/></svg></span><span class="xsn" aria-hidden="true">${sn}</span>`; })();
  /* 새해 홈 장식(12/29~1/7): 해돋이 하늘 카드 + 후지산 + 붉은 해 + 금빛 매듭 줄. 떨어지는 매화 꽃잎은 홈 화면에서만 */
  const NY_DECO=(()=>{ let kn="",sp=""; 
    for(let i=0;i<9;i++){ const x=20+i*43.7; kn+=`<circle cx="${x}" cy="11" r="4.5" fill="#f2c14e"/><circle cx="${x}" cy="11" r="2" fill="#fff3c4"/><path d="M${x} 15v${6+(i%3)*3}" stroke="#f2c14e" stroke-width="1.2"/><circle cx="${x}" cy="${26+(i%3)*3}" r="5.5" fill="#d93a3f"/><circle cx="${x-1.6}" cy="${24.5+(i%3)*3}" r="1.6" fill="#ff9a8a"/>`; }
    for(let i=0;i<10;i++) sp+=`<b style="left:${(i*29+8)%92}%;top:${14+(i*37)%52}%;animation-delay:${-(i*7%9)/3}s"></b>`;
    return `<span class="nyd" aria-hidden="true"><svg viewBox="0 0 390 40" preserveAspectRatio="none"><path d="M0 11H390" stroke="#d93a3f" stroke-width="3"/><path d="M0 11H390" stroke="#fff" stroke-width="1" stroke-dasharray="6 6"/>${kn}</svg></span><span class="nys" aria-hidden="true"><svg viewBox="0 0 390 70" preserveAspectRatio="none"><circle cx="300" cy="50" r="26" fill="#ff5a3d"/><circle cx="300" cy="50" r="36" fill="#ff5a3d" opacity=".25"/><path d="M0 70V58L70 40l40 12 50-24 60 30 40-14 60 36 70-16 70 18V70z" fill="#2c3f7a"/><path d="M110 70L170 24l60 46z" fill="#3a519a"/><path d="M150 40L170 24l20 16-10-4-10 5-10-4z" fill="#fff"/><path d="M0 70V62Q60 52 120 62T240 62T390 60V70z" fill="#fff" opacity=".92"/></svg></span><span class="nsp" aria-hidden="true">${sp}</span>`; })();
  /* 시험 일주일 전부터 매일 다른 응원 한마디 (시험 다음 날에는 수고했다는 말) */
  const CHEER={7:"시험이 일주일 남았어요. 지금까지 쌓아 온 것도 이미 꽤 많아요 ㅎㅎ 틀렸던 단어부터 가볍게 훑어봐요.",6:"6일 남았어요. 새로운 걸 욱여넣기보다, 아는 걸 확실히 하는 게 점수로 이어져요. 오늘도 한 걸음씩!",5:"5일 남았어요. 문법에서 헷갈렸던 것만 골라 다시 봐요. 하루치만 해도 충분해요.",4:"4일 남았어요. 듣기도 하루 10분만 귀를 열어 줘요. 잘 안 들려도 괜찮아요, 귀는 금방 익숙해져요.",3:"3일 남았어요. 이제 모의시험 한 번으로 시간 배분을 느껴 봐요. 점수보다 흐름을 익히는 게 중요해요.",2:"2일 남았어요. 밤새우지 말고 푹 자요. 잠도 공부예요. 컨디션이 실력만큼 중요하거든요.",1:"내일이 시험이에요. 가볍게 복습만 하고 일찍 쉬어요. 준비물(수험표, 신분증)도 꼭 챙기고요!",0:"오늘이 시험날이에요! 여기까지 온 것만으로도 정말 대단해요. 아는 만큼만 차분히 풀면 돼요. 응원하고 있어요."};
  const di=(window.PLUS&&PLUS.ddayInfo&&PLUS.ddayInfo()); let ck="";
  try{ if(di&&((di.d>=0&&di.d<=7)||di.d===-1)&&localStorage.getItem("jp-cheerx")!==A().today()){ const msg=di.d===-1?"시험 보느라 정말 수고했어요. 푹 쉬어요. 결과가 어떻든 여기까지 해낸 건 그대로 남아요 ㅎㅎ":CHEER[di.d];
    const nowT=new Date(), hh=nowT.getHours(), tm=(hh<12?"오전 ":"오후 ")+(hh%12||12)+":"+String(nowT.getMinutes()).padStart(2,"0");
    ck=`<section class="nxcheer msg" aria-label="응원 메시지"><div class="nxmh"><img class="nxav" src="icon-192.png?v=10" alt="" width="40" height="40"><div class="nxwho"><b>술술 일본어</b><small>${di.d===-1?"시험 끝!":`시험 ${di.d===0?"D-DAY":"D-"+di.d} · 응원 도착!`}</small></div><span class="nxtm">${tm}</span><button type="button" data-ckx aria-label="오늘은 닫기">×</button></div><div class="nxtyp" aria-hidden="true"><i></i><i></i><i></i></div><div class="nxbub"><p>${E(msg)}</p></div></section>`; } }catch(e){}
  const evid=(window.DIAEV&&DIAEV.id&&DIAEV.id())||"", xm=evid==="xmas", ny=evid==="newyear";
  return `${ck}<section class="h2next${all?" all":""}${xm?" xm":""}${ny?" ny":""}">
   <div class="nxsay"><img src="img/coach.png?v=5" alt="" width="30" height="30"><span>${E(say)}</span></div>
   <div class="nxcard">${xm?XMAS_DECO:ny?NY_DECO:""}<div class="nxhd"><small>${all?"오늘 학습 끝!":"오늘의 학습"}</small>${(()=>{ const my=(A().prefs().myLevels||[]), LB={N5:"입문",N4:"초급",N3:"중급",N2:"중상급",N1:"상급"}; const t=my.length===1?my[0]+" · "+LB[my[0]]:my.length?[...my].sort().reverse().join("·"):"전체 급수"; return `<button type="button" class="nxlvp" data-lvpop aria-expanded="${!!lvp}" aria-label="급수 바꾸기">${t}<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 10l5 5 5-5"/></svg></button>`; })()}</div>
    ${lvp?(()=>{ const my=(A().prefs().myLevels||[]), LB={N5:"입문",N4:"초급",N3:"중급",N2:"중상급",N1:"상급"};
      return `<div class="nxseg" role="group" aria-label="공부할 급수">${["N5","N4","N3","N2","N1"].map(l=>`<button type="button" data-lvone="${l}" class="${my.includes(l)?"on":""}" aria-pressed="${my.includes(l)}"><b>${l}</b><small>${LB[l]}</small></button>`).join("")}</div>`; })():""}
    <div class="nxm"><div class="nxring" role="img" aria-label="오늘 목표 ${dn}/3"><svg viewBox="0 0 64 64" aria-hidden="true"><circle class="rt" cx="32" cy="32" r="26"/><circle class="rf" cx="32" cy="32" r="26" stroke-dasharray="${(163.36*dn/3).toFixed(1)} 163.4" transform="rotate(-90 32 32)"/></svg><b>${Math.round(dn/3*100)}%</b></div><div class="nxtx"><h3>${E(all?"정말 잘했어요!":nx.title)}</h3><p>${E(all?"더 하고 싶으면 이어서 해요":nx.sub)}</p></div></div>
    <button type="button" class="nxgo" data-nxt="go">${all?"더 해 볼까요?":dn>0?"이어서 하기":"시작하기"}</button>
    <div class="nxst" aria-label="오늘의 코스 ${dn}/3">${S.map((x,i)=>`<button type="button" class="nxsc${x.done?" dn":i===cur?" now":""}" data-nxt="${x.key}"><i>${x.done?"✓":i+1}</i>${x.label}</button>`).join("")}</div></div>
${steps}</section>`;
}
/* 끝 화면용 큰 버튼 */
function btnHtml(sec){ const n=get_(); return `<button type="button" class="cta${sec?" sec":""}" data-nxt="go">${E(n.all?"더 공부하기":"다음: "+n.title)} ›</button>`; }
document.addEventListener("click",e=>{ const b=e.target.closest&&e.target.closest("[data-nxt]"); if(!b) return; e.preventDefault();
  const v=b.dataset.nxt; if(v==="go") return run();
  const S=slots(), s=S.find(x=>x.key===v); if(s) run(s.t); },false);
window.NEXT={mark,get:get_,run,homeHtml,btnHtml,course,kanaPhase};
})();
document.addEventListener("click",e=>{ const x=e.target.closest&&e.target.closest("[data-ckx]"); if(!x) return; try{ localStorage.setItem("jp-cheerx",(window.APP&&APP.today())||""); }catch(err){} const s=x.closest(".nxcheer"); if(s) s.remove(); });
