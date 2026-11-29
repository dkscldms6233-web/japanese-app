#!/usr/bin/env node
/* 문제·지문·청해·뉴스의 급수 검사기
 * 방법: kuromoji로 문장을 단어로 쪼개고, 기준 단어 목록(vocab-*.csv)과 기준 한자 목록(kanji-slim.json)에서 급수를 찾아
 *       그 항목의 급수보다 어려운 단어·한자가 얼마나 들어 있는지 셉니다.
 * 사용: node tools/level-lint/item-lint.js        (결과: 화면 + tools/level-data/item-report.json)
 * 설치: cd tools/level-lint && npm install        (kuromoji) */
const fs=require("fs"),path=require("path"),vm=require("vm");
const root=path.join(__dirname,"..","..");
const D=path.join(root,"tools","level-data");
const kuromoji=require(path.join(__dirname,"node_modules","kuromoji"));
const ORDER={N5:5,N4:4,N3:3,N2:2,N1:1}, HARD=lv=>6-ORDER[lv];   // 숫자가 클수록 어려움
/* 기준 단어: 표기 → 가장 쉬운 급수 */
const csv=t=>{ const rows=[]; let cur=[],f="",q=false; for(let i=0;i<t.length;i++){ const c=t[i]; if(q){ if(c=='"'){ if(t[i+1]=='"'){ f+='"'; i++; } else q=false; } else f+=c; } else if(c=='"') q=true; else if(c==","){ cur.push(f); f=""; } else if(c=="\n"){ cur.push(f); rows.push(cur); cur=[]; f=""; } else if(c!="\r") f+=c; } if(f||cur.length){ cur.push(f); rows.push(cur); } return rows; };
const VOC=new Map(), VOCY=new Map();
["n1","n2","n3","n4","n5"].forEach(n=>{ const lv=n.toUpperCase(); csv(fs.readFileSync(path.join(D,`vocab-${n}.csv`),"utf8")).slice(1).forEach(r=>{ const [e,y]=r; if(!e) return; if(!VOC.has(e)||ORDER[lv]>ORDER[VOC.get(e)]) VOC.set(e,lv); if(y&&(!VOCY.has(y)||ORDER[lv]>ORDER[VOCY.get(y)])) VOCY.set(y,lv); }); });
const KJ=JSON.parse(fs.readFileSync(path.join(D,"kanji-slim.json"),"utf8"));   // 한자 -> [jlpt_new, 학년, 빈도]
const KLV=c=>{ const v=KJ[c]; return v&&v[0]?"N"+v[0]:null; };
const isK=c=>/[一-鿿々]/.test(c);
/* 데이터 읽기 */
const ctx={window:{}}; vm.createContext(ctx);
fs.readdirSync(root).filter(f=>/^(jlpt-.*|articles|daily|grammar|funny|quotes)\.js$/.test(f)&&!/audio|scenes|relevel/.test(f)).sort().forEach(f=>{ try{ vm.runInContext(fs.readFileSync(path.join(root,f),"utf8"),ctx); }catch(e){} });
const W=ctx.window, plain=s=>String(s==null?"":s).replace(/\[[^\]]*\]/g,"");
const items=[];
const push=(bank,lv,text,id,ref)=>{ if(lv&&ORDER[lv]&&text&&String(text).trim()) items.push({bank,lv,text:plain(text),id,ref}); };
(W.JLPT_CTX||[]).forEach(x=>push("문맥규정",x.lv,x.q+" "+x.o[0],x.q,"ctx"));
(W.JLPT_GRAM||[]).forEach(x=>push("문법형식",x.lv,x.q.replace(/＿＿|★/g,"")+" "+(x.o||[]).join(" "),x.q,"gram"));
(W.JLPT_SYN||[]).forEach(x=>push("유의표현",x.lv,x.s+" "+(x.o||[]).join(" "),x.s,"syn"));
(W.JLPT_LISTEN||[]).forEach(d=>push("청해",d.lv,(d.lines||[]).map(l=>l[1]).join(" ")+" "+(d.situ||""),(d.lines&&d.lines[0]?d.lines[0][1]:d.situ||""),"listen"));
(W.JLPT_RDG||[]).forEach(p=>push("독해",p.lv,p.text||(p.doc||[]).join(" ")||(p.texts||[]).join(" "),String(p.text||(p.doc||[""])[0]||(p.texts||[""])[0]).slice(0,60),"rdg"));
[].concat(W.DAILY_ARTICLES||[],W.ARTICLES||[]).forEach(a=>push("뉴스·기사",a.lv,(a.body||[]).map(b=>b.ja||b).join(" "),a.id||a.title));
/* 기준 목록이 잘못 매긴 기초 단어는 N5로 봅니다(예: 日本·月·週) */
const FIX={日本:"N5",月:"N5",週:"N5",今回:"N4",日本語:"N5",日:"N5",年:"N5"}; Object.keys(FIX).forEach(k=>VOC.set(k,FIX[k]));
/* 문법 급수 점검(한 방향): 급수보다 어려운 문형이 문장에 들어 있으면 의심해요. 확실하게 그 급수 이상인 대표 문형만 넣었어요.
 * 문법 급수 기준 목록은 공개 자료가 없어서 흔히 쓰는 급수 배치를 따랐어요(확인 필요). 문법 문제(문법 형식)는 문형이 곧 정답이라 검사하지 않아요. */
const GR=[
["N3",/ことになっている|ようにしている|(?:する|した|ない)ばかり|ばかりか|はずだ|はずが|わけだ|わけがない|わけではない|ものの|にもかかわらず|にしたがって|につれて|に対して|によって|について(?!の)|ところだ|おかげで|せいで|ために|ように|てしまう|そうだ|らしい|みたいだ|ことがある/],
["N2",/にかかわらず|わりに|ざるを得ない|ないではいられない|からには|ばかりに|にあたって|に際して|をはじめ|をめぐって|に基づいて|にわたって|において|にとって|ものだから|ことから|だけあって|てならない|に違いない|かねない|かねる|うちに|ついでに|くせに|とともに|にしては|といっても/],
["N1",/をもって|とあって|といえども|を余儀なく|にもまして|ならでは|ずにはいられない|をものともせず|べく|ゆえ|のみならず|ともなると|を禁じ得ない|に至っては|極まりない|まじき|ごとき|いかんによらず|にあっては|てやまない|とばかりに/]];
const known=new Set(["ある","いる","する","なる","できる","行く","来る","言う","見る","思う","これ","それ","あれ","ここ","そこ","私","あなた","人","事","物","の","こと","もの"]);
kuromoji.builder({dicPath:path.join(__dirname,"node_modules","kuromoji","dict")}).build((err,tk)=>{
  if(err){ console.error(err); process.exit(1); }
  const res=[]; const agg={};
  items.forEach(it=>{
    const toks=tk.tokenize(it.text).filter(t=>["名詞","動詞","形容詞","副詞","形容動詞"].includes(t.pos)&&!["非自立","代名詞","数","接尾"].includes(t.pos_detail_1)&&t.word_type==="KNOWN"?true:["名詞","動詞","形容詞","副詞"].includes(t.pos)&&!["非自立","代名詞","数","接尾"].includes(t.pos_detail_1));
    const evalAt=lvx=>{ let n=0,hard=0,over2=0; const bad=[]; const maxW=HARD(lvx);
      toks.forEach(t=>{ const b=t.basic_form&&t.basic_form!=="*"?t.basic_form:t.surface_form; if(known.has(b)) return; if(/^[ぁ-ゖー]+$/.test(b)&&b.length<=2) return; let lv=VOC.get(b)||VOC.get(t.surface_form); if(!lv) return; if(/^[ぁ-ゖー]+$/.test(b)&&!VOC.has(b)) return; n++; const h=HARD(lv); if(h>maxW){ hard++; if(h-maxW>=2) over2++; bad.push(b+"("+lv+")"); } });
      let kn=0,kh=0; const kbad=[]; for(const c of it.text){ if(!isK(c)) continue; const kl=KLV(c); if(!kl) continue; kn++; if(HARD(kl)>maxW){ kh++; kbad.push(c+"("+kl+")"); } }
      const wr=n?hard/n:0, kr=kn?kh/kn:0;
      /* N5·N4 문제는 후리가나를 달아서 내므로 한자 급수는 따지지 않고, 단어 급수만 봐요 */
      let gflag=false; if(it.ref&&it.ref!=="gram"){ for(const [gl,re] of GR){ if(ORDER[gl]<ORDER[lvx]&&re.test(it.text)&&gl!=="N3"){ gflag=true; break; } if(gl==="N3"&&(lvx==="N5")&&/ばかり|わけ|はず|ものの|にもかかわらず|につれて|に対して|ところだ|せいで/.test(it.text)){ gflag=true; break; } } }
      const flag=(n>=4&&wr>=.25)||over2>=2||gflag;
      return {n,hard,over2,bad,kn,kh,kbad,wr,kr,flag}; };
    const e=evalAt(it.lv); const {n,hard,over2,bad,kn,kh,kbad,wr,flag}=e;
    let sug=null; if(flag&&it.ref){ for(const L of ["N4","N3","N2","N1"]){ if(ORDER[L]<ORDER[it.lv]&&!evalAt(L).flag){ sug=L; break; } } if(!sug) sug="N1"; }
    res.push({bank:it.bank,ref:it.ref,lv:it.lv,sug,id:it.id,words:n,harderWords:hard,wordRate:+wr.toFixed(2),kanji:kn,harderKanji:kh,flag,bad:[...new Set(bad)].slice(0,8),kbad:[...new Set(kbad)].slice(0,8)});
    const k=it.bank+"|"+it.lv; const a=agg[k]||(agg[k]={n:0,flag:0,sum:0,w:0}); a.n++; if(flag) a.flag++; if(n>=3){ a.sum+=wr; a.w++; }
  });
  console.log("검사한 항목:",items.length);
  const banks=[...new Set(items.map(i=>i.bank))];
  console.log("\n영역 × 급수 : 의심 항목 / 전체 (의심 = 그 급수보다 어려운 단어·한자가 많은 항목)");
  banks.forEach(b=>{ console.log(b.padEnd(8)+" "+["N5","N4","N3","N2","N1"].map(l=>{ const a=agg[b+"|"+l]; return a?`${l} ${a.flag}/${a.n}(평균 ${a.w?Math.round(a.sum/a.w*100):0}%)`:`${l} -`; }).join("  ")); });
  fs.writeFileSync(path.join(D,"item-report.json"),JSON.stringify(res));
  const need=res.filter(r=>r.ref&&r.flag&&r.sug&&r.sug!==r.lv); console.log("\n급수를 올려야 할 문제·지문:",need.length,"개"); if(process.argv.includes("--check")&&need.length) process.exit(1);
  const worst=res.filter(r=>r.flag).sort((a,b)=>b.wordRate-a.wordRate).slice(0,12);
  console.log("\n가장 심한 항목 12개:"); worst.forEach(r=>console.log(`[${r.bank} ${r.lv}] ${String(r.id).slice(0,26)} → 어려운 단어 ${r.harderWords}/${r.words} ${r.bad.slice(0,5).join(",")} 한자 ${r.kbad.slice(0,4).join(",")}`));
});
