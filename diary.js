/* 공부 다이어리: 공부한 날마다 스티커가 붙는 달력
 * - 공부 기록(jp-log, 날짜 → {n:푼 문제})을 읽어서 푼 날에 스티커를 붙여 줘요. 기록이 있던 날은 지난 달도 채워져 있어요.
 * - 스티커 그림은 날짜로 정해져서(저장 안 함) 같은 날은 항상 같은 스티커예요.
 * - 홈에는 이번 주 칸을, 전체 보기에는 한 달 달력을 보여 줘요. 기록 키: jp-dia-seen(오늘 스티커를 이미 보여 줬는지)
 */
(function(){
const A=()=>window.APP;
const E=s=>String(s==null?"":s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
/* 스티커: 흰 테두리(다이컷) + 부드러운 그림자의 일러스트 스티커. art(그림)를 흰 테두리 층 + 색 층으로 겹쳐서 만들어요 */
const art=g=>{ const o=g.replace(/\s(fill|stroke|stroke-width|opacity)="[^"]*"/g,""); return `<svg viewBox="0 0 48 48" width="100%" height="100%" aria-hidden="true"><g fill="#fff" stroke="#fff" stroke-width="5.5" stroke-linejoin="round" stroke-linecap="round">${o}</g>${g}</svg>`; };
const bird=(eyes,extra,cap)=>`<ellipse cx="24" cy="29" rx="15" ry="13" fill="#a39d95"/><ellipse cx="24" cy="32" rx="9" ry="8" fill="#f6f0e6"/><circle cx="24" cy="18" r="11" fill="#b0aaa2"/><path d="M13 16a11 11 0 0 1 22 0c-4-3-18-3-22 0z" fill="#6f6a63"/><path d="M22 20.500h4l-2 3.500z" fill="#f2a33a"/>${eyes}<circle cx="16.500" cy="22.500" r="2.400" fill="#f4a3a8"/><circle cx="31.500" cy="22.500" r="2.400" fill="#f4a3a8"/><path d="M19 41v3M29 41v3" stroke="#e59a3a" stroke-width="2" stroke-linecap="round" fill="none"/>${extra||""}`;
const eyeDot='<circle cx="19.500" cy="18" r="1.900" fill="#222"/><circle cx="28.500" cy="18" r="1.900" fill="#222"/>';
const eyeLove='<path d="M17.500 17.500c0-1.600 2.500-1.600 2.500 0 0-1.600 2.500-1.600 2.500 0 0 1.800-2.500 3-2.500 3s-2.500-1.200-2.500-3z" fill="#e0525e"/><path d="M26 17.500c0-1.600 2.500-1.600 2.500 0 0-1.600 2.500-1.600 2.500 0 0 1.800-2.500 3-2.500 3s-2.500-1.200-2.500-3z" fill="#e0525e"/>';
const eyeSleep='<path d="M17.500 18q2 1.800 4 0M26.500 18q2 1.800 4 0" stroke="#222" stroke-width="1.800" fill="none" stroke-linecap="round"/>';
const cat=(fur,belly,face)=>`<path d="M12 18l-3-12 10 6zM36 18l3-12-10 6z" fill="${fur}"/><circle cx="24" cy="26" r="15" fill="${fur}"/><ellipse cx="24" cy="31" rx="7" ry="5" fill="${belly}"/>${face}<path d="M22.500 27.500h3l-1.500 2z" fill="#e57373"/><path d="M10 27h6M10 30l6-1M38 27h-6M38 30l-6-1" stroke="#888" stroke-width="1" stroke-linecap="round"/>`;
const PACKS={
 study:{name:"공부 팩",desc:"연필·책·커피 같은 공부 친구들",price:0,fx:false,st:[
  art('<g transform="rotate(-40 24 24)"><rect x="19" y="5" width="10" height="30" rx="2" fill="#f4c542"/><rect x="19" y="5" width="10" height="6" rx="2" fill="#e57373"/><path d="M19 35h10l-5 9z" fill="#f2d3a3"/><path d="M22 41.500h4l-2 3.500z" fill="#444"/></g>'),
  art('<rect x="8" y="9" width="32" height="30" rx="3" fill="#5c7cba"/><rect x="12" y="9" width="26" height="30" rx="2" fill="#7d9bd6"/><rect x="16" y="15" width="16" height="3" rx="1.500" fill="#fff"/><rect x="16" y="21" width="12" height="3" rx="1.500" fill="#fff"/>'),
  art('<path d="M10 16h24v12a10 10 0 0 1-10 10h-4a10 10 0 0 1-10-10z" fill="#e8d3b0"/><path d="M34 19h3a5 5 0 0 1 0 10h-3" fill="none" stroke="#e8d3b0" stroke-width="3.500"/><path d="M10 16h24v4H10z" fill="#c9a574"/><path d="M17 6c-2 3 2 4 0 7M24 6c-2 3 2 4 0 7" stroke="#9aa5b8" stroke-width="2.200" fill="none" stroke-linecap="round"/>'),
  art('<circle cx="24" cy="20" r="12" fill="#ffd54f"/><rect x="19" y="31" width="10" height="8" rx="2" fill="#b0b8c4"/><path d="M20 39h8l-1 4h-6z" fill="#8a93a3"/><path d="M20 17a5 5 0 0 1 5-5" stroke="#fff" stroke-width="2.400" fill="none" stroke-linecap="round"/>'),
  art('<path d="M24 5l5.600 11.600 12.400 1.800-9 8.800 2.200 12.600L24 33.800l-11.200 6 2.200-12.600-9-8.800 12.400-1.800z" fill="#ffca28"/><circle cx="19" cy="23" r="1.800" fill="#5d4037"/><circle cx="29" cy="23" r="1.800" fill="#5d4037"/><path d="M20 28q4 3.500 8 0" stroke="#5d4037" stroke-width="1.800" fill="none" stroke-linecap="round"/><circle cx="15.500" cy="27" r="2" fill="#ff8a80"/><circle cx="32.500" cy="27" r="2" fill="#ff8a80"/>'),
  art('<rect x="9" y="8" width="30" height="34" rx="3" fill="#fff3b0"/><rect x="9" y="8" width="30" height="8" rx="3" fill="#ffb74d"/><path d="M15 24h18M15 30h18M15 36h10" stroke="#c9b458" stroke-width="2.200" stroke-linecap="round" fill="none"/>')]},
 japan:{name:"일본 감성 팩",desc:"주먹밥·도리이·후지산·라멘·부채·벚꽃",price:150,fx:true,st:[
  art('<path d="M24 6c5 0 16 24 16 29 0 5-5 7-16 7S8 40 8 35C8 30 19 6 24 6z" fill="#fafafa"/><path d="M13 31h22l3 8c0 2-4 3-14 3s-14-1-14-3z" fill="#2f4f45"/><circle cx="20" cy="24" r="1.700" fill="#333"/><circle cx="28" cy="24" r="1.700" fill="#333"/><circle cx="16.500" cy="27" r="2" fill="#f7b6bd"/><circle cx="31.500" cy="27" r="2" fill="#f7b6bd"/>'),
  art('<rect x="6" y="9" width="36" height="5" rx="2" fill="#d94a3a"/><rect x="9" y="17" width="30" height="4" fill="#d94a3a"/><rect x="12" y="14" width="4" height="29" fill="#d94a3a"/><rect x="32" y="14" width="4" height="29" fill="#d94a3a"/><rect x="21" y="14" width="6" height="7" fill="#b73a2d"/>'),
  art('<path d="M3 40L19 14h10l16 26z" fill="#6c86c9"/><path d="M15.500 20L19 14h10l3.500 6-4-2-3 3-3-3-4 2z" fill="#fff"/><circle cx="37" cy="12" r="5" fill="#e5484d"/><path d="M3 40h42v4H3z" fill="#3f5a9e"/>'),
  art('<path d="M6 22h36c0 11-7 19-18 19S6 33 6 22z" fill="#e8584a"/><ellipse cx="24" cy="22" rx="18" ry="5" fill="#ffd77a"/><path d="M14 22q3-6 6 0M22 21q3-6 6 0" stroke="#f1a33a" stroke-width="2" fill="none"/><circle cx="31" cy="21" r="3.500" fill="#fff"/><circle cx="31" cy="21" r="1.600" fill="#f5b942"/><path d="M12 10c-1 3 2 4 0 7M20 8c-1 3 2 4 0 8" stroke="#a9b3c4" stroke-width="2" fill="none" stroke-linecap="round"/>'),
  art('<path d="M24 40L6 17a26 26 0 0 1 36 0z" fill="#f48fb1"/><path d="M24 40L15 14M24 40l9-26M24 40V12" stroke="#fff" stroke-width="1.600" fill="none"/><circle cx="24" cy="40" r="3" fill="#8d6e63"/>'),
  art('<g transform="translate(24 24)"><ellipse rx="6" ry="10" cy="-9" fill="#f8a8c2"/><ellipse rx="6" ry="10" cy="-9" transform="rotate(72)" fill="#f8a8c2"/><ellipse rx="6" ry="10" cy="-9" transform="rotate(144)" fill="#f8a8c2"/><ellipse rx="6" ry="10" cy="-9" transform="rotate(216)" fill="#f8a8c2"/><ellipse rx="6" ry="10" cy="-9" transform="rotate(288)" fill="#f8a8c2"/><circle r="4" fill="#ec6f94"/></g>')]},
 sparrow:{name:"참새 팩",desc:"우리 참새의 여러 표정",price:150,fx:true,st:[
  art(bird(eyeDot,'')),
  art(bird(eyeLove,'<path d="M36 8c0-2.500 3.500-2.500 3.500 0 0-2.500 3.500-2.500 3.500 0 0 2.800-3.500 4.500-3.500 4.500S36 10.800 36 8z" fill="#ff7a8a"/>')),
  art(bird(eyeSleep,'<text x="33" y="10" font-size="9" font-weight="700" fill="#6b7fd7" font-family="sans-serif">z</text><text x="38" y="6" font-size="6" font-weight="700" fill="#6b7fd7" font-family="sans-serif">z</text>')),
  art(bird(eyeDot,'<circle cx="19.500" cy="18" r="4.400" fill="none" stroke="#3a4a6b" stroke-width="1.500"/><circle cx="28.500" cy="18" r="4.400" fill="none" stroke="#3a4a6b" stroke-width="1.500"/><path d="M23.900 18h.2" stroke="#3a4a6b" stroke-width="1.500"/><rect x="15" y="36" width="18" height="8" rx="1.500" fill="#5c7cba"/><rect x="24" y="36" width="1.500" height="8" fill="#fff"/>')),
  art(bird(eyeDot,'<ellipse cx="7" cy="25" rx="3.800" ry="8" transform="rotate(-25 7 25)" fill="#a39d95"/><ellipse cx="41" cy="25" rx="3.800" ry="8" transform="rotate(25 41 25)" fill="#a39d95"/><path d="M24 2l1.400 2.900 3.200.4-2.300 2.200.6 3.100L24 9l-2.900 1.600.6-3.100-2.300-2.200 3.200-.4z" fill="#ffca28"/>')),
  art(bird(eyeDot,'<path d="M16 34h12v5a6 6 0 0 1-6 6h0a6 6 0 0 1-6-6z" fill="#e8d3b0"/><path d="M28 36h2a3 3 0 0 1 0 6h-2" fill="none" stroke="#e8d3b0" stroke-width="2.200"/>'))]} ,
 sweet:{name:"디저트 팩",desc:"컵케이크·버블티·아이스크림·도넛·케이크·마카롱",price:200,fx:true,st:[
  art('<path d="M10 24h28l-4 17H14z" fill="#e8b27a"/><path d="M16 24v17M24 24v17M32 24v17" stroke="#c98d55" stroke-width="1.500"/><path d="M8 24c0-7 5-9 7-9 1-5 6-8 9-8s8 3 9 8c2 0 7 2 7 9z" fill="#f8a8c2"/><circle cx="24" cy="7" r="3.500" fill="#e5484d"/>'),
  art('<path d="M13 15h22l-3 27H16z" fill="#f3dcc3"/><path d="M14 24h20l-1.500 18h-17z" fill="#b8845a"/><circle cx="20" cy="36" r="2.200" fill="#3b2a20"/><circle cx="27" cy="38" r="2.200" fill="#3b2a20"/><circle cx="25" cy="31" r="2.200" fill="#3b2a20"/><rect x="11" y="12" width="26" height="5" rx="2.500" fill="#f8a8c2"/><path d="M28 12l5-9" stroke="#e5484d" stroke-width="3" stroke-linecap="round"/>'),
  art('<path d="M14 22h20L24 44z" fill="#e8b27a"/><path d="M18 26l8 14M25 25l-4 12M30 24l-7 14" stroke="#c98d55" stroke-width="1.300"/><circle cx="24" cy="16" r="9.500" fill="#f8a8c2"/><circle cx="16" cy="21" r="6" fill="#ffe08a"/><circle cx="32" cy="21" r="6" fill="#a8d8f0"/><circle cx="24" cy="6" r="2.800" fill="#e5484d"/>'),
  art('<circle cx="24" cy="24" r="17" fill="#e8b27a"/><circle cx="24" cy="24" r="14" fill="#f8a8c2"/><circle cx="24" cy="24" r="5" fill="#fff"/><path d="M15 17l3 2M31 15l-1 3.500M34 27l-3 .5M17 32l3-2M26 36l-.5-3.500" stroke="#fff" stroke-width="2" stroke-linecap="round"/><path d="M20 12l1.500 2M30 33l2-1.500" stroke="#7fd1ae" stroke-width="2" stroke-linecap="round"/>'),
  art('<path d="M6 36L12 14h26l4 22z" fill="#fde7d3"/><path d="M6 36h36v6H6z" fill="#e8b27a"/><path d="M12 14h26l1.500 8H11z" fill="#f8a8c2"/><circle cx="25" cy="11" r="5" fill="#e5484d"/><path d="M25 6c0-2 2-3 3-3" stroke="#3a8d5a" stroke-width="2" fill="none" stroke-linecap="round"/><path d="M14 28h22" stroke="#f3c8a0" stroke-width="2"/>'),
  art('<ellipse cx="24" cy="15" rx="15" ry="8" fill="#9ad8c4"/><ellipse cx="24" cy="33" rx="15" ry="8" fill="#9ad8c4"/><rect x="9" y="17" width="30" height="14" fill="#f8a8c2"/><path d="M9 15v18M39 15v18" stroke="#9ad8c4" stroke-width="0"/><ellipse cx="24" cy="24" rx="15" ry="2.500" fill="#fff" opacity=".7"/>')]},
 cat:{name:"고양이 팩",desc:"졸린 고양이, 놀란 고양이, 먹보 고양이 외",price:200,fx:true,st:[
  art(cat('#f4b86a','#fff','<circle cx="18" cy="23" r="1.900" fill="#222"/><circle cx="30" cy="23" r="1.900" fill="#222"/>')),
  art(cat('#9aa5b8','#fff','<path d="M16 23q2 2 4 0M28 23q2 2 4 0" stroke="#222" stroke-width="1.800" fill="none" stroke-linecap="round"/><text x="36" y="12" font-size="9" font-weight="700" fill="#6b7fd7" font-family="sans-serif">z</text>')),
  art(cat('#3d3d4a','#6b6b7a','<circle cx="18" cy="23" r="3" fill="#ffe14d"/><circle cx="30" cy="23" r="3" fill="#ffe14d"/><circle cx="18" cy="23" r="1.300" fill="#111"/><circle cx="30" cy="23" r="1.300" fill="#111"/>')),
  art(cat('#fff','#f4b86a','<circle cx="18" cy="23" r="1.900" fill="#222"/><circle cx="30" cy="23" r="1.900" fill="#222"/><path d="M21 31q3 3 6 0" stroke="#e57373" stroke-width="2" fill="none" stroke-linecap="round"/><path d="M20 38h8l-1 5h-6z" fill="#8ec5e8"/>')),
  art(cat('#f4b86a','#fff','<path d="M15 22l5 2M33 22l-5 2" stroke="#222" stroke-width="2" stroke-linecap="round"/><path d="M19 33h10v4a5 5 0 0 1-10 0z" fill="#e8d3b0"/>')),
  art('<ellipse cx="24" cy="32" rx="14" ry="10" fill="#f4b86a"/><path d="M12 38c-6 1-8-5-4-8" stroke="#f4b86a" stroke-width="4" fill="none" stroke-linecap="round"/><circle cx="17" cy="34" r="3.800" fill="#fff"/><circle cx="31" cy="34" r="3.800" fill="#fff"/><circle cx="24" cy="22" r="9" fill="#f4b86a"/><path d="M16 17l-1-8 6 4zM32 17l1-8-6 4z" fill="#f4b86a"/><path d="M20 22q1.500 1.500 3 0M25 22q1.500 1.500 3 0" stroke="#222" stroke-width="1.600" fill="none"/>')]},
 sky:{name:"하늘 팩",desc:"무지개·구름·달·별·우산·해",price:250,fx:true,st:[
  art('<path d="M5 36a19 19 0 0 1 38 0" fill="none" stroke="#e5484d" stroke-width="3.500"/><path d="M9 36a15 15 0 0 1 30 0" fill="none" stroke="#f5b942" stroke-width="3.500"/><path d="M13 36a11 11 0 0 1 22 0" fill="none" stroke="#5cb87a" stroke-width="3.500"/><path d="M17 36a7 7 0 0 1 14 0" fill="none" stroke="#5b8de0" stroke-width="3.500"/><ellipse cx="7" cy="38" rx="6" ry="4" fill="#fff"/><ellipse cx="41" cy="38" rx="6" ry="4" fill="#fff"/>'),
  art('<circle cx="24" cy="24" r="9" fill="#ffc83d"/><path d="M24 5v6M24 37v6M5 24h6M37 24h6M10.500 10.500l4 4M33.500 33.500l4 4M37.500 10.500l-4 4M14.500 33.500l-4 4" stroke="#ffc83d" stroke-width="3.200" stroke-linecap="round"/><circle cx="21" cy="23" r="1.300" fill="#7a4a00"/><circle cx="27" cy="23" r="1.300" fill="#7a4a00"/><path d="M21 27q3 2.500 6 0" stroke="#7a4a00" stroke-width="1.500" fill="none" stroke-linecap="round"/>'),
  art('<path d="M30 5a17 17 0 1 0 13 26A14 14 0 0 1 30 5z" fill="#ffd96a"/><circle cx="20" cy="26" r="2.200" fill="#e0b24a"/><circle cx="27" cy="35" r="1.800" fill="#e0b24a"/><path d="M36 8l1 2.500 2.500 1-2.500 1-1 2.500-1-2.500-2.500-1 2.500-1z" fill="#ffe9a8"/>'),
  art('<path d="M14 38a8 8 0 0 1 0-16 11 11 0 0 1 21-3 9 9 0 0 1 1 19z" fill="#cfe4f7"/><path d="M14 38a8 8 0 0 1 0-16 11 11 0 0 1 21-3 9 9 0 0 1 1 19z" fill="none" stroke="#a9c8e8" stroke-width="1.500"/><path d="M18 43l-2 4M26 43l-2 4M34 43l-2 4" stroke="#5b8de0" stroke-width="2.500" stroke-linecap="round"/>'),
  art('<path d="M6 26a18 18 0 0 1 36 0z" fill="#f48fb1"/><path d="M24 5v3.500" stroke="#8d6e63" stroke-width="2.500" stroke-linecap="round"/><path d="M24 26v16a4 4 0 0 1-8 0" fill="none" stroke="#8d6e63" stroke-width="2.500" stroke-linecap="round"/><path d="M15 26a9 9 0 0 1 9-7M33 26a9 9 0 0 0-9-7" stroke="#fff" stroke-width="1.500" fill="none"/>'),
  art('<path d="M24 4l5.500 12 13 1.500-9.700 8.800 2.800 12.800L24 32.400 12.400 39.100l2.800-12.800L5.500 17.500 18.500 16z" fill="#ffd54a"/><path d="M24 11l3 7 7.500.8-5.600 5 1.600 7.400L24 27.200" fill="#ffe58a"/>')]},
 legend:{name:"합격 기원 팩",desc:"레벨 20에서 열려요",price:0,lv:20,fx:true,st:[
  art('<rect x="7" y="7" width="34" height="34" rx="8" fill="#e5484d"/><rect x="11" y="11" width="26" height="26" rx="5" fill="none" stroke="#fff" stroke-width="2"/><text x="24" y="33" text-anchor="middle" font-size="22" font-weight="900" fill="#fff" font-family="Noto Serif JP,serif">合</text>'),
  art('<path d="M24 8L4 18l20 10 20-10z" fill="#2b2f4a"/><path d="M12 23v9c0 4 6 7 12 7s12-3 12-7v-9l-12 6z" fill="#3a4064"/><path d="M40 20v14" stroke="#ffd54a" stroke-width="2.200" stroke-linecap="round"/><circle cx="40" cy="36" r="2.800" fill="#ffd54a"/>'),
  art('<path d="M30 4l14 14-4 4-14-14z" fill="#8d6e63"/><path d="M26 8L8 36c-2 5 0 8 3 8 5-1 8-4 12-12z" fill="#2b2b33"/>'),
  art('<path d="M14 6h20v12a10 10 0 0 1-20 0z" fill="#ffd54a"/><path d="M14 9H8c0 6 2 9 7 10M34 9h6c0 6-2 9-7 10" fill="none" stroke="#ffd54a" stroke-width="3"/><rect x="21" y="27" width="6" height="8" fill="#e0b13a"/><rect x="14" y="35" width="20" height="6" rx="2" fill="#8d6e63"/>'),
  art('<rect x="6" y="14" width="36" height="22" rx="3" fill="#fff3d6"/><rect x="6" y="14" width="5" height="22" rx="2.500" fill="#e0b13a"/><rect x="37" y="14" width="5" height="22" rx="2.500" fill="#e0b13a"/><path d="M16 21h20M16 25h20M16 29h13" stroke="#b8a070" stroke-width="2" stroke-linecap="round"/><circle cx="35" cy="31" r="3" fill="#e5484d"/>'),
  art('<path d="M5 34L9 14l9 9 6-13 6 13 9-9 4 20z" fill="#ffd54a"/><rect x="5" y="34" width="38" height="6" rx="2" fill="#e0b13a"/><circle cx="9" cy="14" r="2.500" fill="#e5484d"/><circle cx="24" cy="10" r="2.500" fill="#5b8de0"/><circle cx="39" cy="14" r="2.500" fill="#5cb87a"/>')]},
 xmas:{name:"크리스마스 팩",desc:"크리스마스 한정 · 기간 중 공부하면 받아요",price:0,ev:"xmas",fx:true,st:[
  art('<path d="M24 5L11 23h6L8 35h32l-9-12h6z" fill="#2f9e5b"/><rect x="21" y="35" width="6" height="8" fill="#8d6e63"/><path d="M24 1l2 4.200 4.600.6-3.400 3.200.9 4.600-4.100-2.300-4.100 2.300.9-4.600-3.400-3.200 4.600-.6z" fill="#ffd54a"/><circle cx="19" cy="27" r="2.200" fill="#e5484d"/><circle cx="28" cy="31" r="2.200" fill="#ffd54a"/><circle cx="23" cy="17" r="2" fill="#5b8de0"/>'),
  art('<rect x="8" y="21" width="32" height="21" rx="2" fill="#e5484d"/><rect x="21" y="21" width="6" height="21" fill="#ffd54a"/><rect x="6" y="15" width="36" height="8" rx="2" fill="#f06a6e"/><rect x="21" y="15" width="6" height="8" fill="#ffd54a"/><path d="M24 15c-8-11-15-2-6 0zM24 15c8-11 15-2 6 0z" fill="#ffd54a"/>'),
  art('<circle cx="24" cy="35" r="10" fill="#fff" stroke="#cfd8e6" stroke-width="1.500"/><circle cx="24" cy="20" r="8" fill="#fff" stroke="#cfd8e6" stroke-width="1.500"/><path d="M15 15h18l-3-9h-12z" fill="#e5484d"/><rect x="14" y="14" width="20" height="3" fill="#2b2f4a"/><circle cx="21" cy="20" r="1.300" fill="#222"/><circle cx="27" cy="20" r="1.300" fill="#222"/><path d="M24 22l5 1.500-5 1z" fill="#f08a24"/><circle cx="24" cy="33" r="1.200" fill="#2b2f4a"/><circle cx="24" cy="38" r="1.200" fill="#2b2f4a"/>'),
  art('<path d="M31 43V17a8 8 0 0 0-16 0" fill="none" stroke="#e5484d" stroke-width="7" stroke-linecap="round"/><path d="M31 43V17a8 8 0 0 0-16 0" fill="none" stroke="#fff" stroke-width="2.600" stroke-dasharray="4 5.500"/>'),
  art('<path d="M24 6c-8 0-12 7-12 16 0 6-3 8-4 10h32c-1-2-4-4-4-10 0-9-4-16-12-16z" fill="#ffc83a"/><circle cx="24" cy="38" r="4" fill="#e0a21c"/><circle cx="24" cy="5.500" r="2.500" fill="#e0a21c"/><path d="M14 14c2-4 5-6 10-6" stroke="#fff3b0" stroke-width="2" fill="none" stroke-linecap="round"/>'),
  art('<circle cx="24" cy="23" r="15" fill="none" stroke="#2f9e5b" stroke-width="9"/><circle cx="14" cy="16" r="2" fill="#e5484d"/><circle cx="35" cy="28" r="2" fill="#e5484d"/><circle cx="32" cy="13" r="2" fill="#ffd54a"/><path d="M24 36l-7 9 7-3 7 3z" fill="#e5484d"/><circle cx="24" cy="37" r="3.800" fill="#e5484d"/>')]},
 newyear:{name:"새해 팩",desc:"새해 한정 · 기간 중 공부하면 받아요",price:0,ev:"newyear",fx:true,st:[
  art('<circle cx="24" cy="24" r="20" fill="#fbe3b5"/><g stroke="#f2b632" stroke-width="2.200" stroke-linecap="round"><path d="M24 6.500v4M11.500 12l3 3M36.500 12l-3 3M6.500 22h4M37.500 22h4"/></g><path d="M13 30a11 11 0 0 1 22 0z" fill="#d93a3f"/><path d="M4.900 30h38.200a20 20 0 0 1-38.200 0z" fill="#4a78c2"/><path d="M10 35q3-2 6 0t6 0t6 0t6 0M14 39.500q3-2 6 0t6 0t6 0" stroke="#fff" stroke-width="1.400" fill="none" stroke-linecap="round" opacity=".85"/>'),
  art('<circle cx="24" cy="24" r="20" fill="#dcebfa"/><circle cx="33" cy="12" r="4.500" fill="#d93a3f"/><path d="M6.700 34h34.600a20 20 0 0 1-34.600 0z" fill="#6fae7a"/><path d="M9 36L20 15h8l11 21z" fill="#4a64b8"/><path d="M20 15h8l2.600 4.600-3.100-1.600-2.500 2.600-2.500-2.600-3.100 1.600z" fill="#fff"/><path d="M8 20q3-2 6 0t6 0" stroke="#fff" stroke-width="2" fill="none" stroke-linecap="round" opacity=".9"/>'),
  art('<ellipse cx="24" cy="25" rx="17" ry="18" fill="#d93a3f"/><ellipse cx="24" cy="21" rx="11" ry="8.500" fill="#fff3e0"/><path d="M15.500 16q3-3 6-1M32.500 16q-3-3-6-1" stroke="#222" stroke-width="1.800" fill="none" stroke-linecap="round"/><circle cx="19.500" cy="21" r="2.400" fill="#222"/><circle cx="28.500" cy="21" r="2.400" fill="#fff" stroke="#222" stroke-width="1.200"/><path d="M17 26q7 5 14 0" stroke="#222" stroke-width="1.400" fill="none" stroke-linecap="round"/><text x="24" y="40" text-anchor="middle" font-size="10" font-weight="900" fill="#f2b632" font-family="Noto Serif JP,serif">福</text>'),
  art('<path d="M24 3l-9 8h5l-7 7h6l-6 7h24l-6-7h6l-7-7h5z" fill="#3f8f5a"/><rect x="11" y="15" width="8" height="27" rx="1.500" fill="#7fc58a"/><rect x="20" y="9" width="8.500" height="33" rx="1.500" fill="#5aa86a"/><rect x="29.500" y="19" width="7.500" height="23" rx="1.500" fill="#7fc58a"/><path d="M11 15l8-3v3zM20 9l8.500-3.500V9zM29.500 19l7.500-3v3z" fill="#e9f5d9"/><path d="M11 28h8M20 24h8.500M29.500 31h7.500" stroke="#3b7d4b" stroke-width="1.200"/><rect x="9" y="34" width="30" height="4" rx="1.500" fill="#d93a3f"/><rect x="8" y="40" width="32" height="5" rx="2" fill="#a8764a"/>'),
  art('<circle cx="13.500" cy="24" r="7.500" fill="#fffdf8" stroke="#e3d9c8" stroke-width="1.400"/><circle cx="19.500" cy="15" r="8" fill="#fffdf8" stroke="#e3d9c8" stroke-width="1.400"/><circle cx="29.500" cy="15" r="8" fill="#fffdf8" stroke="#e3d9c8" stroke-width="1.400"/><circle cx="35" cy="24" r="7.500" fill="#fffdf8" stroke="#e3d9c8" stroke-width="1.400"/><circle cx="24.500" cy="26" r="11" fill="#fffdf8" stroke="#e3d9c8" stroke-width="1.400"/><ellipse cx="14.500" cy="31" rx="4" ry="2.200" fill="#5a4a42" transform="rotate(-22 14.500 31)"/><ellipse cx="34.500" cy="31" rx="4" ry="2.200" fill="#5a4a42" transform="rotate(22 34.500 31)"/><ellipse cx="24.500" cy="30" rx="8.500" ry="9.500" fill="#5a4a42"/><circle cx="21" cy="29" r="1.700" fill="#fff"/><circle cx="28" cy="29" r="1.700" fill="#fff"/><circle cx="18.500" cy="33" r="1.700" fill="#f4a6b8"/><circle cx="30.500" cy="33" r="1.700" fill="#f4a6b8"/><path d="M22.500 34q2 1.600 4 0" stroke="#fff" stroke-width="1.200" fill="none" stroke-linecap="round"/><path d="M17 39q7.500 3 15 0l-1 4q-6.500 2-13 0z" fill="#d93a3f"/>'),
  art('<path d="M10 42h28l-3-5H13z" fill="#c98a4b"/><path d="M12 38h24l-1.500 4h-21z" fill="#fff" stroke="#e5e0d4" stroke-width="1"/><ellipse cx="24" cy="31" rx="15" ry="7" fill="#fffaf0" stroke="#e0d6c0" stroke-width="1.400"/><ellipse cx="24" cy="23" rx="10" ry="5.500" fill="#fffaf0" stroke="#e0d6c0" stroke-width="1.400"/><circle cx="24" cy="15.500" r="5.500" fill="#f08a24"/><path d="M24 10.500c0-3 3-5 6-4-1 3-3 5-6 4z" fill="#3f8f5a"/>')]},
 conq:{name:"정복자 팩",desc:"N5~N1을 모두 클리어하면 열려요",price:0,clr:"ALL",fx:true,st:[
  art('<path d="M4 36L8 12l10 10 6-14 6 14 10-10 4 24z" fill="#ffc83a"/><path d="M4 36L8 12l5 5-1 19z" fill="#e0a21c"/><path d="M4 34h40v8H4z" fill="#26397a"/><path d="M4 34h40" stroke="#ffe27a" stroke-width="1.800"/><circle cx="24" cy="38" r="2.600" fill="#e5484d"/><circle cx="12" cy="38" r="1.800" fill="#5cc9ff"/><circle cx="36" cy="38" r="1.800" fill="#5cc9ff"/><circle cx="24" cy="8" r="2.800" fill="#e5484d"/><circle cx="8" cy="12" r="2.200" fill="#5cc9ff"/><circle cx="40" cy="12" r="2.200" fill="#5cc9ff"/><path d="M14 30l5-8 5 6 5-6 5 8" fill="none" stroke="#ffe9a0" stroke-width="1.600" stroke-linecap="round" stroke-linejoin="round"/>'),
  art('<path d="M8 8l32 32M40 8L8 40" stroke="#cfd8e6" stroke-width="4.500" stroke-linecap="round"/><path d="M8 8l32 32M40 8L8 40" stroke="#fff" stroke-width="1.500" stroke-linecap="round"/><path d="M33 33l7 7M15 33l-7 7" stroke="#26397a" stroke-width="5" stroke-linecap="round"/><path d="M30.500 30.500l4 4M17.500 30.500l-4 4" stroke="#ffc83a" stroke-width="5" stroke-linecap="round"/><circle cx="24" cy="24" r="5" fill="#e5484d"/><circle cx="24" cy="24" r="2" fill="#ffe27a"/>'),
  art('<path d="M24 3L6 9v14c0 11 8 18 18 22 10-4 18-11 18-22V9z" fill="#26397a"/><path d="M24 3L6 9v14c0 11 8 18 18 22z" fill="#1d2d63"/><path d="M24 7L10 11.500V23c0 8.500 6 14 14 18 8-4 14-9.500 14-18V11.500z" fill="none" stroke="#ffc83a" stroke-width="2.400"/><path d="M24 14l3 6.500 7 .8-5.200 4.700 1.500 7L24 29.200l-6.300 3.800 1.500-7-5.200-4.700 7-.8z" fill="#ffc83a"/>'),
  art('<path d="M24 2l4 9 9-5-3 10 10-1-7 8 9 5-10 2 4 9-9-3-1 10-6-8-6 8-1-10-9 3 4-9-10-2 9-5-7-8 10 1-3-10 9 5z" fill="#ffc83a"/><circle cx="24" cy="24" r="11" fill="#e5484d"/><circle cx="24" cy="24" r="7" fill="#ff8a8a"/><path d="M24 17l2 5 5 .5-3.800 3.300 1.200 5L24 28l-4.400 2.800 1.200-5L17 22.500l5-.5z" fill="#fff3b0"/>'),
  art('<path d="M6 30C6 14 14 6 24 6s18 8 18 24c-6-2-10 0-12 4H18c-2-4-6-6-12-4z" fill="#2b2f4a"/><path d="M24 6C14 6 6 14 6 30c4-1.500 8-1 10 1V12z" fill="#1d2038"/><path d="M6 30c6-2 10 0 12 4h12c2-4 6-6 12-4" fill="none" stroke="#ffc83a" stroke-width="2.200"/><path d="M12 14L4 4 16 8zM36 14l8-10-12 4z" fill="#ffc83a"/><path d="M20 20h8v10h-8z" fill="#e5484d"/><path d="M14 22l6 4M34 22l-6 4" stroke="#ffc83a" stroke-width="2.200" stroke-linecap="round"/><path d="M12 34h24v6H12z" fill="#e5484d"/>'),
  art('<circle cx="24" cy="22" r="14" fill="#ffc83a"/><circle cx="24" cy="22" r="10" fill="#26397a"/><circle cx="24" cy="22" r="10" fill="none" stroke="#ffe27a" stroke-width="1.500"/><path d="M24 14l2.500 5.200 5.500.6-4.100 3.800 1.200 5.500L24 26.200l-5.100 2.900 1.200-5.500L16 19.800l5.500-.6z" fill="#ffc83a"/><path d="M14 33l-4 12 8-4 4 4 2-10zM34 33l4 12-8-4-4 4-2-10z" fill="#e5484d"/>')]}
};
/* 표지: 문구 노트 느낌 (종이·줄·모눈·테이프·스프링) */
const COVERS={basic:{name:"기본",price:0},xmas:{name:"크리스마스",price:0,ev:"xmas"},newyear:{name:"새해",price:0,ev:"newyear"},paper:{name:"종이",price:0},lined:{name:"줄 노트",price:80},grid:{name:"모눈",price:0},tape:{name:"테이프",price:60},spiral:{name:"스프링",price:100},craft:{name:"크래프트",price:120},cloud:{name:"구름 파스텔",price:120},crane:{name:"종이학",price:120},gold:{name:"황금 노트",price:0,lv:10},n5:{name:"후지산",price:0,clr:"N5"},n4:{name:"별빛 하늘",price:0,clr:"N4"},n3:{name:"청해파",price:0,clr:"N3"},n2:{name:"붉은 격자",price:0,clr:"N2"},n1:{name:"봉황",price:0,clr:"N1"}};
const KEY="jp-dia-deco";
const deco=()=>{ try{ const d=A().LS.get(KEY,null)||{}; return {cover:COVERS[d.cover]?d.cover:"basic",pack:PACKS[d.pack]?d.pack:"study",own:Array.isArray(d.own)?d.own:[]}; }catch(e){ return {cover:"basic",pack:"study",own:[]}; } };
const saveDeco=d=>{ try{ A().LS.set(KEY,d); }catch(e){} };
const lvNow=()=>{ try{ return PATH.level(); }catch(e){ return 1; } };
const needLv=id=>((PACKS[id]||COVERS[id]||{}).lv)||0;
const needClr=id=>((PACKS[id]||COVERS[id]||{}).clr)||"";
const clrOk=L=>{ try{ return PATH.cleared(L); }catch(e){ return false; } };
const owns=(d,id)=>((PACKS[id]&&PACKS[id].ev)||(COVERS[id]&&COVERS[id].ev))?(d.own.includes(id)||pvId()===id):needClr(id)?clrOk(needClr(id)):needLv(id)?lvNow()>=needLv(id):((PACKS[id]&&PACKS[id].price===0)||(COVERS[id]&&COVERS[id].price===0)||d.own.includes(id));
const ST=()=>PACKS[deco().pack].st;
const pad=n=>String(n).padStart(2,"0");
const ds=d=>d.getFullYear()+"-"+pad(d.getMonth()+1)+"-"+pad(d.getDate());
const hash=s=>{ let h=0; for(let i=0;i<s.length;i++) h=(h*31+s.charCodeAt(i))>>>0; return h; };
const sticker=d=>{ const S=ST(); return S[hash(d)%S.length]; };
const log=()=>{ try{ return A().LS.get("jp-log",{})||{}; }catch(e){ return {}; } };
const studied=(d,L)=>{ const e=(L||log())[d]; return !!(e&&e.n>0); };
const todayS=()=>ds(new Date());
const stk=(d,cls)=>`<span class="dst art ${PACKS[deco().pack].fx?"fx ":""}${cls||""}">${sticker(d)}</span>`;
const DOW=["월","화","수","목","금","토","일"];
function monday(d){ const x=new Date(d); x.setHours(12); x.setDate(x.getDate()-((x.getDay()+6)%7)); return x; }
function monthCount(y,m,L){ let n=0; const last=new Date(y,m+1,0).getDate(); for(let i=1;i<=last;i++) if(studied(y+"-"+pad(m+1)+"-"+pad(i),L)) n++; return n; }


/* ---------- 시즌 행사: 크리스마스·새해 ----------
 * 기간(월-일) 안에 공부하면 한정 표지와 스티커 팩을 받아요(own에 저장). 기간이 지나면 못 받지만, 받은 건 계속 써요.
 * 기간 중 홈의 '일본 문화 한 줄' 자리에는 그날의 일본어 표현 카드가 나와요. */
const EVENTS=[
 {id:"xmas",name:"크리스마스",from:"12-18",to:"12-25",pre:1,tag:"크리스마스 일본어",items:[
  ["メリークリスマス！","메리 크리스마스!","크리스마스 인사예요. 영어 Merry Christmas를 일본어 발음으로 그대로 써요."],
  ["クリスマスイブ","크리스마스 이브","일본에서는 12월 24일 저녁(이브)을 25일보다 더 크게 챙기는 사람이 많아요."],
  ["クリスマスケーキ","크리스마스 케이크","일본의 크리스마스 케이크는 딸기 생크림 케이크가 대표적이에요."],
  ["サンタさん","산타 할아버지","일본어로는 '산타 씨'라고 불러요. 아이들은 サンタクロース도 많이 써요."],
  ["プレゼント","선물","クリスマスプレゼント는 크리스마스 선물이에요."],
  ["ケンタッキー","켄터키(KFC 치킨)","일본에서는 크리스마스에 치킨을 먹는 문화가 퍼져 있어서, 이 시기에 치킨집이 붐벼요."],
  ["雪[ゆき]","눈","ホワイトクリスマス는 눈이 오는 크리스마스를 말해요."],
  ["楽[たの]しいクリスマスを！","즐거운 크리스마스 보내세요!","상대에게 크리스마스 인사를 전할 때 써요."]]},
 {id:"newyear",name:"새해",from:"12-29",to:"01-07",tag:"새해 일본어",items:[
  ["良[よ]いお年[とし]を","좋은 한 해 보내세요","연말에 헤어질 때 하는 인사예요. 새해가 되기 전에만 써요."],
  ["年越[としこ]しそば","섣달그믐에 먹는 메밀국수","12월 31일 밤에 먹어요. 길게 이어지는 면처럼 한 해를 무사히 넘기라는 뜻이에요."],
  ["除夜[じょや]の鐘[かね]","섣달그믐 밤의 종소리","절에서 12월 31일 밤에 종을 108번 쳐요."],
  ["明[あ]けましておめでとうございます","새해 복 많이 받으세요","1월 1일 이후에 쓰는 새해 인사예요. 친구끼리는 あけおめ라고도 해요."],
  ["お年玉[としだま]","세뱃돈","일본에서도 새해에 어른이 아이에게 용돈을 줘요."],
  ["初詣[はつもうで]","새해 첫 참배","새해에 처음으로 신사나 절에 가서 한 해의 건강을 빌어요."],
  ["おせち料理[りょうり]","새해 명절 음식","찬합에 여러 음식을 담은 일본의 새해 음식이에요."],
  ["年賀状[ねんがじょう]","연하장","새해 인사를 적어 보내는 엽서예요. 1월 1일에 도착하도록 보내요."]]}
];
const mdOf=d=>pad(d.getMonth()+1)+"-"+pad(d.getDate());
const inWin=(ev,d)=>{ const m=mdOf(d); return ev.from<=ev.to?(m>=ev.from&&m<=ev.to):(m>=ev.from||m<=ev.to); };
const winDay=(ev,d)=>{ const y=d.getFullYear(), [fm,fd]=ev.from.split("-").map(Number); let st=new Date(y,fm-1,fd,12); if(st>d) st=new Date(y-1,fm-1,fd,12); return Math.max(0,Math.round((new Date(d.getFullYear(),d.getMonth(),d.getDate(),12)-st)/864e5)); };
/* 개발자 모드 미리보기: 주소 끝에 ?evpv=xmas 또는 ?evpv=newyear 를 붙여 열면 행사 기간처럼 보여요(?evpv=off 로 끔). 개발자 모드가 아니면 동작하지 않아요. */
try{ const q=new URLSearchParams(location.search).get("evpv"); if(q) sessionStorage.setItem("jp-evpv",q); }catch(e){}
const pvId=()=>{ try{ if(!document.body.classList.contains("dev-on")) return ""; const v=sessionStorage.getItem("jp-evpv"); return EVENTS.some(e=>e.id===v)?v:""; }catch(e){ return ""; } };
const activeEv=d=>{ const pv=pvId(); return pv?EVENTS.find(e=>e.id===pv):EVENTS.find(e=>inWin(e,d||new Date())); };
const evActive=id=>{ const e=activeEv(); return !!(e&&e.id===id); };
const nextEv=()=>{ const now=new Date(); now.setHours(12,0,0,0); let best=null; EVENTS.forEach(e=>{ const [fm,fd]=e.from.split("-").map(Number); for(const y of [now.getFullYear(),now.getFullYear()+1]){ const st=new Date(y,fm-1,fd,12); const n=Math.round((st-now)/864e5); if(n>0){ if(!best||n<best.n) best={e,n}; break; } } }); return best; };
const mdText=md=>{ const [m,d]=md.split("-").map(Number); return m+"월 "+d+"일"; };
function claimEv(){
  try{ const e=activeEv(); if(!e||pvId()) return false; const L=log(), now=new Date(); let any=false;
    for(let i=0;i<=winDay(e,now);i++){ const d=new Date(now); d.setDate(now.getDate()-i); if(studied(ds(d),L)){ any=true; break; } }
    if(!any) return false; const D=deco(); if(D.own.includes(e.id)) return false;
    D.own.push(e.id); saveDeco(D); try{ A().toast(e.name+" 한정 표지와 스티커를 받았어요! 꾸미기에서 바꿔 보세요"); }catch(x){} return true;
  }catch(x){ return false; } }
/* JLPT 합격 결과 발표일: 공식 공지가 나오면 date에 "YYYY-MM-DD"를 적어 주세요(비워 두면 안 보여요). 7일 전부터 발표 당일까지 홈에 한 줄 나와요. */
const JLPT_RESULTS=[{exam:"2026-12-06",date:""}];
const resultBanner=()=>{ const t=new Date(); t.setHours(12,0,0,0); for(const r of JLPT_RESULTS){ if(!r.date) continue; const [y,m,d]=r.date.split("-").map(Number); const n=Math.round((new Date(y,m-1,d,12)-t)/864e5); if(n<0||n>7) continue;
  return `<div class="dev"><span class="dst art">\u{1F4E3}</span><div><b>JLPT 결과 발표 ${n?"D-"+n:"오늘"}</b><small>${m}월 ${d}일 · ${n?"시험 보느라 수고했어요. 결과 확인할 때 같이 응원할게요":"결과는 공식 사이트에서 확인해요. 어떤 결과든 여기까지 온 게 대단해요"}</small></div></div>`; } return ""; };
function evBanner(){
  const now=new Date(), e=activeEv(now), D=deco(), rb=resultBanner();
  if(e){ const got=D.own.includes(e.id);
    return rb+`<div class="dev"><span class="dst art">${PACKS[e.id].st[0]}</span><div><b>${e.name} 한정 다이어리</b><small>${got?"한정 표지·스티커를 받았어요 · 꾸미기에서 바꿔 보세요":"오늘 공부하면 한정 표지와 스티커를 받아요 · "+mdText(e.to)+"까지"}</small></div></div>`; }
  const nx=nextEv(); if(nx&&nx.n<=(nx.e.pre||7)){ return rb+`<div class="dev"><span class="dst art">${PACKS[nx.e.id].st[0]}</span><div><b>${nx.e.name} 한정 다이어리</b><small>${mdText(nx.e.from)}부터 공부하면 받을 수 있어요 · D-${nx.n}</small></div></div>`; }
  return rb;
}
/* 한정 카드 표현의 한국어 발음, 그리고 설명 속 일본어(あけおめ 등)의 발음 */
const EVRD={"メリークリスマス！":"메리- 쿠리스마스","クリスマスイブ":"쿠리스마스 이부","クリスマスケーキ":"쿠리스마스 케-키","サンタさん":"산타상","プレゼント":"푸레젠토","ケンタッキー":"켄탓키-","雪[ゆき]":"유키","楽[たの]しいクリスマスを！":"타노시- 쿠리스마스오",
 "良[よ]いお年[とし]を":"요이 오토시오","年越[としこ]しそば":"토시코시 소바","除夜[じょや]の鐘[かね]":"조야노 카네","明[あ]けましておめでとうございます":"아케마시테 오메데토- 고자이마스","お年玉[としだま]":"오토시다마","初詣[はつもうで]":"하쓰모-데","おせち料理[りょうり]":"오세치 료-리","年賀状[ねんがじょう]":"넨가조-"};
const EVNOTE=[["サンタクロース","산타쿠로-스"],["ホワイトクリスマス","호와이토 쿠리스마스"],["あけおめ","아케오메"],["クリスマスプレゼント","쿠리스마스 푸레젠토"],["ケンタッキー","켄탓키-"]];
const noteKr=t=>{ let o=t; EVNOTE.forEach(([k,r])=>{ if(o.includes(k+"(")) return; o=o.split(k).join(k+"("+r+")"); }); return o; };
function evMemo(){
  const e=activeEv(); if(!e) return ""; const it=e.items[(pvId()?Math.floor(Date.now()/864e5):winDay(e,new Date()))%e.items.length], R=A().R, Es=A().E||E, rd=EVRD[it[0]]||"";
  return `<section class="h2cul"><div class="cnote"><i class="ctape" aria-hidden="true"></i><div class="chead"><span class="ctag">✎ ${e.tag}</span><span class="cno">${e.name} 한정</span></div><h3 class="ctit">${R(it[0])}</h3>${rd?`<p class="crd">읽기 · ${Es(rd)}</p>`:""}<p class="cbody"><b>${Es(it[1])}</b><br>${Es(noteKr(it[2]))}</p></div></section>`;
}
window.DIAEV={memo:evMemo,active:()=>!!activeEv(),id:()=>{ const e=activeEv(); return e?e.id:""; }};
/* ---------- 홈 카드: 이번 주 ---------- */
function cardHtml(){
  const L=log(), t=todayS(), got=studied(t,L), now=new Date(), mon=monday(now), cells=[];
  for(let i=0;i<7;i++){ const d=new Date(mon); d.setDate(mon.getDate()+i); const s=ds(d), isT=s===t, on=studied(s,L), fut=s>t;
    cells.push(`<div class="dwk${isT?" t":""}"><i>${on?stk(s,isT&&got&&!shown()?"new":""):`<span class="dst none${isT?" today":""}">${isT?"?":""}</span>`}</i><b>${DOW[i]}</b></div>`); }
  const n=monthCount(now.getFullYear(),now.getMonth(),L);
  setTimeout(markShown,1200); claimEv();
  const G=window.PATH&&PATH.giftInfo?PATH.giftInfo():null;
  let foot=`<p class="dmsg">${got?"스티커를 받았어요! 내일도 만나요":"공부하면 스티커를 받아요"}</p>`;
  if(G){
    if(G.pending) foot=`<div class="dgiftrow"><span>7일 연속 달성! 선물이 도착했어요</span><button type="button" class="dgift" data-gift="open">선물 받기</button></div>`;
    else { const left=Math.max(0,7-G.pos); foot=`<div class="dgoal"><div class="dgt"><span>${got?"스티커를 받았어요!":"공부하면 스티커를 받아요"}</span><b>${G.pos>=7?"선물 완주":"선물까지 "+left+"일"}</b></div><div class="dgbar"><i style="width:${Math.min(100,G.pos/7*100).toFixed(0)}%"></i></div></div>`; }
    if(G.titles) foot+=`<button type="button" class="dtit" data-gift="box">내 칭호 모음 ${G.titles}개 ›</button>`;
  }
  const streakChip=G&&G.s>0?`<span class="dstreak">연속 ${G.s}일</span>`:"";
  return `<section class="h2dia" data-cover="${deco().cover}"><div class="dhd"><b>공부 다이어리</b><button type="button" class="dmore" data-dia="open">${now.getMonth()+1}월 스티커 ${n}장 ›</button></div>
   ${evBanner()}<div class="dweek">${cells.join("")}</div>${foot}</section>`;
}
const shown=()=>{ try{ return localStorage.getItem("jp-dia-seen")===todayS(); }catch(e){ return false; } };
function markShown(){ try{ if(studied(todayS())) localStorage.setItem("jp-dia-seen",todayS()); }catch(e){} }

/* ---------- 전체 보기: 한 달 달력 ---------- */
let vy,vm,decoOpen=false;
function dlg(){ let d=document.getElementById("diaDlg"); if(!d){ d=document.createElement("dialog"); d.id="diaDlg"; document.body.appendChild(d);
  d.addEventListener("click",e=>{ if(e.target===d||e.target.closest("[data-diax]")){ d.close(); return; } if(e.target.closest("[data-diaco]")){ decoOpen=!decoOpen; paint(); return; }
    const cv=e.target.closest("[data-diacover]"); if(cv){ pick("cover",cv.dataset.diacover); return; }
    const pk=e.target.closest("[data-diapack]"); if(pk){ pick("pack",pk.dataset.diapack); return; }
    const mv=e.target.closest("[data-diam]"); if(mv){ vm+=+mv.dataset.diam; if(vm<0){ vm=11; vy--; } if(vm>11){ vm=0; vy++; } paint(); } }); }
  return d; }
function pick(kind,id){
  const D=deco(), item=(kind==="cover"?COVERS:PACKS)[id]; if(!item) return;
  if(!owns(D,id)){
    if(item.ev){ const e=EVENTS.find(x=>x.id===item.ev); try{ A().toast(e.name+" 기간("+mdText(e.from)+"~"+mdText(e.to)+")에 공부하면 받아요"); }catch(x){} return; }
    if(item.clr){ try{ A().toast((item.clr==="ALL"?"N5~N1을 모두":item.clr+"을(를)")+" 클리어하면 열려요"); }catch(e){} return; }
    if(item.lv){ try{ A().toast("레벨 "+item.lv+"이 되면 열려요 (지금 레벨 "+lvNow()+")"); }catch(e){} return; }
    buyAsk(kind,id,item); return;
  }
  D[kind]=id; saveDeco(D); paint(); try{ A().renderHome(); }catch(e){}
}
/* 사기 전에 한 번 더 물어봐요 (실수로 눌러서 씨앗이 나가지 않게) */
function buyAsk(kind,id,item){
  let bd=document.getElementById("diaBuy"); if(!bd){ bd=document.createElement("dialog"); bd.id="diaBuy"; document.body.appendChild(bd);
    bd.addEventListener("click",e=>{ if(e.target===bd||e.target.closest("[data-buyno]")){ bd.close(); return; }
      if(e.target.closest("[data-buyyes]")){ const k=bd.dataset.k, i=bd.dataset.i, it=(k==="cover"?COVERS:PACKS)[i]; bd.close(); if(!it) return;
        let ok=false; try{ ok=PATH.gift.spendSeeds(it.price); }catch(x){}
        if(!ok){ try{ A().toast("씨앗이 모자라요. 공부하면 씨앗을 모을 수 있어요"); }catch(x){} return; }
        const D=deco(); if(!D.own.includes(i)) D.own.push(i); D[k]=i; saveDeco(D); try{ A().toast(it.name+"을(를) 샀어요!"); }catch(x){}
        paint(); try{ A().renderHome(); }catch(x){} } }); }
  const have=(()=>{ try{ return PATH.gift.seeds(); }catch(e){ return 0; } })(), enough=have>=item.price;
  bd.dataset.k=kind; bd.dataset.i=id;
  const prev=kind==="cover"?`<span class="dcsw big" data-cover="${id}"></span>`:`<span class="dpks">${item.st.slice(0,6).map(x=>`<span class="dst art">${x}</span>`).join("")}</span>`;
  bd.innerHTML=`<div class="buyb"><div class="buypv">${prev}</div><h3>${item.name}</h3><p>${kind==="cover"?"표지":"스티커 팩"}를 씨앗 <b>${item.price}개</b>로 살까요?</p><p class="buyhv">내 씨앗 ${have}개${enough?` → 사고 나면 ${have-item.price}개`:" · 씨앗이 모자라요"}</p>
   <div class="buybt"><button type="button" class="pill" data-buyno>아니요</button><button type="button" class="pill on" data-buyyes ${enough?"":"disabled"}>${enough?"살게요":"씨앗 부족"}</button></div></div>`;
  if(!bd.open) bd.showModal(); }
function streak(){ try{ return A().streakDays(); }catch(e){ return 0; } }
function paint(){
  const d=dlg(), L=log(), t=todayS(), first=new Date(vy,vm,1), lead=(first.getDay()+6)%7, last=new Date(vy,vm+1,0).getDate(), cells=[];
  for(let i=0;i<lead;i++) cells.push('<div class="dday"></div>');
  for(let i=1;i<=last;i++){ const s=vy+"-"+pad(vm+1)+"-"+pad(i), on=studied(s,L), isT=s===t;
    cells.push(`<div class="dday${isT?" t":""}">${on?stk(s,""):`<span class="dst none${isT?" today":""}">${i}</span>`}</div>`); }
  const n=monthCount(vy,vm,L), isNow=vy===new Date().getFullYear()&&vm===new Date().getMonth(), D=deco();
  const seeds=()=>{ try{ return PATH.gift.seeds(); }catch(e){ return 0; } };
  const coverRow=Object.entries(COVERS).filter(([id,c])=>!c.ev||owns(D,id)||evActive(c.ev)).map(([id,c])=>{ const own=owns(D,id), on=D.cover===id; return `<button type="button" class="dco${on?" on":""}" data-diacover="${id}"><span class="dcsw" data-cover="${id}"></span><b>${c.name}</b><small>${on?"사용 중":own?"사용":c.ev?"행사 중 공부하면":c.clr?(c.clr+" 클리어 보상"):c.lv?"Lv."+c.lv+"에 열려요":"씨앗 "+c.price}</small></button>`; }).join("");
  const packRow=Object.entries(PACKS).filter(([id,p])=>!p.ev||owns(D,id)||evActive(p.ev)).map(([id,p])=>{ const own=owns(D,id), on=D.pack===id; return `<button type="button" class="dpk${on?" on":""}" data-diapack="${id}"><span class="dpks">${p.st.map(x=>`<span class="dst art">${x}</span>`).join("")}</span><span class="dpkt"><b>${p.name}</b><small>${p.desc}</small></span><em>${on?"사용 중":own?"사용":p.ev?"행사 중 공부하면":p.clr?"클리어 보상":p.lv?"Lv."+p.lv:"씨앗 "+p.price}</em></button>`; }).join("");
  const decoPanel=decoOpen?`<div class="ddeco"><div class="ddh"><b>꾸미기</b><span class="dseed">씨앗 ${seeds()}개</span></div><p class="dlab">표지</p><div class="dcos">${coverRow}</div><p class="dlab">스티커 팩</p><div class="dpks2">${packRow}</div><p class="sub" style="margin:8px 2px 0;font-size:12px">씨앗은 공부하고 연속 출석·주간 리그로 모을 수 있어요</p></div>`:"";
  d.innerHTML=`<div class="dh"><h2 style="margin:0">공부 다이어리</h2><button class="x" data-diax aria-label="닫기">×</button></div>
   <div class="db"><div class="dnav"><button type="button" data-diam="-1" aria-label="지난 달">‹</button><b>${vy}년 ${vm+1}월</b><button type="button" data-diam="1" aria-label="다음 달" ${isNow?"disabled":""}>›</button></div>
   <div class="dcal" data-cover="${D.cover}"><div class="ddow">${DOW.map(x=>`<span>${x}</span>`).join("")}</div><div class="dgrid">${cells.join("")}</div></div>
   <div class="dsum"><div><b>${n}장</b><span>이 달 스티커</span></div><div><b>${streak()}일</b><span>연속 공부</span></div></div>
   <button type="button" class="dcobtn${decoOpen?" on":""}" data-diaco>${decoOpen?"꾸미기 닫기":"꾸미기"}</button>${decoPanel}
   <p class="sub" style="margin:10px 2px 0;text-align:center">그날 문제를 하나라도 풀면 스티커가 붙어요</p></div>`;
}
function open(){ const n=new Date(); vy=n.getFullYear(); vm=n.getMonth(); decoOpen=false; paint(); const d=dlg(); if(!d.open) d.showModal(); }
document.addEventListener("click",e=>{ const b=e.target.closest&&e.target.closest("[data-dia=open]"); if(b){ e.preventDefault(); open(); } });

/* ---------- 프로필 아바타: 내가 가진 스티커 + 배경색 ---------- */
const BGS=["#fde8ef","#e3ecfb","#e4f5ea","#fff3d6","#ece3ff","#ffe6d6","#dff3f3","#ece8df"];
const AVK="jp-av";
const avConf=()=>{ try{ const a=A().LS.get(AVK,null)||{}; return {id:avSvg(a.id)?a.id:"",bg:Number.isInteger(a.bg)?((a.bg%BGS.length)+BGS.length)%BGS.length:0}; }catch(e){ return {id:"",bg:0}; } };
function avSvg(id){ const [pk,i]=String(id||"").split(":"); const p=PACKS[pk]; return p&&p.st[+i]?p.st[+i]:""; }
function avatarHtml(o,big,fallback){ const svg=avSvg(o&&o.av); if(!svg) return ""; const bg=BGS[((+(o&&o.bg)||0)%BGS.length+BGS.length)%BGS.length];
  return `<span class="cmav av${big?" big":""}" style="background:${bg}"><span class="avi">${svg}</span>${fallback||""}</span>`; }
function avDlg(done){
  let dl=document.getElementById("avDlg"); if(!dl){ dl=document.createElement("dialog"); dl.id="avDlg"; document.body.appendChild(dl); }
  const draw=()=>{ const c=avConf(), D=deco(), nm=(A().curProfile&&A().curProfile().name)||"나";
    const prev=avatarHtml({av:c.id,bg:c.bg},true)||`<span class="cmav big" style="--h:210">${String(nm).trim().slice(0,1).toUpperCase()||"?"}</span>`;
    dl.innerHTML=`<div class="dh"><h2 style="margin:0">내 아바타</h2><button class="x" data-avx aria-label="닫기">×</button></div><div class="avb"><div class="avpv">${prev}</div>
     <p class="dlab">배경색</p><div class="avbgs">${BGS.map((b,i)=>`<button type="button" class="avbg${i===c.bg?" on":""}" data-avbg="${i}" style="background:${b}" aria-label="배경색 ${i+1}"></button>`).join("")}</div>
     <p class="dlab">그림 <small>(스티커 팩을 사면 늘어나요)</small></p>
     ${Object.entries(PACKS).map(([pid,p])=>{ const own=owns(D,pid); return `<div class="avpk${own?"":" lock"}"><b>${p.name}${own?"":` <small>${p.clr?"클리어 보상":p.lv?"Lv."+p.lv:"씨앗 "+p.price}</small>`}</b><div class="avg">${p.st.map((s,i)=>`<button type="button" class="avs${c.id===pid+":"+i?" on":""}" data-avs="${pid}:${i}" aria-label="${p.name} ${i+1}"><span class="dst art">${s}</span></button>`).join("")}</div></div>`; }).join("")}
     <button type="button" class="avnone" data-avs="">그림 없이 이름 첫 글자로 보이기</button></div>`; };
  if(!dl._b){ dl._b=1; dl.addEventListener("click",e=>{ if(e.target===dl||e.target.closest("[data-avx]")){ dl.close(); if(dl._done) dl._done(); return; }
    const bg=e.target.closest("[data-avbg]"); if(bg){ const c=avConf(); A().LS.set(AVK,{id:c.id,bg:+bg.dataset.avbg}); draw(); try{ if(window.COMMUNITY) COMMUNITY.touch(); }catch(x){} return; }
    const s=e.target.closest("[data-avs]"); if(s){ const id=s.dataset.avs, c=avConf();
      if(id){ const pid=id.split(":")[0]; if(!owns(deco(),pid)){ try{ A().toast("이 팩은 아직 없어요. 다이어리 꾸미기에서 열 수 있어요"); }catch(x){} return; } }
      A().LS.set(AVK,{id,bg:c.bg}); draw(); try{ if(window.COMMUNITY) COMMUNITY.touch(); }catch(x){} } }); }
  dl._done=done; draw(); if(!dl.open) dl.showModal(); }
document.addEventListener("click",e=>{ const b=e.target.closest("[data-avpick]"); if(b) avDlg(()=>{ try{ A().openProf(); }catch(x){} }); });
function profAvatar(){ const c=avConf(), nm=(A().curProfile&&A().curProfile().name)||"나";
  const a=avatarHtml({av:c.id,bg:c.bg},true)||`<span class="cmav big" style="--h:210">${String(nm).trim().slice(0,1).toUpperCase()||"?"}</span>`;
  return `<button type="button" class="pfav" data-avpick aria-label="아바타 바꾸기">${a}<span class="pfavb">아바타 바꾸기</span></button>`; }

window.DIARY={avatarHtml,avConf,avDlg,profAvatar,cardHtml,open,catalog:()=>({buyable:[...Object.entries(COVERS),...Object.entries(PACKS)].filter(([k,v])=>v.price>0&&!v.lv&&!v.clr).map(x=>x[0])})};
})();
