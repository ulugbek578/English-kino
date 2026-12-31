/* Ball, reyting va admin panel. Manzil index.html dagi FL_API da (Google Apps Script, /exec bilan tugaydi). Bo'sh bo'lsa, bu qism o'chiq turadi. Ballar serverda hisoblanadi. */
(()=>{
const API=window.FL_API||"";
/* Kino, podkast, TED: oxirida lug'at testi (ball shu test uchun) */
const oo=open_;open_=i=>{oo(i);const m=MEDIA[tab].items[i],sh=a=>a.map(x=>[Math.random(),x]).sort((x,y)=>x[0]-y[0]).map(x=>x[1]);
  $("[data-seen]").insertAdjacentHTML("beforebegin",`<h2>Test: so'zlarni eslaysizmi?</h2><div id="quiz"></div>`);
  quiz(sh(m.w).map(w=>{const o=sh([w[1],...sh(m.w.filter(x=>x[1]!==w[1])).slice(0,2).map(x=>x[1])]);return[w[0],o,o.indexOf(w[1])]}),"v"+m.id)};
if(!API)return;
const init=()=>window.Telegram&&Telegram.WebApp&&Telegram.WebApp.initData||"";
let me=load("ek_me",null),sent=load("ek_sent",{}),busy=0,per="w",wait=0;
/* k, o, j ni server Haftalik fayli o'rnatilgandan keyin biladi (javobda v:2 keladi) */
const P={d:"Bugun",k:"Kecha",w:"Bu hafta",o:"O'tgan hafta",m:"Oy",y:"Yil",j:"Jami"};let v2=load("ek_v2",0);
const st=document.createElement("style");st.textContent=`#rw{display:flex;gap:8px;justify-content:flex-end;margin:0 0 14px}#rk,#ad{background:var(--up);border:2px solid var(--main);border-radius:99px;padding:8px 16px;font-size:15px;font-weight:700;min-height:44px}#rk b{color:var(--main)}
.rt{display:flex;align-items:center;gap:12px;background:var(--card);border-radius:14px;padding:12px 14px;margin:8px 0}.rt>b:first-child{min-width:38px;font-size:22px;text-align:center}.rt span{flex:1;min-width:0}.rt small{display:block;color:var(--soft);font-size:14px}.rt i{font-style:normal;font-weight:800;color:var(--main);font-size:19px}.rt.me{outline:2px solid var(--main)}
.rf .two{gap:12px}.rf label{display:block}.at{display:grid;grid-template-columns:repeat(2,1fr);gap:10px;margin:12px 0}.at div{background:var(--card);border-radius:14px;padding:12px 14px}.at b{display:block;font-size:26px;color:var(--main)}.gate #rw,.gate nav,#rw:has([hidden]){display:none}.wl{background:linear-gradient(135deg,#3b2a5e,#1d3a5c);border-radius:20px;padding:20px 18px;margin-bottom:20px}.wl h1{font-size:25px;margin-bottom:8px}.wl .ic{font-size:26px;letter-spacing:10px;margin-top:10px}nav button{position:relative;font-size:12px!important;min-width:0}#nb{position:absolute;top:3px;left:54%;background:var(--main);color:var(--on);font-weight:800;font-size:11px;line-height:1.5;padding:0 6px;border-radius:9px}button.rt{width:100%;text-align:left}
.rf input,.rf select,.rf textarea{font:inherit;color:inherit;width:100%;background:var(--bg);border:1px solid var(--line);border-radius:12px;padding:12px 14px;margin:6px 0 14px}`;document.head.append(st);
const rw=document.createElement("div");rw.id="rw";rw.innerHTML=`<button id="ad" hidden>⚙️ Admin</button>`;document.querySelector("#app").before(rw);const ad=$("#ad"),bt=document.createElement("button");bt.dataset.tab="rank";$("nav").append(bt);const oh=home;home=()=>tab==="rank"?board():oh();
const pill=()=>{bt.innerHTML=`<i>🏆</i>Reyting${me?`<b id="nb" aria-label="Bu hafta ${me.w} ball">${me.w}</b>`:""}`;ad.hidden=!(me&&me.adm)};
const call=async o=>{const r=await fetch(API,{method:"POST",body:JSON.stringify({init:init(),...o})});return r.json()};
const items=()=>{const o={},g=load("ek_less",{}),d=load("ek_done",{}),u=load("speed-reading-24",{}).u||{};
  for(const k in g)o["g"+k]=g[k];for(const k in d)if(!/^(rev|m)/.test(k))o[k]=1;
  for(const k in u){const x=u[k]&&u[k].d||{},v=(x.t?1:0)|(x.q?2:0);if(v)o["r"+k]=v}
  /* Multfilm seriallar (mashqda 5 tadan 3 ta) va Vocabulary kunlik testi. Server Qahramon kodini olgach yuboriladi */
  if(me&&me.bq){const c=load("multkino",{}),V=load("voc-1",{}).d||{};for(const k in c)if(/^[\w-]{11}$/.test(k)&&c[k]>=3)o["c"+k]=1;for(const n in V)if(V[n]&&V[n].t)o["d"+n]=1}
  return o};
/* ---------- UNVONLAR ---------- Jami ballga qarab beriladi, ball sarflanmaydi. [kerakli ball, belgi, o'zbekcha, inglizcha] */
const UNV=[[0,"🌱","Boshlovchi","Beginner"],[1000,"🔎","Izlanuvchi","Explorer"],[3000,"📘","Bilimdon","Scholar"],[7000,"⭐","Zukko","Bright Star"],[15000,"🎓","Ustoz yordamchisi","Teacher's Helper"],[30000,"🏆","Chempion","Champion"],[50000,"👑","Future Leader","Future Leader"]];
const uno=b=>UNV.reduce((a,x,i)=>b>=x[0]?i:a,0),son=n=>String(n).replace(/\B(?=(\d{3})+$)/g," ");
const put=m=>{if(m){me=m;save("ek_me",me);tabrik()}pill()};
/* Yangi unvon olinganda bir marta tabriklaymiz */
function tabrik(){const n=uno(me.jami||0),e=load("ek_unvon",-1);if(n===e||me.adm)return;save("ek_unvon",n);if(n<=e||!n)return;
  const u=UNV[n],d=document.createElement("div");d.className="u-t";d.setAttribute("role","dialog");d.setAttribute("aria-label","Yangi unvon");d.innerHTML=`<div>${[...Array(26)].map((_,i)=>`<s style="left:${i*37%100}%;background:${["#ffb938","#7ce0a3","#7cc8ff","#ff9ccb"][i%4]};animation-delay:${i%9*.13}s"></s>`).join("")}<i>${u[1]}</i><small>Yangi unvon!</small><h2>${esc(u[2])}</h2><p lang="en">${esc(u[3])}</p><p>Tabriklaymiz, ${esc(me.ism)}! Siz ${son(me.jami)} ball yig'dingiz.</p><button class="btn">Rahmat!</button></div>`;
  document.body.append(d);d.querySelector("button").onclick=()=>d.remove();d.querySelector("button").focus()}
/* Bugun va Reyting sahifasidagi unvon kartasi */
const ukarta=()=>{if(!me)return"";const j=me.jami||0,n=uno(j),u=UNV[n],k=UNV[n+1];return`<div class="u-k"><i>${u[1]}</i><div><b>${esc(u[2])}</b> <span lang="en">${esc(u[3])}</span><div class="u-p"><em style="width:${k?Math.max(2,(j-u[0])/(k[0]-u[0])*100):100}%"></em></div><small>${k?`"${esc(k[2])}" ${k[1]} unvoniga ${son(k[0]-j)} ball qoldi`:"Eng yuqori unvon sizniki!"}</small></div></div>`};
window.UNVON={karta:ukarta};
const uhow=()=>`<h2>Unvonlar</h2><p class="meta">Jami ballingizga qarab beriladi. Ball kamaymaydi, unvon yo'qolmaydi.</p>${UNV.map((x,i)=>{const h=me?uno(me.jami||0):-1;return`<div class="rt ${i===h?"me":""}"><b>${x[1]}</b><span><strong>${esc(x[2])}</strong><small lang="en">${esc(x[3])}</small></span><i>${i<=h?"✓":son(x[0])}</i></div>`}).join("")}`;
/* Ro'yxatdagi ismlar yonida unvon: jami ballar ro'yxatidan olinadi (birinchi 50 ta), 5 daqiqa eslab qolinadi */
let JAM=null,jv=0;async function jamlar(){if(!v2)return{};if(JAM&&Date.now()-jv<3e5)return JAM;try{const r=await call({act:"top",p:"j"});if(r.list){const m={};r.list.forEach(([,a,c,b])=>{const k=a+"|"+c;m[k]=k in m?-1:b});JAM=m;jv=Date.now()}}catch(e){}return JAM||{}}
const ust=document.createElement("style");ust.textContent=`.u-k{display:flex;align-items:center;gap:14px;background:linear-gradient(120deg,#3b2a5e,#1d3a5c);border-radius:18px;padding:13px 16px;margin:10px 0 14px}.u-k>i{font-style:normal;font-size:38px;line-height:1}.u-k>div{flex:1;min-width:0}.u-k b{font-size:19px}.u-k span{color:#cfd9ea;font-size:15px}.u-k small{color:#cfd9ea;font-size:14px}.u-p{height:9px;border-radius:9px;background:#0005;overflow:hidden;margin:7px 0 5px}.u-p em{display:block;height:100%;background:var(--main);border-radius:9px}.rt .u-n{color:var(--main);font-weight:700}
.u-t{position:fixed;inset:0;z-index:20;background:#060b14d9;display:grid;place-items:center;padding:20px}.u-t>div{position:relative;overflow:hidden;background:linear-gradient(160deg,#4a3376,#1d3a5c);border:2px solid var(--main);border-radius:26px;padding:30px 24px;text-align:center;max-width:380px;width:100%}.u-t i{font-style:normal;font-size:84px;line-height:1.1;display:block}.u-t small{color:var(--main);font-weight:800;font-size:18px}.u-t h2{font-size:32px;margin:4px 0 0;line-height:1.15}.u-t p{margin:6px 0 0;color:#dbe4f2}.u-t .btn{margin-top:20px}.u-t>div>:not(s){position:relative}.u-t s{position:absolute;top:-14px;width:9px;height:14px;border-radius:2px;opacity:0}
@media(prefers-reduced-motion:no-preference){.u-t i{animation:ui .8s cubic-bezier(.3,1.6,.5,1)}.u-t s{animation:us 2.6s linear infinite}}@keyframes ui{0%{transform:scale(.2) rotate(-25deg)}}@keyframes us{0%{opacity:1}to{transform:translateY(520px) rotate(420deg);opacity:.2}}`;document.head.append(ust);
async function sync(){if(!me||!init()||busy||window.AKK&&AKK.tek())return;
  const all=items(),it={},n=load("ek_act",0);for(const k in all)if((sent[k]||0)<all[k]||(k[0]==="r"&&(sent[k]||0)!==all[k]))it[k]=all[k];
  if(!n&&!Object.keys(it).length)return;busy=1;
  try{const r=await call({act:"add",it,n});if(r.me){Object.assign(sent,it);save("ek_sent",sent);save("ek_act",Math.max(0,load("ek_act",0)-n));put(r.me);if(r.got)toast("+"+r.got+" ball ⭐")}
    else if(r.err==="kanal")kanal();
    else if(r.err==="reg"){me=null;sent={};save("ek_sent",sent);localStorage.removeItem("ek_me");pill()}}catch(e){}busy=0}
/* Majburiy kanal: a'zolikni server tekshiradi, a'zo bo'lmaguncha ilova yopiq turadi */
const KANAL="future_leader01";let ka=0;
function kanal(){ka=1;own=1;show(`<div class="wl"><h1>📢 Avval kanalga qo'shiling</h1><p>Botdan foydalanish uchun Future Leaders kanaliga a'zo bo'ling. Yangiliklar va e'lonlar shu yerda chiqadi.</p></div><button class="btn" id="kq">📢 Kanalga a'zo bo'lish</button><button class="btn alt" id="kt">✅ A'zo bo'ldim, tekshirish</button><p id="kx" role="status" style="font-weight:700"></p>`,false);own=0;
  $("#kq").onclick=()=>{const u="https://t.me/"+KANAL,w=window.Telegram&&Telegram.WebApp;try{w.openTelegramLink(u)}catch(e){location.href=u}};
  $("#kt").onclick=()=>tekshir(1)}
async function tekshir(ayt){const x=$("#kx"),b=$("#kt");if(!x||b.disabled)return;b.disabled=true;if(ayt)x.textContent="Tekshirilmoqda…";let r=null;try{r=await call({act:"me"})}catch(e){}b.disabled=false;
  if(!r||r.err==="band"){if(ayt)x.textContent="Tekshirib bo'lmadi. Birozdan keyin qayta bosing.";return}
  if(r.err==="kanal"){if(ayt)x.textContent="Siz hali a'zo emassiz. Avval kanalga qo'shiling.";return}
  ka=0;if(window.AKK&&(r.me||r.err==="reg")&&AKK.hal(r.me))return;if(r.me){put(r.me);home();sync()}else{if(r.err==="reg")me=null;home()}}
document.addEventListener("visibilitychange",()=>{if(!document.hidden&&ka)tekshir(0)});
function toast(t){const p=$("#tt");if(p)p.remove();const e=document.createElement("div");e.id="tt";e.textContent=t;e.setAttribute("role","status");e.style.cssText="position:fixed;left:50%;top:14px;transform:translateX(-50%);background:var(--main);color:var(--on);font-weight:800;font-size:18px;padding:10px 22px;border-radius:18px;max-width:92vw;width:max-content;z-index:9";document.body.append(e);setTimeout(()=>e.remove(),2200)}
/* Mashq tugaganini sezish: natija saqlanganda +1 (video tugmasi hisoblanmaydi) */
let vid=0;document.addEventListener("click",e=>{const x=e.target.closest("button");vid=x&&x.dataset.seen?1:0},true);
const set=Storage.prototype.setItem;Storage.prototype.setItem=function(k,v){set.call(this,k,v);
  if((k==="ek_less"||k==="ek_done")&&!vid)set.call(this,"ek_act",Math.min(10,load("ek_act",0)+1));
  if(k==="ek_less"||k==="ek_done"){clearTimeout(wait);wait=setTimeout(sync,900)}};
const how=`<h2>Ball qanday yig'iladi?</h2><div class="card"><p>📚 Grammatika mashqi: har ⭐ uchun 5 ball</p><p>📖 O'qish: matn 15, savollari 15 ball</p><p>🎵 Qo'shiq testi: 20 ball</p><p>🎬 Kino, podkast, TED: testi 10 ball</p><p>📝 Qisqa test: 10 ball</p><p>🐻 Multfilm qismi: 10 ball (seriallarda mashqdan kamida 3 / 5)</p><p>🎧 English Stories: har hikoya 10 ball</p><p>🗣 Shadowing: har dars 10 ball</p><p>🚀 Reading Marathon 2: to'liq kun 10 ball</p><p>📚 English Books: to'liq bob 10 ball</p><p>📒 Vocabulary: kunlik test 10 ball</p><p>🔁 Har bir tugatilgan mashqqa yana 3 ball, kuniga 10 martagacha</p><p>⛔ Bir kunda eng ko'pi 400 ball</p><p>💪 Ball teng bo'lsa, shu davrda ko'proq ishlagan o'quvchi yuqori turadi</p><p>🏅 Bir o'quvchi haftasiga bir marta kun qahramoni bo'ladi</p></div>`;
const tel=t=>t?"+"+t.replace(/-/g," "):"";
const cls=v=>{const[n,h]=(v||"").replace("-sinf","").split("-");return`<div class="two"><label>Sinf<select name="n" required><option value="">Tanlang</option>${[...Array(11)].map((_,i)=>`<option ${n==i+1?"selected":""}>${i+1}</option>`).join("")}<option ${n==="Boshqa"?"selected":""}>Boshqa</option></select></label><label>Harfi<select name="h"><option value="">Yo'q</option>${[..."ABCDEFGH"].map(x=>`<option ${h===x?"selected":""}>${x}</option>`).join("")}</select></label></div>`};
const sinf=f=>f.n.value==="Boshqa"||!f.h.value?f.n.value:f.n.value+"-"+f.h.value;
const ERR={ism:"Ism va familiyani to'liq, faqat harflar bilan yozing.",tel:"Telefon raqamini to'liq yozing: 90 123 45 67",auth:"Botni yopib, qayta oching.",band:"Hozir band. Birozdan keyin urinib ko'ring.",admin:"Bu bo'lim faqat ustoz uchun.",token:"Telegram qabul qilmadi. TOKEN to'g'ri yozilganini tekshiring.",url:"Reyting manzili noto'g'ri.",ozi:"O'zingizni o'chira olmaysiz.",yoq:"Bu o'quvchi topilmadi.",bosh:"Avval xabar yozing."};
const err=r=>ERR[r&&r.err]||"Bajarilmadi. Qayta urinib ko'ring.";
function form(first){first=first===true;const m=me||{};own=first?1:2;
  show(`${first?`<div class="wl"><h1>Assalomu alaykum! 👋</h1><p>Future Leaders botiga xush kelibsiz! Siz bu botda ingliz tilini grammatika, kino, qo'shiq va podkastlar orqali o'rganasiz.</p><p class="ic" aria-hidden="true">📚🎬🎵🎧🏆</p></div><h2>Keling, tanishamiz</h2>`:back+"<h1>Ma'lumotlarim</h1>"}<p class="sub">${first?"Boshlash uchun o'zingizni tanishtiring.":"Xato yozgan bo'lsangiz, to'g'rilang."}</p><form class="rf"><label>Ismingiz<input name="ism" maxlength="20" required autocomplete="given-name" value="${esc(m.ism||"")}"></label><label>Familiyangiz<input name="fam" maxlength="24" required autocomplete="family-name" value="${esc(m.fam||"")}"></label>${cls(m.sinf)}<label>Telefon raqamingiz (yoki ota-onangizniki)<input name="tel" type="tel" inputmode="tel" maxlength="20" placeholder="90 123 45 67" required autocomplete="tel" value="${esc(tel(m.tel))}"></label><p class="meta" style="margin-bottom:12px">Telefon va to'liq familiyangizni faqat ustoz ko'radi. Reytingda "Aziza K." shaklida chiqadi.</p><button class="btn">${first?"🚀 Boshlash":"Saqlash"}</button><p id="fe" role="status"></p></form>`,!first);own=0;
  $(".rf").onsubmit=async e=>{e.preventDefault();const f=e.target,o=$("#fe"),b=f.querySelector(".btn");b.disabled=true;o.textContent="Saqlanmoqda…";
    try{const r=await call({act:"reg",ism:f.ism.value,fam:f.fam.value,sinf:sinf(f),tel:f.tel.value});
      if(r.err==="kanal")return kanal();if(r.me){if(first&&window.AKK&&AKK.tek()&&AKK.hal(null))return;put(r.me);if(first){sync();home()}else board();return}o.textContent=err(r);if(first&&!["ism","tel"].includes(r.err))skip(o)}
    catch(x){o.textContent="Ulanib bo'lmadi. Internetni tekshiring.";if(first)skip(o)}b.disabled=false}}
/* Telegramda kirgan har kim avval ro'yxatdan o'tadi */
const need=()=>init()&&!me&&!free;let free=0,own=0;
const os=show;show=(h,i)=>{if(ka&&!own)return kanal();if(need()&&!own)return form(true);document.body.classList.toggle("gate",own===1);os(h,i)};
function skip(o){o.insertAdjacentHTML("beforeend",`<button type="button" class="btn alt" id="sk">Hozircha ro'yxatsiz kirish</button>`);$("#sk").onclick=()=>{free=1;home()}}
/* ---------- Admin panel (ruxsatni server tekshiradi) ---------- */
let A=null,fc="",fq="";
async function admin(){show(`${back}<h1>⚙️ Admin panel</h1><p class="sub">Yuklanmoqda…</p>`,true);const h=$("h1");
  try{const r=await call({act:"a_list"});if(!h.isConnected)return;if(!r.list){$(".sub").textContent=err(r);return}A=r;panel()}catch(e){if(h.isConnected)$(".sub").textContent="Ulanib bo'lmadi. Internetni tekshiring."}}
function panel(){const L=A.list,C=[...new Set(L.map(x=>x.sinf))].sort((a,b)=>parseInt(a)-parseInt(b)||a.localeCompare(b));
  show(`${back}<h1>⚙️ Admin panel</h1><div class="at"><div><b>${L.length}</b>ro'yxatda</div><div><b>${L.filter(x=>x.d).length}</b>bugun ishladi</div><div><b>${L.filter(x=>x.w).length}</b>bu hafta ishladi</div><div><b>${L.reduce((a,x)=>a+x.w,0)}</b>haftalik ball</div><div><b>${L.filter(x=>x.jami).length}</b>jami ishlagan</div><div><b>${L.reduce((a,x)=>a+x.jami,0)}</b>jami ball</div></div><p class="meta">Haftalik ball har dushanba 0 dan boshlanadi. Jami ball o'chmaydi.</p>
  <button class="btn" id="sb">📊 Statistikani ko'rish</button>${window.LIDER?`<button class="btn alt" id="lb">🏅 Liderlar</button>`:""}
  ${A.hook?"":`<div class="card"><b>Botni ulang</b><p>Shundan keyin /start bosganlarga xush kelibsiz xabari boradi.</p><button class="btn" id="hk">🤖 Botni ulash</button></div>`}
  <h2>O'quvchilar</h2><div class="rf"><input id="aq" type="search" placeholder="Ism yoki telefon" aria-label="Qidirish" value="${esc(fq)}"><select id="ac" aria-label="Sinf"><option value="">Hamma sinflar</option>${C.map(c=>`<option ${c===fc?"selected":""}>${esc(c)}</option>`).join("")}</select></div><div id="al"></div>
  <h2>📢 E'lon yuborish</h2><div class="rf"><textarea id="et" rows="4" maxlength="3000" placeholder="Masalan: Ertaga 3-darsni ishlab keling!" aria-label="E'lon matni"></textarea><button class="btn" id="es">Yuborish</button></div>
  <h2>📊 Kunlik hisobot</h2><div class="rf"><p class="meta" style="margin-bottom:8px">Telegram'ingizga o'zi keladi: ertalab kechagi, kechqurun bugungi natija.</p><div class="two"><label>Ertalab<select id="ra">${[5,6,7,8,9,10,11,12].map(h=>`<option value="${h}" ${h===A.rep.am?"selected":""}>${h}:00</option>`).join("")}</select></label><label>Kechqurun<select id="rp">${[16,17,18,19,20,21,22,23].map(h=>`<option value="${h}" ${h===A.rep.pm?"selected":""}>${h}:00</option>`).join("")}</select></label></div><button class="btn" id="ro">${A.rep.on?"Vaqtni saqlash":"Hisobotni yoqish"}</button>${A.rep.on?`<button class="btn alt" id="rf">Hisobotni o'chirish</button>`:""}<button class="btn alt" id="rn">Hozir yuborib ko'rish</button></div>
  <h2>👋 /start xabari</h2><div class="rf"><textarea id="st" rows="10" maxlength="3000" aria-label="Start xabari">${esc(A.salom)}</textarea><p class="meta">{ism} o'rniga o'quvchining ismi chiqadi.</p><button class="btn" id="ss">Saqlash</button><button class="btn alt" id="sx">O'zimga sinab yuborish</button></div><p id="am" role="status" style="font-weight:700"></p>`,true);
  $("#sb").onclick=stat;if($("#lb"))$("#lb").onclick=()=>LIDER.boshqar();
  const say2=t=>{$("#am").textContent=t;toast(t)},act=async(b,o,ok)=>{b.disabled=true;let r;try{r=await call(o)}catch(e){r=null}if(b.isConnected){b.disabled=false;say2(r&&r.ok?ok(r):err(r))}return r&&r.ok};
  const draw=()=>{fq=$("#aq").value;fc=$("#ac").value;const v=fq.toLowerCase(),d=v.replace(/\D/g,"");const R=L.filter(x=>(!fc||x.sinf===fc)&&(!v||(x.ism+" "+x.fam).toLowerCase().includes(v)||d&&x.tel.replace(/\D/g,"").includes(d))).sort((a,b)=>b.w-a.w||b.jami-a.jami||a.fam.localeCompare(b.fam));
    $("#al").innerHTML=`<p class="meta">${R.length} ta o'quvchi, o'ngda: jami ball</p>`+R.map(x=>`<button class="rt" data-aid="${x.id}"><span><strong>${esc(x.fam)} ${esc(x.ism)}</strong><small>${esc(x.sinf)}${x.adm?", admin":""}${x.hid?", reytingda yashirin":""}. Bu hafta: ${x.w}</small></span><i>${x.jami}</i></button>`).join("");
    document.querySelectorAll("[data-aid]").forEach(b=>b.onclick=()=>pupil(L.find(x=>x.id===+b.dataset.aid)))};draw();$("#aq").oninput=$("#ac").onchange=draw;
  if($("#hk"))$("#hk").onclick=async e=>{if(await act(e.target,{act:"a_hook",url:API},()=>"Bot ulandi! /start ni sinab ko'ring.")){A.hook=true;const c=document.querySelector("#hk");if(c)c.closest(".card").remove()}};
  $("#ss").onclick=e=>{A.salom=$("#st").value;act(e.target,{act:"a_salom",t:A.salom},()=>"Saqlandi")};$("#sx").onclick=e=>act(e.target,{act:"a_test"},()=>"Botga yuborildi");
  const rep=on=>async e=>{const v={am:+$("#ra").value,pm:+$("#rp").value,on};if(await act(e.target,{act:"a_rep",...v},()=>on?"Hisobot yoqildi":"Hisobot o'chirildi")){A.rep=v;panel()}};$("#ro").onclick=rep(1);if($("#rf"))$("#rf").onclick=rep(0);$("#rn").onclick=e=>act(e.target,{act:"a_repnow",pm:new Date().getHours()>=12?1:0},()=>"Hisobot Telegram'ga yuborildi");
  let sure=0;const rs=()=>{sure=0;$("#es").textContent="Yuborish"};$("#et").oninput=rs;$("#ac").addEventListener("change",rs);
  $("#es").onclick=async e=>{const t=$("#et").value.trim(),n=L.filter(x=>!fc||x.sinf===fc).length;if(!t)return say2(ERR.bosh);if(!sure){sure=1;e.target.textContent=`Tasdiqlang: ${fc||"hamma"}, ${n} kishiga`;return}sure=0;e.target.textContent="Yuborish";if(await act(e.target,{act:"a_send",t,sinf:fc},r=>`${r.all} tadan ${r.sent} kishiga yuborildi`)&&$("#et"))$("#et").value=""}}
/* Statistika: kirganlar, faollik, sinflar, bo'limlar */
async function stat(){show(`<button class="back" id="pb">← Admin panel</button><h1>📊 Statistika</h1><p class="sub">Yuklanmoqda…</p>`,true);$("#pb").onclick=panel;const o=$(".sub");let r;
  try{r=await call({act:"a_stat"})}catch(e){if(o.isConnected)o.textContent="Ulanib bo'lmadi. Internetni tekshiring.";return}if(!o.isConnected)return;
  if(!r||!r.stat){o.textContent=r&&r.err==="admin"?ERR.admin:"Statistika uchun Google Jadvaldagi Himoya kodini yangilang.";return}
  const x=r.stat,b=x.kun[13],mx=Math.max(1,...x.kun.map(k=>k[1])),q=(n,t)=>`<div><b>${n}</b>${t}</div>`,B=[["g","📚 Grammatika"],["r","📖 O'qish"],["s","🎵 Qo'shiqlar"],["v","🎬 Kino, podkast, TED"],["m","🧸 Multfilmlar"],["l","📝 Qisqa testlar"]].map(([k,t])=>[t,x.bolim[k]]).sort((a,c)=>c[1]-a[1]),bm=Math.max(1,...B.map(z=>z[1]));
  const yo=(t,n,m,s)=>`<div style="margin:10px 0"><div style="display:flex;justify-content:space-between;gap:10px"><span>${t}</span><b>${s||n}</b></div><div style="height:10px;border-radius:5px;background:var(--up);margin-top:4px"><div style="height:10px;border-radius:5px;background:var(--main);width:${n/m*100}%"></div></div></div>`;
  show(`<button class="back" id="pb">← Admin panel</button><h1>📊 Statistika</h1>
  <h2>Bugun</h2><div class="at">${q(b[1],"kishi kirdi")+q(b[2],"marta kirildi")+q(b[3],"yangi odam")+q(b[4],"mashq qildi")}</div>
  <h2>Umumiy</h2><div class="at">${q(x.jami,"botga kirgan")+q(x.reg,"ro'yxatdan o'tgan")+q(x.regsiz,"ro'yxatdan o'tmagan")+q(x.kut,"tasdiq kutmoqda")+q(x.hafta,"7 kunda kirgan")+q(x.oy,"30 kunda kirgan")+(x.kanal==null?"":q(x.kanal,"kanal a'zosi"))}</div>
  <h2>Oxirgi 14 kun: kuniga necha kishi kirdi</h2><div class="card" role="img" aria-label="${x.kun.map(k=>k[0]+": "+k[1]).join(", ")}"><div style="display:flex;align-items:flex-end;gap:3px;height:160px">${x.kun.map(k=>`<div style="flex:1;min-width:0;text-align:center;font-size:12px"><b>${k[1]||""}</b><div style="height:${Math.round(k[1]/mx*115)}px;min-height:2px;background:var(--main);border-radius:4px 4px 0 0"></div><span style="font-size:11px;color:var(--soft)">${k[0].slice(0,2)}</span></div>`).join("")}</div><p class="meta" style="margin-top:6px">${x.kun[0][0]} dan ${b[0]} gacha. Pastdagi raqam: oyning kuni.</p></div>
  <h2>Sinflar: shu hafta ishlaganlar</h2><div class="card">${x.sinf.sort((a,c)=>parseInt(a[0])-parseInt(c[0])||a[0].localeCompare(c[0])).map(s=>yo(esc(s[0]),s[2],s[1],`${s[2]} / ${s[1]}`)).join("")||"Hali o'quvchi yo'q"}</div>
  <h2>Eng ko'p ishlangan bo'limlar</h2><div class="card">${B.map(z=>yo(z[0],z[1],bm)).join("")}</div>
  <h2>😴 Bir haftadan beri ishlamaganlar: ${x.sustn}</h2>${x.sust.map(s=>`<div class="rt"><span><strong>${esc(s[0])}</strong><small>${esc(s[1])}</small></span><small style="flex:none">${s[2]<0?"hali ishlamagan":s[2]+" kun oldin"}</small></div>`).join("")||`<p class="sub">Hamma ishlayapti. Zo'r!</p>`}
  <p class="meta" style="margin-top:16px">Kirishlar himoya kodi yangilangan kundan boshlab sanaladi. O'zingizning kirishlaringiz kunlik sonlarga qo'shiladi. Bir odamning 30 daqiqa ichidagi kirishlari bitta sanaladi.</p>`,true);$("#pb").onclick=panel}
function pupil(x){show(`<button class="back" id="pb">← Admin panel</button><h1>${esc(x.fam)} ${esc(x.ism)}</h1><p class="sub">Jami ${x.jami} ball, bu hafta ${x.w}, bugun ${x.d}. Oxirgi mashq: ${x.t?new Date(x.t).toLocaleDateString("ru-RU"):"yo'q"}</p>${x.tel?`<p style="font-size:20px;font-weight:700;margin-bottom:14px">📞 <a href="tel:${tel(x.tel).replace(/ /g,"")}" style="color:var(--main)">${esc(tel(x.tel))}</a></p>`:""}${window.LIDER?`<button class="btn" id="lo" style="margin:0 0 16px">🏅 Lider berish yoki almashtirish</button>`:""}<form class="rf"><label>Ism<input name="ism" maxlength="20" required value="${esc(x.ism)}"></label><label>Familiya<input name="fam" maxlength="24" required value="${esc(x.fam)}"></label>${cls(x.sinf)}<label style="margin:6px 0 14px"><input type="checkbox" name="hid" style="width:22px;height:22px;margin:0 8px 0 0;vertical-align:middle" ${x.hid?"checked":""}>Reytingda ko'rsatilmasin</label><button class="btn">Saqlash</button><button type="button" class="btn alt" id="dl">Ro'yxatdan o'chirish</button><p id="fe" role="status"></p></form>`,true);
  $("#pb").onclick=panel;if($("#lo"))$("#lo").onclick=()=>LIDER.odam(x);const o=$("#fe");let sure=0;
  $(".rf").onsubmit=async e=>{e.preventDefault();const f=e.target,v={ism:f.ism.value,fam:f.fam.value,sinf:sinf(f),hid:f.hid.checked?1:0};o.textContent="Saqlanmoqda…";try{const r=await call({act:"a_edit",id:x.id,...v});if(!o.isConnected)return;if(r.ok)admin();else o.textContent=err(r)}catch(z){o.textContent=err()}};
  $("#dl").onclick=async e=>{if(!sure){sure=1;e.target.textContent="Tasdiqlang: ball ham o'chadi, qaytarib bo'lmaydi";return}try{const r=await call({act:"a_del",id:x.id});if(!o.isConnected)return;if(r.ok)admin();else o.textContent=err(r)}catch(z){o.textContent=err()}}}
async function board(){
  if(!init()){show(`<h1>🏆 Reyting</h1><p class="sub">Reyting faqat Telegram bot ichida ishlaydi. Botni ochib, shu tugmani bosing.</p>${how}`,false);return}
  if(!me)return form(true);
  const mine=per;show(`<h1>🏆 Reyting</h1><p class="sub">${esc(me.ism)} ${esc(me.fam)}, ${esc(me.sinf)}. Jami: ${me.jami} ball <button class="back" id="ed" style="display:inline;padding:4px 8px">O'zgartirish</button></p>${ukarta()}<div class="chips">${Object.entries(P).filter(([k])=>v2||!"koj".includes(k)).map(([k,t])=>`<button class="chip ${k===per?"on":""}" data-per="${k}">${t}</button>`).join("")}<button class="chip" data-ar="och">⚔️ Arena</button></div><div id="rl" aria-live="polite"><p class="sub">Yuklanmoqda…</p></div><div id="ara">${window.ARENA?ARENA.karta():""}</div>${uhow()}${how}`,false);
  $("#ed").onclick=()=>form();document.querySelectorAll("[data-per]").forEach(b=>b.onclick=()=>{per=b.dataset.per;board()});
  const L=$("#rl");await sync();
  try{const r=await call({act:"top",p:mine});if(!L.isConnected)return;if(!r.list)throw 0;
    if(!!r.v!==!!v2){v2=r.v?1:0;save("ek_v2",v2);if(!v2&&"koj".includes(per))per="w";return board()}
    const J=await jamlar();if(!L.isConnected)return;const rows=l=>l.map(([n,a,c,b,m,h],i)=>{const teng=h&&[l[i-1],l[i+1]].some(x=>x&&x[3]===b);const jb=m?me.jami:mine==="j"&&l===r.list?b:J[a+"|"+c],u=jb>=0?UNV[uno(jb)]:null;return`<div class="rt ${m?"me":""}"><b>${["🥇","🥈","🥉"][n-1]||n}</b><span><strong>${esc(a)}</strong><small>${esc(c)}${u?` · <span class="u-n">${u[1]} ${esc(u[2])}</span>`:""}${teng?` · 💪 ${h} ballik ish`:""}</small></span><i>${b}</i></div>`}).join("");
    /* Yangi kun yoki hafta boshida ro'yxat bo'sh: ballar o'chmaganini aytib, oldingi natijani ko'rsatamiz */
    const yan=mine==="w"||mine==="d",al=v2?(mine==="d"?"k":"o"):"m";let eski=null;
    if(yan&&r.list.length<3)try{eski=await call({act:"top",p:al})}catch(e){}if(!L.isConnected)return;
    L.innerHTML=(r.mine?`<p style="margin:10px 0;font-weight:700">Sizning o'rningiz: ${r.mine} / ${r.n}</p>`:`<p style="margin:10px 0">${yan&&!r.list.length?(mine==="w"?"🌱 Yangi hafta boshlandi. Birinchi bo'lib ball yig'ing!":"🌱 Yangi kun boshlandi. Birinchi bo'lib ball yig'ing!"):{k:"Kecha ball yig'magansiz.",o:"O'tgan hafta ball yig'magansiz."}[mine]||"Bu davrda hali ball yig'madingiz. Bitta mashq ishlang!"}</p>`)+rows(r.list)
      +(eski&&eski.list&&eski.list.length?`<h2>${{k:"Kechagi natija",o:"O'tgan hafta natijasi",m:"Shu oy natijasi"}[al]}</h2><p class="meta">Ballaringiz o'chmagan, hammasi saqlanadi.</p>${rows(eski.list)}`:"")}
  catch(e){if(L.isConnected)L.innerHTML=`<p class="sub">Reyting ochilmadi. Internetni tekshirib, qayta urinib ko'ring.</p>`}}
/* Arena klub (arena.js) va sertifikat serverga shu orqali murojaat qiladi */
addEventListener("pageshow",e=>{if(e.persisted)sync()});
window.FL={call};for(const f of['arena','sertifikat']){const s=document.createElement('script');s.src=f+'.js?v=3';document.head.append(s)}
ad.onclick=admin;if(me&&!me.tel)me=null;pill();
/* Kirishda: ro'yxatdan o'tmagan bo'lsa, avval tanishamiz */
let tr=0;(async function go(){if(!init()){if(tr++<20)setTimeout(go,300);return}
  if(need())form(true);let r=null;try{r=await call({act:"me"})}catch(e){}
  /* Telefondagi natija shu akkauntnikimi? Yangi akkaunt noldan boshlaydi */
  if(window.AKK&&r&&(r.me||r.err==="reg")&&AKK.hal(r.me))return;
  if(r&&r.err==="kanal")return kanal();
  if(r&&r.me){put(r.me);if(document.body.classList.contains("gate"))home();sync()}
  else if(r&&r.err==="reg"){me=null;sent={};save("ek_sent",sent);localStorage.removeItem("ek_me");pill();if(need()&&!document.body.classList.contains("gate"))form(true)}})();
})();
