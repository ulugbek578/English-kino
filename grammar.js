/* "Grammar topshiriq" ichidagi to'plamlar. Yangi to'plam: faylni yuklab, SETS ga qator qo'shing.
   units: [unit, mavzu, izoh, slayd raqami] */
(()=>{
const SETS=[{f:"grammar-1-4.html",k:"ek_g1-4",units:[
[1,"To be (1): am, is, are","Darak gap va qisqa shakllar",3],
[2,"To be (2): isn't, aren't","Inkor, savol va qisqa javob",11],
[3,"There is, there are","Biror narsa borligini aytish",23],
[4,"There isn't, there aren't","Yo'q deyish, a / an, some, any",30]]}];
const old=learn;learn=()=>{old();if(mode!=="lessons")return;
  const h=SETS.map((s,i)=>{if(!s.on)return"";const b=load(s.k,{});return s.units.map(([u,t,d,n])=>{let p=0,m=0;
    for(const k in b)if(k.startsWith(u+".")){p+=b[k][0];m+=b[k][1]}
    const ok=m&&p===m;
    return`<button class="card ${ok?"done":""}" data-gset="${i}" data-gn="${n}"><span class="row"><span class="num">${ok?"✓":u}</span><span><span class="name" lang="en">${esc(t)}</span><span class="meta">${esc(d)}${p?`. Natija: ${p} / ${m}`:""}</span></span></span></button>`}).join("")}).join("");
  if(h)$(".chips").insertAdjacentHTML("afterend",`<h2>Unitlar: qoida va topshiriqlar</h2>${h}<h2>Qisqa testlar</h2>`)};
document.addEventListener("click",e=>{const x=e.target.closest("[data-gset]");if(x)location.href=SETS[x.dataset.gset].f+"#"+x.dataset.gn});
addEventListener("pageshow",e=>{if(e.persisted&&tab==="learn"&&!inner)learn()});
SETS.forEach(s=>fetch(s.f,{method:"HEAD"}).then(r=>{if(r.ok){s.on=1;if(tab==="learn"&&!inner)learn()}}).catch(()=>{}));
if(new URLSearchParams(location.search).get("tab")==="learn"){tab="learn";home()}
})();
