/* Bo'limlarni birlashtirish: Serial + Kino, Podkast + TED. Mashq bo'limi "Grammar topshiriq" deb ataladi. */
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
/* Multfilm darslari: gogo.html va masha.html. Qismlar tartib bilan ochiladi, har biri uchun 10 ball (rating.js o'zi yuboradi). */
let gogo=0;fetch("gogo.html",{method:"HEAD"}).then(r=>{gogo=r.ok;if(gogo&&tab==="serial"&&!inner)home()}).catch(()=>{});
const karta=(f,k,N,b,t,z)=>{const n=load(k,{}).done||0;return`<button class="card ${n>=N?"done":""}" data-mult="${f}"><span class="row"><span class="num">${n>=N?"✓":b}</span><span><span class="name" lang="en">${t}</span>${z?`<span class="meta" style="color:var(--main);font-weight:700">${z}</span>`:""}<span class="meta">${n} / ${N} qism tugadi${n<N?`. Navbatda: ${n+1}-qism`:""}</span></span></span></button>`};
const mult=()=>`<h2>Multfilm darslari</h2><p class="sub">Qismni ko'ring, 4 ta vazifani bajaring, shunda keyingi qism qulfi ochiladi.</p>`+(gogo?karta("gogo.html","gogo39",39,"🐲","Gogo Loves English","🌱 Boshlang'ich o'quvchilar uchun"):"")+karta("masha.html","mult50",50,"🐻","Masha and The Bear","");
document.addEventListener("click",e=>{const x=e.target.closest("[data-mult]");if(x)location.href=x.dataset.mult});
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
