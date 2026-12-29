/* SODDA KO'RINISH. Bosh sahifada avval bugungi vazifa turadi, pastki menyuda 3 ta tugma: Bugun, O'rganish, Reyting.
   Qolgan bo'limlar O'rganish ichida. Hech narsa o'chirilmagan: bu fayl olib tashlansa, eski ko'rinish qaytadi. */
(()=>{
const nav=document.querySelector("nav"),st=document.createElement("style");
st.textContent=`nav button[data-tab]{display:none;font-size:14px!important;letter-spacing:0!important}nav button[data-tab="bugun"],nav button[data-tab="okean"],nav button[data-tab="rank"]{display:block}nav #nb{left:56%!important;right:auto!important;width:max-content;min-width:0;display:block;max-width:none}
body:before{font-size:12px!important;margin-bottom:8px!important;opacity:.85}
#app.s-b{display:flex;flex-direction:column}#app.s-b>*{order:9;flex:none}#app.s-b>.b-t{order:1}#app.s-b>.sub,#app.s-b>.b-p,#app.s-b>.b-z{order:2}#app.s-b>.b-p{margin-bottom:14px}#app.s-b>[data-bv]{order:3}#app.s-b>[data-voc]{order:4}#app.s-b>.s-h{display:none}#app.s-b>.d-k{order:5;margin-top:22px}#app.s-b>.u-k{order:6;margin-top:22px}#app.s-b>#qb{order:7}
.s-g{display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-top:16px}.s-g button{background:var(--card);border-radius:20px;padding:16px 14px;min-height:148px;border-top:5px solid var(--r);display:flex;flex-direction:column}.s-g i{font-style:normal;font-size:36px;line-height:1.1}.s-g b{font-size:19px;line-height:1.2;margin-top:8px}.s-g small{color:var(--soft);font-size:14px;line-height:1.35;margin-top:3px}.s-g u{display:block;text-decoration:none;height:7px;border-radius:9px;background:var(--up);overflow:hidden;margin-top:auto}.s-g u em{display:block;height:100%;background:var(--ok);border-radius:9px}.s-g small+u{margin-top:10px}.s-g .s-w{grid-column:1/-1;min-height:0}
.s-d{background:none;margin-top:12px}.s-d>summary{list-style:none;display:flex;align-items:center;justify-content:space-between;gap:12px;cursor:pointer;background:var(--card);border-radius:14px;padding:12px 16px;min-height:54px;font-size:18px;font-weight:700}.s-d>summary::-webkit-details-marker{display:none}.s-d>summary:after{content:"▼";color:var(--main);font-size:14px}.s-d[open]>summary:after{content:"▲"}.s-d[open]{margin-bottom:22px}.s-d>summary~*:not(.grid){margin-top:12px}.s-d>.grid{margin-top:14px}`;
document.head.append(st);
const nb=document.createElement("button");nb.dataset.tab="okean";nb.innerHTML="<i>🌊</i>O'rganish";nav.append(nb);
const bg=nav.querySelector('[data-tab="bugun"]');bg?bg.after(nb):nav.prepend(nb);
/* Bo'limdagi natijani o'sha sahifaning o'zidan o'qiymiz, shunda yangi dars qo'shilsa, bu yer o'zgarmaydi */
const oqi=t=>{const s=show,a=tab,m=mode,G=window.GP;let h="";try{show=x=>{h=x};tab=t;mode="lessons";if(t==="learn"){if(G)G.toliq=1;learn()}else home()}catch(e){h=""}finally{show=s;tab=a;mode=m;if(G)G.toliq=0}
  const x=document.createElement("template");x.innerHTML=h;return x.content};
const hisob={learn(){const L=[...oqi("learn").querySelectorAll("[data-gl]")];return[L.filter(x=>x.classList.contains("done")).length,L.length,"dars"]},
  read(){let a=0,b=0;oqi("read").querySelectorAll(".fd small").forEach(x=>{const m=x.textContent.match(/(\d+) \/ (\d+)/);if(m){a+=+m[1];b+=+m[2]}});return[a,b,"kun"]},
  songs(){const m=oqi("songs").textContent.match(/(\d+) \/ (\d+)/);return m?[+m[1],+m[2],"qo'shiq"]:[0,0,""]}};
const B=[["learn","📚","Grammatika","Qoida, mashq, o'yin","#ffb938"],["read","📖","O'qish","Matn, maqola, kitoblar","#8fd19e"],["serial","🎬","Video","Multfilm, serial, kino","#ff9f7a"],["songs","🎵","Qo'shiqlar","Tinglang va tarjima qiling","#f0a6b4"],["podkast","🎧","Tinglash","Podkast, hikoya, TED","#a5abff"],["voc","📒","Lug'at","Har kuni 10 ta so'z","#7cc8ff"]];
function okean(){
  show(`<h1>O'rganish</h1><p class="sub">Bittasini tanlang.</p><div class="s-g">`+B.map(([t,i,n,z,r])=>{let q=null;try{q=hisob[t]&&hisob[t]()}catch(e){}
    return`<button ${t==="voc"?"data-voc":`data-tab="${t}"`} style="--r:${r}"><i>${i}</i><b>${n}</b><small>${q&&q[0]?`${q[0]} / ${q[1]} ${q[2]} tugadi`:z}</small>${q&&q[1]?`<u><em style="width:${q[0]?Math.max(4,q[0]/q[1]*100):0}%"></em></u>`:""}</button>`}).join("")+
    `<button class="s-w" data-tab="cefr" style="--r:#7ce0e0"><span class="row"><i>💎</i><span><b>CEFR kursi</b><br><small>Alohida kurs, ustoz ochib beradi</small></span></span></button></div>`,false)}
const oh=home;home=()=>tab==="okean"?okean():oh();
/* Uzun sahifalar: har mavzu yopiq turadi, bosilsa ochiladi. Qaysi biri ochiqligi eslab qolinadi */
const och={songs:{0:1},serial:{0:1},podkast:{0:1},rank:{}};
function yig(t){const O=och[t];if(!O)return;[...app.children].filter(x=>x.tagName==="H2").forEach((h,i)=>{
  const d=document.createElement("details"),s=document.createElement("summary");d.className="s-d";s.textContent=h.textContent;d.append(s);d.open=!!O[i];d.ontoggle=()=>{O[i]=d.open?1:0};
  let x=h.nextSibling;h.replaceWith(d);while(x&&x.tagName!=="H2"){const n=x.nextSibling;d.append(x);x=n}})}
const os=show;show=(h,ich)=>{os(h,ich);const gate=document.body.classList.contains("gate"),bosh=tab==="bugun"&&!inner&&!gate;app.classList.toggle("s-b",bosh);if(gate)return;
  if(bosh)app.querySelectorAll(":scope>h2").forEach(x=>{if(x.textContent==="Bugungi lug'at")x.className="s-h"});
  const bol=!["bugun","okean","rank"].includes(tab);nb.classList.toggle("on",bol||tab==="okean");
  if(!inner){yig(tab);if(bol)app.insertAdjacentHTML("afterbegin",`<button class="back" data-tab="okean">← O'rganish</button>`)}};
if(!inner)home();
})();
