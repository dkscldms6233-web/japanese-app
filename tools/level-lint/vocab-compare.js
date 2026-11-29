#!/usr/bin/env node
/* 단어 급수 비교: 앱 단어장의 급수 vs 기준 목록(open-anki-jlpt-decks, tanos 기반 · CC BY)
 * 사용: node tools/level-lint/vocab-compare.js   (결과: 화면 + tools/level-data/vocab-report.json)
 * 앱 단어 목록(tools/level-data/app-words.json)은 브라우저에서 APP.ALL을 내보낸 것이에요. */
const fs=require("fs"),path=require("path");
const D=path.join(__dirname,"..","level-data");
const csv=t=>{ const rows=[]; let cur=[],f="",q=false; for(let i=0;i<t.length;i++){ const c=t[i]; if(q){ if(c=='"'){ if(t[i+1]=='"'){ f+='"'; i++; } else q=false; } else f+=c; } else if(c=='"') q=true; else if(c==","){ cur.push(f); f=""; } else if(c=="\n"){ cur.push(f); rows.push(cur); cur=[]; f=""; } else if(c!="\r") f+=c; } if(f||cur.length){ cur.push(f); rows.push(cur); } return rows; };
const REF=new Map(), REFT=new Map(), ORDER={N5:5,N4:4,N3:3,N2:2,N1:1};
["n5","n4","n3","n2","n1"].forEach(n=>{ const lv=n.toUpperCase(); csv(fs.readFileSync(path.join(D,`vocab-${n}.csv`),"utf8")).slice(1).forEach(r=>{ const [e,y]=r; if(!e) return; const k=e+"|"+y; if(!REF.has(k)||ORDER[lv]>ORDER[REF.get(k)]) REF.set(k,lv);
  const a=REFT.get(e)||new Set(); a.add(lv); REFT.set(e,a); }); });
const strip=s=>String(s).replace(/\[[^\]]*\]/g,"");
const words=JSON.parse(fs.readFileSync(path.join(D,"app-words.json"),"utf8"));
const matrix={}, uns={N5:0,N4:0,N3:0,N2:0,N1:0}, tot={N5:0,N4:0,N3:0,N2:0,N1:0}, off=[];
words.forEach(([t,y,lv,pos,ko])=>{ const text=strip(t), yomi=y||""; tot[lv]++;
  let ref=REF.get(text+"|"+yomi); if(!ref){ const s=REFT.get(text); if(s&&s.size===1) ref=[...s][0]; else if(s) ref=[...s].sort((a,b)=>ORDER[b]-ORDER[a])[0]; }
  if(!ref){ uns[lv]++; return; }
  const k=lv+">"+ref; matrix[k]=(matrix[k]||0)+1;
  if(ref!==lv&&Math.abs(ORDER[ref]-ORDER[lv])>=1) off.push({text,yomi,app:lv,ref,ko});
});
console.log("앱 단어 수:",JSON.stringify(tot)); console.log("기준 목록에 없는 단어:",JSON.stringify(uns));
const rows=["N5","N4","N3","N2","N1"].map(a=>a+" | "+["N5","N4","N3","N2","N1"].map(r=>String(matrix[a+">"+r]||0).padStart(5)).join(" "));
console.log("\n앱급수(행) × 기준급수(열)   N5    N4    N3    N2    N1\n"+rows.join("\n"));
const diff=off.filter(x=>Math.abs(ORDER[x.ref]-ORDER[x.app])>=1), big=diff.filter(x=>Math.abs(ORDER[x.ref]-ORDER[x.app])>=2);
console.log("\n급수가 다른 단어:",diff.length,"· 2단계 이상 다른 단어:",big.length);
fs.writeFileSync(path.join(D,"vocab-report.json"),JSON.stringify({total:tot,unmatched:uns,matrix,diff},null,0));
