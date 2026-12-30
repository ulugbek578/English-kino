/* SODDA KO'RINISH. Bosh sahifada avval bugungi vazifa turadi, pastki menyuda 3 ta tugma: Bugun, O'rganish, Reyting.
   Qolgan bo'limlar O'rganish ichida. Hech narsa o'chirilmagan: bu fayl olib tashlansa, eski ko'rinish qaytadi. */
(()=>{
const nav=document.querySelector("nav"),st=document.createElement("style");
st.textContent=`nav button[data-tab]{display:none;font-size:14px!important;letter-spacing:0!important}nav button[data-tab="bugun"],nav button[data-tab="okean"],nav button[data-tab="rank"]{display:block}nav #nb{left:56%!important;right:auto!important;width:max-content;min-width:0;display:block;max-width:none}
body:before{font-size:12px!important;margin-bottom:8px!important;opacity:.85}
#app.s-b{display:flex;flex-direction:column}#app.s-b>*{order:9;flex:none}#app.s-b>.b-t{order:1}#app.s-b>.sub,#app.s-b>.b-p,#app.s-b>.b-z{order:2}#app.s-b>.b-p{margin-bottom:14px}#app.s-b>[data-bv]{order:3}#app.s-b>[data-voc]{order:4}#app.s-b>.s-h{display:none}#app.s-b>.d-k{order:5;margin-top:22px}#app.s-b>.u-k{order:6;margin-top:22px}#app.s-b>#qb{order:7}
.s-g{display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-top:16px}.s-g button{background:var(--card);border-radius:20px;padding:16px 14px;min-height:148px;border-top:5px solid var(--r);display:flex;flex-direction:column}.s-g i{font-style:normal;font-size:36px;line-height:1.1}.s-g b{font-size:19px;line-height:1.2;margin-top:8px}.s-g small{color:var(--soft);font-size:14px;line-height:1.35;margin-top:3px}.s-g u{display:block;text-decoration:none;height:7px;border-radius:9px;background:var(--up);overflow:hidden;margin-top:auto}.s-g u em{display:block;height:100%;background:var(--ok);border-radius:9px}.s-g small+u{margin-top:10px}.s-g .s-w{grid-column:1/-1;min-height:0}.s-g .s-k{background:linear-gradient(120deg,#7a2f55,#43306f);min-height:0}.s-g .s-k b{font-size:23px;margin:0}.s-g .s-k small{color:#f3dcea}.s-g .s-k i{font-size:50px}.s-g .s-k u{margin-top:12px;background:#0004}
.s-d{background:none;margin-top:12px}.s-d>summary{list-style:none;display:flex;align-items:center;justify-content:space-between;gap:12px;cursor:pointer;background:var(--card);border-radius:14px;padding:12px 16px;min-height:54px;font-size:18px;font-weight:700}.s-d>summary::-webkit-details-marker{display:none}.s-d>summary:after{content:"▼";color:var(--main);font-size:14px}.s-d[open]>summary:after{content:"▲"}.s-d[open]{margin-bottom:22px}.s-d>summary~*:not(.grid){margin-top:12px}.s-d>.grid{margin-top:14px}`;
document.head.append(st);
/* QISH BEZAGI: faqat Bugun, O'rganish va Reyting sahifalarida. Dars, qo'shiq va boshqa ichki sahifalarda o'zi yo'qoladi. Dekabr, yanvar va fevralda ko'rinadi, mart kelsa o'zi o'chadi */
const QISH=[11,0,1].includes(new Date().getMonth());let bezak=()=>{};
if(QISH){
  const sv=(w,h,x)=>`url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' width='${w}' height='${h}' viewBox='0 0 ${w} ${h}'>${x}</svg>`)}")`;
  const archa=(x,y,k,a,b)=>`<g transform='translate(${x} ${y}) scale(${k})'><rect x='-4' y='-10' width='8' height='12' fill='#5b4030'/>${[[0,34],[-22,28],[-43,21]].map(([d,w])=>`<path d='M0 ${d-48}L${w} ${d-8}Q0 ${d+1} ${-w} ${d-8}Z' fill='${a}'/><path d='M0 ${d-48}L${w*.52} ${d-27}Q${w*.3} ${d-20} ${w*.16} ${d-27}Q0 ${d-17} ${-w*.18} ${d-26}Q${-w*.36} ${d-20} ${-w*.52} ${d-27}Z' fill='${b}'/>`).join("")}</g>`;
  const orman=sv(390,190,`<path d='M0 120Q90 78 190 108T390 92V190H0Z' fill='#1b3152'/>`+[[30,128,.7],[78,118,.55],[122,116,.62],[262,116,.56],[306,110,.7],[352,108,.6]].map(([x,y,k])=>archa(x,y,k,"#1d4a52","#8fb0d0")).join("")+`<path d='M0 150Q100 112 210 142T390 128V190H0Z' fill='#2b4a74'/>`+archa(20,172,1.15,"#1f6b55","#eaf4ff")+archa(68,176,.8,"#25785f","#eaf4ff")+archa(328,170,.85,"#25785f","#eaf4ff")+archa(372,172,1.2,"#1f6b55","#eaf4ff")+`<path d='M0 176Q110 152 220 172T390 164V190H0Z' fill='#dcebfb'/>`);
  const RG=["#ffcf5c","#ff7a7a","#7ce0a3","#7cc8ff","#e7a3e0"],sim=Array.from({length:3},(_,k)=>`${k?"":"M0 3"}Q${k*130+65} 29 ${(k+1)*130} 3`).join("");
  const chiroq=q=>sv(390,40,(q?"":`<path d='${sim}' fill='none' stroke='#4a6a8c' stroke-width='1.6'/>`)+Array.from({length:15},(_,n)=>{if(n%2!==q)return"";const t=(n%5+.5)/5,x=Math.floor(n/5)*130+t*130,y=3+2*t*(1-t)*26;return`<circle cx='${x}' cy='${y+7}' r='8' fill='${RG[n%5]}' opacity='.25'/><rect x='${x-2}' y='${y-1}' width='4' height='4' rx='1' fill='#8aa3bf'/><ellipse cx='${x}' cy='${y+7}' rx='3.8' ry='5' fill='${RG[n%5]}'/>`}).join(""));
  /* Ikki yon: qor bosgan archa shoxlari, qizil mevalar va sharlar */
  const shox=(y,w,c)=>`<path d='M-2 ${y}Q${w*.55} ${y-1} ${w} ${y+13}Q${w*.5} ${y+15} -2 ${y+11}Z' fill='${c}'/><path d='M${w*.3} ${y+9}l1.5 6M${w*.55} ${y+11}l1.5 5M${w*.78} ${y+11.5}l1.5 4' stroke='${c}' stroke-width='1.6' stroke-linecap='round'/><path d='M-2 ${y-3}Q${w*.55} ${y-5} ${w+.5} ${y+12}Q${w*.72} ${y+5} ${w*.55} ${y+6.5}Q${w*.4} ${y+3} ${w*.24} ${y+5}Q${w*.1} ${y+2} -2 ${y+4}Z' fill='#f2f8ff'/>`;
  const uchqun=sv(24,176,`<rect width='3' height='176' fill='#4a3528'/>`+[[-22,17],[0,14],[22,17],[44,13],[66,17],[88,14],[110,17],[132,13],[154,17],[176,14]].map(([y,w],n)=>shox(y,w,n%2?"#1f6b55":"#2a8566")).join("")+`<g><circle cx='7' cy='40' r='3.6' fill='#e5484d'/><circle cx='5.8' cy='38.8' r='1.1' fill='#ffd6d6'/><circle cx='7.5' cy='106' r='3.6' fill='#ffc24a'/><circle cx='6.3' cy='104.8' r='1.1' fill='#fff3d6'/><circle cx='6.5' cy='150' r='3.2' fill='#5ab0ff'/><circle cx='5.5' cy='149' r='1' fill='#e6f3ff'/></g>`);
  /* Tepada qor va muzchalar, kartalar ustida yupqa qor */
  const muz=sv(130,30,`<g fill='#bfe0fb' opacity='.85'>${[[9,15],[24,9],[38,20],[57,11],[71,17],[88,8],[102,21],[119,12]].map(([x,h])=>`<path d='M${x-4} 5L${x} ${7+h}L${x+4} 5Z'/>`).join("")}</g><path d='M0 0H130V8Q120 13 110 8T90 9T68 8T46 9T24 8T0 8Z' fill='#f2f8ff'/>`);
  const qorcha=sv(120,14,`<path d='M0 14V8Q14 0 30 6T62 5T92 6T120 8V14Q108 9 98 13T76 11T52 13T26 11T0 14Z' fill='#f2f8ff'/>`);
  const uyum=sv(390,16,`<path d='M0 16V8Q25 1 52 7T110 6T170 8T232 5T292 8T345 5T390 8V16Z' fill='#e6f1fd'/>`);
  const qs=document.createElement("style");qs.textContent=`html{background:var(--bg)}@media(min-width:900px){.qor .y,.qor .z{zoom:1.7}}body.qish{--card:#1d2c49;--up:#2a3d60;--line:#34496e;--soft:#b9c6da;background:none;position:relative;z-index:0;padding-top:52px}.qor{display:none;pointer-events:none;position:fixed;inset:0;overflow:hidden}.qish .qor{display:block}.qor.a{z-index:-1;background:linear-gradient(#132347,#0f1a30 45%,#132540)}
.qor .o{position:absolute;left:0;right:0;bottom:calc(60px + env(safe-area-inset-bottom));height:190px;background:${orman} 50% 100%/390px 190px repeat-x}.qor .y,.qor .z{position:absolute;top:0;bottom:0;width:24px;background:${uchqun} 0 0/18px 132px repeat-y}.qor .y{left:0}.qor .z{right:0;transform:scaleX(-1)}
.qg{display:none;position:absolute;left:0;right:0;top:0;height:52px;pointer-events:none;background:${muz} 50% 0/130px 30px repeat-x,${chiroq(0)} 50% 10px/390px 40px repeat-x}.qish .qg{display:block}.qg:after{content:"";position:absolute;inset:0;background:${chiroq(1)} 50% 10px/390px 40px repeat-x}
.qish .b-c.nav,.qish .s-k{position:relative}.qish .b-c.nav:before,.qish .s-k:before{content:"";position:absolute;left:8px;right:8px;top:-9px;height:14px;background:${qorcha} 0 0/120px 14px repeat-x;border-radius:9px 9px 0 0;pointer-events:none}.qish nav{border-top:0}.qish nav:before{content:"";position:absolute;left:0;right:0;top:-9px;height:16px;background:${uyum} 50% 0/390px 16px repeat-x;pointer-events:none}.qish nav button{padding-top:5px}
.qor s{position:absolute;top:-12px;border-radius:50%;background:#fff}@media(prefers-reduced-motion:no-preference){.qor s{animation:qt linear infinite}.qg:after{animation:qc 1.6s ease-in-out infinite alternate}}@keyframes qt{to{transform:translate(var(--x),105vh)}}@keyframes qc{to{opacity:.25}}@media(prefers-reduced-motion:reduce){.qor s{top:var(--t)}}`;
  document.head.append(qs);
  const dona=(n,min,max,op)=>Array.from({length:n},(_,i)=>{const r=min+Math.random()*(max-min),t=9+Math.random()*9;return`<s style="left:${((i+Math.random())/n*100).toFixed(1)}%;width:${r.toFixed(1)}px;height:${r.toFixed(1)}px;opacity:${op};--x:${(Math.random()*60-30).toFixed(0)}px;--t:${(Math.random()*80).toFixed(0)}%;animation-duration:${t.toFixed(1)}s;animation-delay:-${(Math.random()*t).toFixed(1)}s"></s>`}).join("");
  document.body.insertAdjacentHTML("afterbegin",`<div class="qor a" aria-hidden="true"><div class="o"></div><div class="y"></div><div class="z"></div>${dona(22,3,6,.8)}</div><div class="qg" aria-hidden="true"></div>`);
  bezak=()=>document.body.classList.toggle("qish",!inner&&["bugun","okean","rank"].includes(tab)&&!document.body.classList.contains("gate"));
}
const nb=document.createElement("button");nb.dataset.tab="okean";nb.innerHTML="<i>🌊</i>O'rganish";nav.append(nb);
const bg=nav.querySelector('[data-tab="bugun"]');bg?bg.after(nb):nav.prepend(nb);
/* Bo'limdagi natijani o'sha sahifaning o'zidan o'qiymiz, shunda yangi dars qo'shilsa, bu yer o'zgarmaydi */
const oqi=t=>{const s=show,a=tab,m=mode,G=window.GP;let h="";try{show=x=>{h=x};tab=t;mode="lessons";if(t==="learn"){if(G)G.toliq=1;learn()}else home()}catch(e){h=""}finally{show=s;tab=a;mode=m;if(G)G.toliq=0}
  const x=document.createElement("template");x.innerHTML=h;return x.content};
const hisob={learn(){const L=[...oqi("learn").querySelectorAll("[data-gl]")];return[L.filter(x=>x.classList.contains("done")).length,L.length,"dars"]},
  read(){let a=0,b=0;oqi("read").querySelectorAll(".fd small").forEach(x=>{const m=x.textContent.match(/(\d+) \/ (\d+)/);if(m){a+=+m[1];b+=+m[2]}});return[a,b,"kun"]},
  songs(){const m=oqi("songs").textContent.match(/(\d+) \/ (\d+)/);return m?[+m[1],+m[2],"qo'shiq"]:[0,0,""]}};
/* English Books: library.html dagi kitoblar (Jane Eyre 10 bob, Jasur, Drakula 15 bob) */
const kitob=()=>{const J=(load("library-1",{}).jane||{}).done||{},Y=(load("jasur-1",{}).jasur||{}).done||{},X=(load("drakula-1",{}).drakula||{}).done||{},Z=["piter","oz","alisa"].flatMap(k=>Object.values((load(k+"-1",{})[k]||{}).done||{})),n=[...Object.values(J),...Object.values(Y),...Object.values(X),...Z].filter(x=>x&&["o","s","t","v","g"].every(k=>x[k])).length;
  return`<button class="s-w s-k" data-kitob style="--r:#f0a6b4"><span class="row"><i>📕</i><span><b lang="en">English Books</b><br><small>${n?`${n} ta bob o'qildi`:"Inglizcha kitoblar, rasmli va ovozli: Peter Pan, Oz, Alisa, Drakula"}</small></span></span></button>`};
document.addEventListener("click",e=>{if(e.target.closest("[data-kitob]"))location.href="library.html";if(e.target.closest("[data-abc]"))location.href="abc.html"});
/* Shadowing (shadowing.html): Long videos va Short videos */
const soya=()=>{const n=Object.values(load("shadowing-1",{}).v||{}).filter(x=>x&&x.ok).length;return`<button class="s-w s-k" data-soya style="--r:#ff7a45;background:linear-gradient(120deg,#b8431a,#6b2447)"><span class="row"><i>🗣</i><span><b lang="en">Shadowing</b><br><small>${n?`${n} ta dars tugadi`:"Eshiting va takrorlang: uzun va qisqa videolar, lug'at, o'yin"}</small></span></span></button>`};
document.addEventListener("click",e=>{if(e.target.closest("[data-soya]"))location.href="shadowing.html"});
/* ABC sayohati (abc.html): faqat 1-sinf o'quvchisi va ustozga ko'rinadi */
const abc=()=>{const m=load("ek_me",{})||{};if(!/^1(-|$)/.test(String(m.sinf||""))&&!m.adm)return"";const D=load("abc-1",{}).d||{},n=Object.keys(D).filter(k=>Object.keys(D[k]).length>=(+k===30?8:+k%7===0&&+k<28?7:9)).length;return`<button class="s-w s-k" data-abc style="--r:#ffd166;background:linear-gradient(120deg,#e2622c,#c93a68)"><span class="row"><i>🦉</i><span><b>1-sinf uchun</b><br><small>${n?`ABC sayohati: ${n} / 30 kun. Gogo multfilmlari ham shu yerda`:"Faqat 1-sinflar uchun: ABC sayohati va Gogo multfilmlari"}</small></span></span></button>`};
const B=[["learn","📚","Grammatika","Qoida, mashq, o'yin","#ffb938"],["read","📖","O'qish","Matn va maqolalar","#8fd19e"],["serial","🎬","Video","Multfilm, serial, kino","#ff9f7a"],["songs","🎵","Qo'shiqlar","Tinglang va tarjima qiling","#f0a6b4"],["podkast","🎧","Tinglash","Podkast, hikoya, TED","#a5abff"],["voc","📒","Lug'at","Har kuni 10 ta so'z","#7cc8ff"]];
function okean(){
  show(`<h1>O'rganish</h1><p class="sub">Bittasini tanlang.</p><div class="s-g">`+abc()+soya()+kitob()+B.map(([t,i,n,z,r])=>{let q=null;try{q=hisob[t]&&hisob[t]()}catch(e){}
    return`<button ${t==="voc"?"data-voc":`data-tab="${t}"`} style="--r:${r}"><i>${i}</i><b>${n}</b><small>${q&&q[0]?`${q[0]} / ${q[1]} ${q[2]} tugadi`:z}</small>${q&&q[1]?`<u><em style="width:${q[0]?Math.max(4,q[0]/q[1]*100):0}%"></em></u>`:""}</button>`}).join("")+
    `<button class="s-w" data-tab="cefr" style="--r:#7ce0e0"><span class="row"><i>💎</i><span><b>CEFR kursi</b><br><small>Alohida kurs, ustoz ochib beradi</small></span></span></button></div>`,false)}
const oh=home;home=()=>tab==="okean"?okean():oh();
/* Uzun sahifalar: har mavzu yopiq turadi, bosilsa ochiladi. Qaysi biri ochiqligi eslab qolinadi */
const och={songs:{0:1},serial:{0:1},podkast:{0:1},rank:{}};
function yig(t){const O=och[t];if(!O)return;[...app.children].filter(x=>x.tagName==="H2").forEach((h,i)=>{
  const d=document.createElement("details"),s=document.createElement("summary");d.className="s-d";s.textContent=h.textContent;d.append(s);d.open=!!O[i];d.ontoggle=()=>{O[i]=d.open?1:0};
  let x=h.nextSibling;h.replaceWith(d);while(x&&x.tagName!=="H2"){const n=x.nextSibling;d.append(x);x=n}})}
const os=show;show=(h,ich)=>{os(h,ich);bezak();const gate=document.body.classList.contains("gate"),bosh=tab==="bugun"&&!inner&&!gate;if(tab==="yol"&&!inner){nb.classList.remove("on");return}app.classList.toggle("s-b",bosh);if(gate)return;
  if(bosh)app.querySelectorAll(":scope>h2").forEach(x=>{if(x.textContent==="Bugungi lug'at")x.className="s-h"});
  const bol=!["bugun","okean","rank"].includes(tab);nb.classList.toggle("on",bol||tab==="okean");
  if(!inner){yig(tab);if(bol)app.insertAdjacentHTML("afterbegin",`<button class="back" data-tab="okean">← O'rganish</button>`)}};
/* Kitobdan qaytganda shu sahifa ochiladi */
if(new URLSearchParams(location.search).get("tab")==="okean")tab="okean";
if(!inner)home();
})();
