/* CEFR kursi (pullik): Bugun va O'qish sahifalaridagi karta. Kim kira olishini SERVER hal qiladi, kurs mazmuni cefr.bin ichida shifrlangan.
   Ruxsat: Admin panel → o'quvchi → CEFR. */
(()=>{
const bosh=()=>{
const karta=`<button class="card" data-cefr style="border:2px solid var(--main);background:linear-gradient(120deg,#3a2f12,#182233);margin-top:22px"><span class="row"><span style="font-size:34px">💎</span><span><span class="name" style="font-size:20px">CEFR kursi</span><span class="meta">Reading, Listening, Speaking, podkast va diktant. Faqat ruxsat berilgan o'quvchilar uchun</span></span></span></button>`;
const CALL=o=>FL.call(o),kunS=t=>new Date(t).toLocaleDateString("ru-RU"),ochiqmi=t=>t===0||t>Date.now();
const os=show;let aid=0;show=(h,i)=>{os(h,i);const a=$("#app");if(!a||document.body.classList.contains("gate"))return;
  if(!i&&(tab==="bugun"||tab==="read")&&!a.querySelector("[data-cefr]"))a.insertAdjacentHTML("beforeend",karta);
  if(a.querySelector("#sb")&&a.querySelector("#al"))panel();else if(aid&&a.querySelector("#dl")&&a.querySelector(".rf"))oquvchi(aid)};
/* ---------- Admin panel: kimlar kursda, o'quvchiga ruxsat berish. Ruxsatni server tekshiradi ---------- */
document.addEventListener("click",e=>{const b=e.target.closest("[data-aid]");if(b)aid=+b.dataset.aid},true);
const XATO={band:"Hozir band. Birozdan keyin urinib ko'ring.",admin:"Bu bo'lim faqat ustoz uchun.",yoq:"Bu o'quvchi topilmadi."},KODYOQ="Serverga CEFR kodi hali qo'yilmagan.";
const sozi=r=>!r?"Ulanib bo'lmadi. Internetni tekshiring.":r.err==="act"||r.err==="yoq"&&!r.list?KODYOQ:XATO[r.err]||"Bajarilmadi. Qayta urinib ko'ring.";
async function panel(){$("#sb").insertAdjacentHTML("afterend",`<div class="card" style="border:2px solid var(--main)"><b>💎 CEFR kursi</b><p id="cl" role="status">Tekshirilmoqda…</p><p class="meta" style="margin-top:6px">Ruxsat berish: pastdagi ro'yxatdan o'quvchini bosing, keyin "30 kunga ochish" ni tanlang.</p></div>`);
  let r=null;try{r=await CALL({act:"a_cefrlist"})}catch(e){}const o=$("#cl");if(!o)return;if(!r||!r.list)return o.textContent=sozi(r);
  const I=Object.keys(r.list).filter(k=>ochiqmi(r.list[k])),nom=k=>{const b=document.querySelector(`[data-aid="${k}"] strong`);return b?b.textContent:"ID "+k};
  o.innerHTML=I.length?`Kursda ${I.length} o'quvchi:<br>`+I.map(k=>"• "+esc(nom(k))+(r.list[k]?`, ${kunS(r.list[k])} gacha`:", muddatsiz")).join("<br>"):"Kursda hali hech kim yo'q."}
async function oquvchi(id){$(".rf").insertAdjacentHTML("beforebegin",`<div class="card" id="cf" style="border:2px solid var(--main)"><b>💎 CEFR kursi</b><p role="status">Tekshirilmoqda…</p></div>`);const c=$("#cf");
  const chiz=r=>{if(!c.isConnected)return;if(!r||!r.list)return void (c.querySelector("p").textContent=sozi(r));const t=r.list[id],bor=t!=null&&ochiqmi(t);
    c.innerHTML=`<b>💎 CEFR kursi: ${bor?`<span style="color:var(--ok)">ochiq</span>`:"yopiq"}</b><p role="status">${bor?(t?"Muddati: "+kunS(t)+" gacha":"Muddatsiz"):t?"Muddati tugagan":"Bu o'quvchi kursga kira olmaydi"}</p>${bor&&!t?"":`<button class="btn" data-k="30">${bor?"Yana 30 kun qo'shish":"30 kunga ochish"}</button><button class="btn alt" data-k="0">Muddatsiz ochish</button>`}${bor?`<button class="btn alt" data-k="-1">Yopish</button>`:""}`;
    const B=[...c.querySelectorAll("[data-k]")];B.forEach(b=>b.onclick=async()=>{B.forEach(z=>z.disabled=true);c.querySelector("p").textContent="Saqlanmoqda…";let q=null;try{q=await CALL({act:"a_cefr",id,kun:+b.dataset.k})}catch(e){}
      if(q&&q.list)return chiz(q);B.forEach(z=>z.disabled=false);c.querySelector("p").textContent=sozi(q)})};
  let r=null;try{r=await CALL({act:"a_cefrlist"})}catch(e){}chiz(r)}
const yopiq=(t,q)=>{show(`${back}<div style="text-align:center"><p style="font-size:64px;margin-top:20px">🔒</p><h1>CEFR kursi</h1></div><p class="sub" style="text-align:center;font-size:18px">${t}</p>${q?`<button class="btn" data-cefr>Qayta tekshirish</button>`:""}`,true)};
async function och(){
  const w=window.Telegram&&Telegram.WebApp,init=w&&w.initData||"";
  if(!init||!window.FL)return yopiq("Bu kurs faqat Telegram bot ichida ochiladi.",0);
  show(`${back}<h1>💎 CEFR kursi</h1><p class="sub">Tekshirilmoqda…</p>`,true);const h=$("h1");let r=null;
  try{r=await FL.call({act:"cefr"})}catch(e){}
  if(!h.isConnected)return;
  if(r&&r.cefr){try{sessionStorage.setItem("cefr",JSON.stringify({k:r.k,t:r.t,init,api:window.FL_API}))}catch(e){}location.href="cefr.html";return}
  if(r&&r.err==="cefr")return yopiq("Bu pullik kurs. Kirish uchun ustozingizga murojaat qiling: Raxmatov Ulug'bek. Ustoz ruxsat bergach, shu yerdan ochiladi.",1);
  if(r&&r.err==="reg")return yopiq("Avval botda ro'yxatdan o'ting.",0);
  yopiq(r&&r.me?"Kurs tez orada ochiladi.":"Ulanib bo'lmadi. Internetni tekshirib, qayta urinib ko'ring.",1)}
document.addEventListener("click",e=>{if(e.target.closest("[data-cefr]"))och()});
if(!inner&&(tab==="bugun"||tab==="read")&&!document.body.classList.contains("gate"))home();
};
if(document.readyState==="complete")bosh();else addEventListener("load",bosh);
})();
