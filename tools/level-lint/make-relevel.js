#!/usr/bin/env node
/* 검사 결과(item-report.json)를 보고, 급수에 안 맞는 문제·지문의 급수를 올리는 jlpt-relevel.js를 만들어요.
 * 사용: node tools/level-lint/item-lint.js && node tools/level-lint/make-relevel.js
 * 문제 내용은 바꾸지 않고, 급수 표시만 맞는 쪽으로 옮겨요(앱이 데이터를 읽은 뒤 이 파일이 덮어써요). */
const fs=require("fs"),path=require("path");
const root=path.join(__dirname,"..","..");
const rep=JSON.parse(fs.readFileSync(path.join(root,"tools","level-data","item-report.json"),"utf8"));
const M={ctx:{},gram:{},syn:{},listen:{},rdg:{}}; let n=0;
rep.filter(r=>r.ref&&r.flag&&r.sug&&r.sug!==r.lv).forEach(r=>{ M[r.ref][String(r.id)]=r.sug; n++; });
const out=`/* 급수 재배정 (tools/level-lint/make-relevel.js 가 만든 파일이에요 — 직접 고치지 마세요)
 * 급수보다 어려운 단어가 많이 든 문제·지문의 급수를 한 단계 이상 올려요. ${n}개 */
(function(){ const M=${JSON.stringify(M)};
const ap=(a,kf,m)=>(a||[]).forEach(x=>{ const k=kf(x); if(m[k]) x.lv=m[k]; });
ap(window.JLPT_CTX,x=>x.q,M.ctx); ap(window.JLPT_GRAM,x=>x.q,M.gram); ap(window.JLPT_SYN,x=>x.s,M.syn);
ap(window.JLPT_LISTEN,x=>(x.lines&&x.lines[0]?x.lines[0][1]:x.situ||""),M.listen);
ap(window.JLPT_RDG,x=>String(x.text||(x.doc||[""])[0]||(x.texts||[""])[0]).slice(0,60),M.rdg);
})();
`;
fs.writeFileSync(path.join(root,"jlpt-relevel.js"),out); console.log("jlpt-relevel.js 만듦:",n,"개 재배정");
