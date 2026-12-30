document.head.append(Object.assign(document.createElement("script"),{src:"cefr.js?v=1"}));/* Bo'limlarni birlashtirish: Serial + Kino, Podkast + TED. Mashq bo'limi "Grammar topshiriq" deb ataladi. */
(()=>{
const join=(a,b,h,s)=>{const A=MEDIA[a],B=MEDIA[b];
  A.parts=[[A.h,A.s,A.items.length],[B.h,B.s,B.items.length]];
  A.items=[...A.items,...B.items];A.h=h;A.s=s;delete MEDIA[b];
  document.querySelector(`nav [data-tab="${b}"]`).remove()};
join("serial","kino","Kino va seriallar","Serial tanlang yoki qisqa film ko'ring.");
join("podkast","ted","Podkast va TED","Yo'lda tinglang yoki katta g'oyalarni tomosha qiling.");
const name=(t,i,n)=>{document.querySelector(`nav [data-tab="${t}"]`).innerHTML=`<i>${i}</i>${n}`};
name("serial","🎬","Kino, serial");name("podkast","🎧","Podkast, TED");name("learn","📚","Grammar topshiriq");
const st=document.createElement("style");st.textContent="nav button{line-height:1.2}";document.head.append(st);
/* Multfilm darslari: gogo.html, peppa.html va masha.html. Qismlar tartib bilan ochiladi, har biri uchun 10 ball (rating.js o'zi yuboradi). */
let peppa=0;fetch("peppa.html",{method:"HEAD"}).then(r=>{peppa=r.ok;if(peppa&&tab==="serial"&&!inner)home()}).catch(()=>{});
let gogo=0;fetch("gogo.html",{method:"HEAD"}).then(r=>{gogo=r.ok;if(gogo&&tab==="serial"&&!inner)home()}).catch(()=>{});
const karta=(f,k,N,b,t,z)=>{const n=load(k,{}).done||0;return`<button class="card ${n>=N?"done":""}" data-mult="${f}"><span class="row"><span class="num">${n>=N?"✓":b}</span><span><span class="name" lang="en">${t}</span>${z?`<span class="meta" style="color:var(--main);font-weight:700">${z}</span>`:""}<span class="meta">${n} / ${N} qism tugadi${n<N?`. Navbatda: ${n+1}-qism`:""}</span></span></span></button>`};
const mult=()=>`<h2>Multfilm darslari</h2><p class="sub">Qismni ko'ring, 4 ta vazifani bajaring, shunda keyingi qism qulfi ochiladi.</p>`+(gogo?karta("gogo.html","gogo39",39,"🐲","Gogo Loves English","🌱 Boshlang'ich o'quvchilar uchun"):"")+(peppa?karta("peppa.html","peppa1",107,"🐷","Peppa Pig","🌱 Boshlang'ich o'quvchilar uchun"):"")+karta("masha.html","mult50",50,"🐻","Masha and The Bear","")+`<button class="card" data-mult="multfilmlar.html"><span class="row"><span class="num">🎞</span><span><span class="name">Multfilm seriallar</span><span class="meta" style="color:var(--main);font-weight:700">11 ta serial, A2 dan C1 gacha</span><span class="meta">443 ta qism, birin-ketin ochiladi</span></span></span></button>`;
document.addEventListener("click",e=>{const x=e.target.closest("[data-mult]");if(x)location.href=x.dataset.mult+"?"+Date.now()});
addEventListener("pageshow",e=>{if(e.persisted&&tab==="serial")location.reload()});
media=()=>{
  const M=MEDIA[tab],f=M.items[0];let k=0;
  show(`<h1>${M.h}</h1><p class="sub">${M.s}</p><button class="hero" data-open="0">${img(f)}<span><b lang="en">${esc(f.t)}</b><small>${esc(f.lv)}, ${esc(f.by)}</small><i>▶ Boshlash</i></span></button>`+(tab==="serial"?mult():"")+
  M.parts.map(([h,s,n])=>{const from=k;k+=n;return`<h2>${h}</h2><p class="sub">${s}</p><div class="grid">`+
    M.items.slice(from,k).map((m,j)=>`<button class="item" data-open="${from+j}"><span class="th">${img(m)}<span class="lv">${esc(m.lv)}</span>${done["m"+m.id]?`<span class="seen">✓ Ko'rildi</span>`:""}</span><span class="name" lang="en">${esc(m.t)}</span><span class="meta">${esc(m.by)}</span></button>`).join("")+`</div>`}).join(""),false)};
const ol=learn;learn=()=>{ol();$("h1").textContent="Grammar topshiriq"};
const oo=open_;open_=i=>{oo(i);const f=$("#add"),h=f.onsubmit;f.onsubmit=e=>{h(e);const m=$("#msg");m.textContent=m.textContent.replace("Mashq →","Grammar topshiriq →")}};
if(!inner)home();
})();
/* Bugungi darsim (bugun.js): ilova shu sahifadan ochiladi. bugun.js yuklanmasa, Kino ochiladi. */
(()=>{
const S=(k,v)=>{try{return v===undefined?sessionStorage.getItem(k):v===null?sessionStorage.removeItem(k):sessionStorage.setItem(k,v)}catch(e){}};
const q=S("ek_qayt"),so=new URLSearchParams(location.search).get("tab");S("ek_qayt",null);
const b=document.createElement("button");b.dataset.tab="bugun";b.innerHTML="<i>🏠</i>Bugun";document.querySelector("nav").prepend(b);
const oh=home;home=()=>tab!=="bugun"?oh():window.bugun?bugun():show(`<h1>Bugungi darsim</h1><p class="sub">Yuklanmoqda…</p>`,false);
document.addEventListener("click",e=>{if(tab==="serial"&&e.target.closest("[data-mult]"))S("ek_qayt","serial")},true);
if(q!=="serial"&&(!so||q==="bugun"))tab="bugun";
addEventListener("DOMContentLoaded",()=>{if(q==="bugun")tab="bugun";
  document.head.append(Object.assign(document.createElement("script"),{src:"bugun.js?v=13",onerror:()=>{b.remove();if(tab==="bugun"){tab="serial";home()}}}))});
home();
})();
