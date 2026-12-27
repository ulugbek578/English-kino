/* "Grammar topshiriq": darslar ketma-ketligi. Yangi darslar: faylni yuklab, SETS ga qator qo'shing.
   units: [dars raqami, mavzu, izoh, slayd raqami]. Ro'yxat dars raqami bo'yicha o'zi tartiblanadi. */
(()=>{
const SETS=[{f:"grammar-1-4.html",k:"ek_g1-4",units:[
[1,"To be (1): am, is, are","Darak gap va qisqa shakllar",3],
[2,"To be (2): isn't, aren't","Inkor, savol va qisqa javob",11],
[3,"There is, there are","Biror narsa borligini aytish",23],
[4,"There isn't, there aren't","Yo'q deyish, a / an, some, any",30]]}];
const chips=()=>[["lessons","Darslar"],["tests","Qisqa testlar"],["words","Lug'at"]].map(([m,t])=>`<button class="chip ${mode===m?"on":""}" data-mode="${m}">${t}</button>`).join("");
const card=([u,t,d,n,s])=>{const b=load(s.k,{});let p=0,m=0;
  for(const k in b)if(k.startsWith(u+".")){p+=b[k][0];m+=b[k][1]}
  const ok=m&&p===m;
  return`<button class="card ${ok?"done":""}" data-gfile="${s.f}#${n}"><span class="row"><span class="num">${ok?"✓":u}</span><span><span class="meta">${u}-dars</span><span class="name" lang="en">${esc(t)}</span><span class="meta">${esc(d)}${p?`. Natija: ${p} / ${m}`:""}</span></span></span></button>`};
const old=learn;learn=()=>{
  const L=SETS.filter(s=>s.on).flatMap(s=>s.units.map(u=>[...u,s])).sort((a,b)=>a[0]-b[0]);
  if(!L.length){if(mode==="tests")mode="lessons";old();return}
  if(mode==="lessons"){show(`<h1>Grammar topshiriq</h1><div class="chips">${chips()}</div><p class="sub">1-darsdan boshlab, tartib bilan o'ting. Har darsda qoida, mashq va gapirish bor.</p>${L.map(card).join("")}`,false);return}
  const m=mode;if(m==="tests")mode="lessons";old();mode=m;$(".chips").innerHTML=chips()};
document.addEventListener("click",e=>{const x=e.target.closest("[data-gfile]");if(x)location.href=x.dataset.gfile});
addEventListener("pageshow",e=>{if(e.persisted&&tab==="learn"&&!inner)learn()});
SETS.forEach(s=>fetch(s.f,{method:"HEAD"}).then(r=>{if(r.ok){s.on=1;if(tab==="learn"&&!inner)learn()}}).catch(()=>{}));
if(new URLSearchParams(location.search).get("tab")==="learn"){tab="learn";home()}
})();
