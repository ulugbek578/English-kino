/* NISHONLAR VA STATISTIKA. Future Leaders'ning o'z uslubi: Samarqand koshinlari, gilam va kitob javoni.
   16 ta koshin bor, har biri 4 marta bo'yaladi: sopol, moviy, feruza, zarhal. Har bo'yoq bitta nishon, jami 64 ta.
   Nishonlar qilingan ishdan hisoblanadi: server (Nishon fayli) bo'lsa undan, bo'lmasa telefondagi natijadan.
   Bu fayl olib tashlansa, faqat Nishonlarim va Statistikam sahifalari yo'qoladi. */
(()=>{
/* O'ZGARTIRISH MUMKIN: [nomi, nima qilinadi ({n} = son), 4 ta bosqich, qaysi tugma ochadi, tugma yozuvi].
   Bosqichlar o'zgartirilsa, serverdagi NB ham xuddi shunday o'zgartiriladi */
const K=[
["Me'mor","{n} ta grammatika mashqini ishlang",[6,60,200,450],'data-tab="learn"',"Grammatikaga o'tish"],
["Mohir","{n} ta grammatika mashqidan 3 ta yulduz oling",[5,40,150,350],'data-tab="learn"',"Grammatikaga o'tish"],
["Karvonboshi","O'qish bo'limida {n} ta matnni tugating",[3,15,45,90],'data-tab="read"',"O'qishga o'tish"],
["Kitobdor","English Books'dan {n} ta bobni to'liq tugating",[1,10,30,60],"data-kitob","Kitoblarni ochish"],
["Hofiz","{n} ta qo'shiq testini ishlang",[1,10,25,45],'data-tab="songs"',"Qo'shiqlarga o'tish"],
["Bulbul","{n} ta Shadowing darsini tugating",[1,10,30,80],"data-soya","Shadowingni ochish"],
["Ertakchi","{n} ta English Stories hikoyasini tugating",[1,10,30,70],'data-tab="podkast"',"Hikoyalarga o'tish"],
["Tomoshabin","{n} ta kino, podkast yoki TED testini ishlang",[1,5,10,18],'data-tab="serial"',"Kinoga o'tish"],
["Quvnoq","{n} ta multfilm qismini tugating",[1,15,50,120],'data-tab="serial"',"Multfilmlarga o'tish"],
["Zargar","Lug'at bo'limida {n} kunlik testni ishlang",[3,10,20,30],"data-voc","Lug'atni ochish"],
["Charxpalak","{n} kun ketma-ket dars qiling",[3,7,21,60],'data-tab="bugun"',"Bugungi darsim"],
["Polvon","{n} marta kun, hafta yoki oy qahramoni bo'ling",[1,2,4,8],'data-tab="rank"',"Reytingni ko'rish"],
["Chavandoz","Arenada jonli raqibni {n} marta yenging",[1,10,30,100],'data-ar="och"',"Arenaga kirish"],
["Mehmondo'st","{n} ta do'stingizni botga taklif qiling",[1,3,10,30],'data-tab="bugun"',"Bugun sahifasiga o'tish"],
["Munajjim","Jami {n} ball yig'ing",[300,3000,10000,30000],'data-tab="bugun"',"Bugungi darsim"],
["Hunarmand","{n} xil bo'limda kamida bittadan ish qiling",[3,5,7,9],'data-tab="okean"',"Bo'limlarni ko'rish"]];
const BY=["Xom loy","Sopol","Moviy","Feruza","Zarhal"];
/* Kitob javoni: [nomi, boblar soni, kalit qolipi, ochiladigan sahifa, rang]. ? bilan boshlangan nomlar faqat boshlangan bo'lsa ko'rinadi */
const KT=[["English Reading",30,/^vleaders-r\d\d$/,"","#d98a2b"],["Big Questions",17,/^vbigques-r\d\d$/,"","#2f8f6b"],["Speed Reading",24,/^r\d+$/,"","#c4532f"],["Reading Marathon",30,/^vmarafon-r\d\d$/,"","#3a64c8"],["Marathon 2",30,/^vmarafon2-\d\d$/,"","#7b4bb0"],
["Jasur Hogwartsda",3,/^vlib-jasur/,1,"#7a2f3c"],["Peter Pan",10,/^vlib-petr-/,1,"#2b8a8a"],["Alice",10,/^vlib-alis-/,1,"#3f78b8"],["Wizard of Oz",10,/^vlib-wzrd-/,1,"#3c8f4a"],["Jane Eyre",10,/^vlib-jane-/,1,"#99486f"],["Dracula",15,/^vlib-drak-/,1,"#8b1f2b"],
...[1,2,3,4].map(b=>["?Gulliver "+b,15,new RegExp("^vlib-gul"+b+"-"),1,"#4f6fa8"]),...[1,2].map(b=>["?Zarhilol "+b,15,new RegExp("^vlib-zar"+b+"-"),1,"#a5762a"]),["?Ertak kitoblar",12,/^vertak-kt-/,1,"#cf5f86"],["?ABC sayohati",30,/^vabc1-kun-/,1,"#e2783a"]];

const son=n=>String(n).replace(/\B(?=(\d{3})+$)/g," "),men=()=>window.FL&&FL.men&&FL.men()||load("ek_me",{})||{},kunK=(d=0)=>{const t=new Date(Date.now()+d*864e5);return"D"+t.getFullYear()+String(t.getMonth()+1).padStart(2,"0")+String(t.getDate()).padStart(2,"0")};
/* ---------- HISOB ---------- Serverdagi nisHisob_ bilan bir xil */
const ROY={};const idlar=()=>{if(ROY.t)return ROY;try{ROY.s=new Set(SHADOW.map(x=>x.id));ROY.e=new Set(Object.values(STORIES).flat().map(x=>x.id));ROY.t=1}catch(e){ROY.s=ROY.s||new Set;ROY.e=ROY.e||new Set}return ROY};
function hisob(st){const R=idlar(),c=Array(16).fill(0);
  for(const k in st){const v=+st[k]||0;if(v<1)continue;let m;
    if(/^g\d+\.[0-5]$/.test(k)){c[0]++;if(v>=3)c[1]++}
    else if(/^r\d+$/.test(k)||/^v(marafon|leaders|bigques)-r/.test(k)||/^v(marafon2-|abc1-)/.test(k))c[2]++;
    else if(/^v(lib-|ertak-)/.test(k))c[3]++;
    else if(/^v(masha|gogo|peppa)-/.test(k)||/^c[\w-]{11}$/.test(k))c[8]++;
    else if(/^d\d+$/.test(k))c[9]++;
    else if(/^s[\w-]{11}$/.test(k)&&!/^s(marafon|leaders|bigques)-/.test(k))c[4]++;
    else if(m=/^v([\w-]{11})$/.exec(k))c[R.s.has(m[1])?5:R.e.has(m[1])?6:7]++}
  c[15]=[0,2,3,4,5,6,7,8,9].filter(i=>c[i]).length;return c}
const ishlar=()=>{const o={...load("ek_sent",{})},i=window.FL&&FL.items?FL.items():{};for(const k in i)o[k]=Math.max(+o[k]||0,+i[k]||0);return o};
let SV=load("ek_nis",null);/* serverdan kelgan oxirgi javob */
function qiymat(){const c=hisob(ishlar()),m=men(),s=SV&&SV.v||[];let o=0;try{o=FL.olov()}catch(e){}
  c[10]=o;c[13]=+m.tk||0;c[14]=+m.jami||0;return c.map((x,i)=>Math.max(x,+s[i]||0))}
const dar=(i,v)=>K[i][2].filter(x=>v>=x).length,darlar=V=>V.map((v,i)=>dar(i,v)),yig=D=>D.reduce((a,b)=>a+b,0);
/* Keyingi bo'yoqqa eng yaqin koshin */
const yaqin=V=>{let b=0,q=-1;V.forEach((v,i)=>{const d=dar(i,v);if(d>3||i===11)return;const p=v/K[i][2][d];if(p>q){q=p;b=i}});return b};

/* ---------- KOSHIN RASMI ---------- */
const G=[`<path d="M5 20V9a7 7 0 0 1 14 0v11M9 20v-7a3 3 0 0 1 6 0v7M3.5 20h17"/>`,
`<path d="M12 3.5l2.6 5.4 5.9.8-4.3 4.1 1 5.9L12 16.9l-5.2 2.8 1-5.9L3.5 9.7l5.9-.8z"/>`,
`<path d="M4 20v-6.5c0-1 .6-1.5 1.2-2.2.8-1 .8-2.8 2.3-2.8s1.4 2 2.5 2 1-2 2.5-2 1.7 2.4 2.7 2.4c1.3 0 1.3-4.9 3.3-4.9h2M7.5 20v-4.5M12.5 20v-4.5M16.5 20v-6c1.6-.5 2.5-2 2.5-5" />`,
`<path d="M12 7c-2-1.7-5-2.2-8.5-2v13c3.5-.2 6.5.3 8.5 2 2-1.7 5-2.2 8.5-2V5C17 4.8 14 5.3 12 7zM12 7v13"/>`,
`<path d="M20.5 3.5l-9 9M18 3l3 3M12.5 11.5c1.7 2 .8 4.7-1.2 6.7s-5 2.8-6.8 1.2-.8-4.8 1.2-6.8 4.8-2.9 6.8-1.1z"/><circle cx="8.7" cy="15.3" r="1.2"/>`,
`<path d="M20.5 8.5l-3-.8C17 5.5 15.3 4.5 13.5 4.5c-2.5 0-4 1.8-4 4L3.5 17c3 1.5 6 1.5 9 .5 3.5-1.2 5.2-4 5-7.5zM9 21l1.5-3M13 20.5l.5-3"/><circle cx="14.2" cy="8.2" r=".6"/>`,
`<path d="M17.5 15.5A8 8 0 1 1 10 4a6.5 6.5 0 0 0 7.5 11.5z"/><path d="M17.5 4l.8 2 2 .8-2 .8-.8 2-.8-2-2-.8 2-.8z"/>`,
`<rect x="3.5" y="5" width="17" height="14" rx="2.5"/><path d="M10 9v6l5-3z"/>`,
`<circle cx="6.5" cy="7" r="2.7"/><circle cx="17.5" cy="7" r="2.7"/><circle cx="12" cy="13" r="7.3"/><path d="M9.5 11.5v.2M14.5 11.5v.2M9.8 15.5c1.3 1.3 3.1 1.3 4.4 0"/>`,
`<path d="M7 4.5h10l4 5L12 20.5 3 9.5zM3 9.5h18M8.5 9.5L12 20l3.5-10.5L12 4.5z"/>`,
`<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="2"/><path d="M12 4v6M12 14v6M4 12h6M14 12h6M6.4 6.4l4.2 4.2M13.4 13.4l4.2 4.2M17.6 6.4l-4.2 4.2M10.6 13.4l-4.2 4.2"/>`,
`<path d="M4 18L3 7.5l5 4L12 5l4 6.5 5-4L20 18zM4 20.5h16"/>`,
`<path d="M7 20H4.5C5 17 4 14.5 4 11.5a8 8 0 0 1 16 0c0 3-1 5.5-.5 8.5H17c-.5-3 .5-5.5.5-8.5a5.5 5.5 0 0 0-11 0C6.5 14.5 7.5 17 7 20z"/>`,
`<path d="M7 10h9.5c1 5-1 9.5-2.5 9.5H9.5C8 19.5 6 15 7 10zM7 12c-2.5-.5-3-2.5-4.5-3M16.5 11.5c5-1.5 5 4.5-.3 5M8.5 10c.5-2.5 6-2.5 6.5 0M11.7 8V6.3"/>`,
`<circle cx="12" cy="12" r="4.8"/><path d="M7.7 14.5C4.5 16.7 2.7 18.3 3.3 19.3c1 1.5 6-.8 11-4s8.5-6.7 7.5-8.2c-.6-1-2.8-.2-5.8 1.4"/><path d="M5 4.5v3M3.5 6h3"/>`,
`<path d="M12 12c-3-2-3-6.5 0-8.5 3 2 3 6.5 0 8.5zM12 12c-3 2-3 6.5 0 8.5 3-2 3-6.5 0-8.5zM12 12c2-3 6.5-3 8.5 0-2 3-6.5 3-8.5 0zM12 12c-2-3-6.5-3-8.5 0 2 3 6.5 3 8.5 0z"/>`];
/* [fon, yulduz, chiziq, belgi] */
const RG=[["#1a2850","#1f2f5d","#3b4f86","#7d8fbd"],["#a94a2b","#cf6a41","#f0a67c","#fff3e4"],["#1c4cab","#3674e0","#8fb6ff","#ffffff"],["#0b7f7b","#1fb3a6","#8ff0e0","#ffffff"],["#b97a13","#eeb640","#fff0b8","#4a2c00"]];
function koshin(i,d,s=""){const[f,y,c,b]=RG[d],kv=(a)=>`<rect x="14" y="14" width="36" height="36" rx="1.5" fill="${y}" stroke="${c}" stroke-width="1.2"${a?' transform="rotate(45 32 32)"':""}/>`;
  return`<svg viewBox="0 0 64 64" aria-hidden="true" ${s}><rect x=".8" y=".8" width="62.4" height="62.4" rx="5" fill="${f}" stroke="${c}" stroke-width="1.2"${d?"":' stroke-dasharray="3 3"'}/>${d?`<g fill="none" stroke="${c}" stroke-width="1.3" opacity=".75"><path d="M1 15Q12 12 15 1M63 15Q52 12 49 1M1 49Q12 52 15 63M63 49Q52 52 49 63"/></g><g fill="${c}"><circle cx="6.5" cy="6.5" r="2"/><circle cx="57.5" cy="6.5" r="2"/><circle cx="6.5" cy="57.5" r="2"/><circle cx="57.5" cy="57.5" r="2"/></g>${kv(1)}${kv(0)}<rect x="14.6" y="14.6" width="34.8" height="34.8" fill="${y}" transform="rotate(45 32 32)"/>`:`<path d="M32 7L57 32 32 57 7 32z" fill="${y}"/>`}<g transform="translate(17.5 17.5) scale(1.208)" fill="none" stroke="${b}" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">${G[i]}</g></svg>`}

/* ---------- KO'RINISH ---------- */
const st=document.createElement("style");st.textContent=`
.n-p{position:relative;max-width:470px;margin:14px auto 0;padding:10px;border-radius:12px 12px 0 0;background:#0a1433;border:2px solid #d9a441;border-bottom:0}
.n-g{display:grid;grid-template-columns:repeat(6,1fr);gap:5px}.n-g button{display:block;border-radius:7px;aspect-ratio:1;position:relative}.n-g svg{display:block;width:100%;height:100%}.n-g .on{box-shadow:0 0 0 3px #ffe9b0;z-index:1}
.n-a{grid-column:2/6;grid-row:2/7;position:relative;display:flex;flex-direction:column;align-items:center;justify-content:flex-end;text-align:center;padding:0 12px 10px;min-width:0}.n-a>svg.ar_{position:absolute;inset:0;width:100%;height:100%}.n-a>*{position:relative}.n-a .kt{width:54%;height:auto;max-width:132px;filter:drop-shadow(0 6px 12px #0008)}.n-a b{font-size:21px;line-height:1.15;margin-top:12px}.n-a small{font-size:14px;color:#cfd9f2}
.n-z{display:flex;gap:5px;margin-top:8px}.n-z i{width:20px;height:20px;border-radius:5px;background:#1a2850;border:1.5px solid #3b4f86}
.n-b{max-width:470px;margin:0 auto;background:#1b2c5e;border:2px solid #d9a441;border-radius:0 0 12px 12px;padding:14px 16px 16px;min-height:150px}.n-b p{font-size:17px;font-weight:650;line-height:1.35}.n-b .ch{height:12px;border-radius:3px;background:#0a1433;overflow:hidden;margin:12px 0 6px}.n-b .ch u{display:block;height:100%;background:var(--r)}.n-b .so{display:flex;justify-content:space-between;gap:10px;font-size:14px;color:var(--soft)}.n-b .btn{margin:12px 0 0;border-radius:8px}
.n-s{display:flex;align-items:baseline;gap:8px;margin:6px 0 2px}.n-s b{font-size:40px;line-height:1;color:var(--main)}.n-s span{color:var(--soft)}
.n-t{display:flex;gap:22px;border-bottom:1px solid var(--line);margin:4px 0 6px}.n-t button{min-height:46px;font-weight:700;color:var(--soft);border-bottom:3px solid transparent}.n-t .on{color:var(--ink);border-color:var(--main)}
.n-l{display:flex;align-items:center;gap:12px;padding:11px 2px;border-bottom:1px solid var(--line)}.n-l>b{min-width:30px;text-align:center;font-size:17px;color:var(--soft)}.n-l>span{flex:1;min-width:0}.n-l strong{display:block;line-height:1.25}.n-l small{color:var(--soft);font-size:14px}.n-l em{font-style:normal;font-weight:800;font-size:21px;color:var(--main);text-align:right;line-height:1.05}.n-l em small{display:block;font-weight:500;font-size:12px}.n-l u{display:flex;height:7px;max-width:190px;border-radius:2px;overflow:hidden;background:#0a1433;margin-top:6px}.n-l u i{display:block;height:100%}.n-l.me{background:#f0b94a1f;box-shadow:inset 4px 0 0 var(--main);padding-left:10px}
.n-u{display:flex;flex-wrap:wrap;gap:6px 14px;font-size:14px;color:var(--soft);margin:10px 0 0}.n-u i{display:inline-block;width:12px;height:12px;border-radius:3px;margin-right:6px;vertical-align:-1px}
.s-m{font-size:21px;line-height:1.35;font-weight:650;margin:8px 0 4px}.s-m b{color:var(--main)}
.s-gl{max-width:470px;margin:12px auto 0;padding:0 10px}.s-gl .pp{height:12px;background:repeating-linear-gradient(90deg,#efe0c0 0 2px,transparent 2px 7px);opacity:.75}.s-gl .tn{background:#5a1a24;border:5px solid #8e2f33;outline:2px solid #e9c987;outline-offset:-4px;padding:13px 11px}.s-gl .hk{display:grid;grid-template-columns:repeat(7,1fr);gap:4px}.s-gl .hk span{text-align:center;font-size:13px;color:#f1dcc0;padding-bottom:3px}.s-gl .hk button{aspect-ratio:1.25;position:relative;display:block}.s-gl .hk svg{display:block;width:100%;height:100%}.s-gl .hk .on{box-shadow:0 0 0 2px #fff3d6}
.s-j{margin:8px 0 0}.s-j .tx{display:flex;align-items:flex-end;gap:6px;padding:12px 8px 0;border-bottom:12px solid #6b4423;box-shadow:0 3px 0 #43290f;margin-bottom:20px;min-height:214px}.s-j button{flex:1 1 0;max-width:70px;min-width:0;position:relative;height:var(--h);border-radius:4px 4px 0 0;background:#22325f;overflow:hidden;border:1px solid #3b4f86;border-bottom:0}.s-j button u{position:absolute;left:0;right:0;bottom:0;background:var(--c)}.s-j button b{position:absolute;left:0;right:0;top:8px;bottom:34px;writing-mode:vertical-rl;transform:rotate(180deg);display:flex;align-items:center;justify-content:flex-start;font-size:14px;line-height:1.05;font-weight:700;white-space:nowrap;text-shadow:0 1px 3px #000a}.s-j button small{position:absolute;left:0;right:0;bottom:6px;text-align:center;font-size:12.5px;font-weight:800;text-shadow:0 1px 3px #000c}.s-j .on{outline:3px solid #ffe9b0;outline-offset:-1px}
.s-i{min-height:58px;background:var(--card);border-radius:8px;padding:12px 14px;border-left:4px solid var(--main);display:flex;align-items:center;gap:12px;justify-content:space-between}.s-i button{flex:none;background:var(--main);color:var(--on);font-weight:800;padding:0 14px;min-height:44px;border-radius:8px}
.s-f{display:block;width:100%;max-width:440px;margin:6px auto 0}.s-f text{fill:var(--ink);font-size:14px;font-weight:700}.s-f .k{fill:var(--soft);font-size:12.5px;font-weight:500}
.n-y{position:fixed;inset:0;z-index:25;background:#060b1ee6;display:grid;place-items:center;padding:22px;color:#f7f0df}.n-y>div{text-align:center;max-width:340px;width:100%}.n-y .kt{width:150px;height:150px}.n-y h2{font-size:30px;margin:16px 0 2px;line-height:1.15}.n-y p{color:#cfd9f2;font-size:17px}.n-y .btn{background:#f0b94a;color:#241700;margin-top:20px;border-radius:10px}
@media(prefers-reduced-motion:no-preference){.n-y .kt{animation:nq .55s cubic-bezier(.2,.9,.3,1)}}@keyframes nq{0%{transform:translateY(-70px) rotate(-8deg);opacity:0}}
@media(min-width:700px){.s-j button{max-width:84px}}`;document.head.append(st);
/* ichki sahifa, lekin Profil ranglarida */
const och=h=>{tab="profil";N.ich=1;try{show(h,true)}finally{N.ich=0}};
const chiz=D=>{const n=[0,0,0,0,0];D.forEach(d=>{for(let j=1;j<=d;j++)n[j]++});return n.slice(1)};
const yol=n=>`<u aria-hidden="true">${n.map((x,j)=>`<i style="width:${x/64*100}%;background:${RG[j+1][1]}"></i>`).join("")}</u>`;
let tan=null,sf=0,bos=0;
/* ---------- NISHONLARIM ---------- */
function nishonlar(){const V=qiymat(),D=darlar(V),n=yig(D);if(tan==null)tan=yaqin(V);
  const T=i=>`<button data-nk="${i}" class="${i===tan?"on":""}" aria-pressed="${i===tan}" aria-label="${esc(K[i][0])}, ${BY[D[i]]}">${koshin(i,D[i])}</button>`;
  /* Joylashuv: tepada 6 ta, ikki yonda 5 tadan */
  const tk=[0,1,2,3,4,5].map(T).join(""),yn=[0,1,2,3,4].map(r=>T(6+r*2).replace("<button","<button style=\"grid-column:1;grid-row:"+(r+2)+"\"")+T(7+r*2).replace("<button","<button style=\"grid-column:6;grid-row:"+(r+2)+"\"")).join("");
  och(`${back}<h1>Nishonlarim</h1><div class="n-s"><b>${n}</b><span>/ 64 nishon</span></div><p class="sub" style="margin:4px 0 0">Har yutuq darvozangizga bitta koshin qo'yadi. Koshinni bosib ko'ring.</p>
  <div class="n-p"><div class="n-g">${tk}${yn}<div class="n-a" id="na"></div></div></div><div class="n-b" id="nb_" aria-live="polite"></div>
  <p class="n-u">${[1,2,3,4].map(j=>`<span><i style="background:${RG[j][1]}"></i>${j}. ${BY[j]}</span>`).join("")}</p>
  <h2>Kim nechta nishon yig'di?</h2><div class="n-t"><button data-nf="0" class="${sf?"":"on"}" aria-pressed="${!sf}">Hamma</button><button data-nf="1" class="${sf?"on":""}" aria-pressed="${!!sf}">Sinfim</button></div><div id="nl" aria-live="polite"><p class="sub">Yuklanmoqda…</p></div>`);
  tafsil(V,D);jadval();sora().then(o=>{const l=$("#nl");if(!l)return;if(o){const W=qiymat(),E=darlar(W);if(E.join()!==D.join()){const y=scrollY;if(!bos)tan=yaqin(W);qayta(W,E);scrollTo(0,y)}else tafsil(W,E)}jadval()})}
function qayta(V,D){const b=document.querySelector(".n-s b");if(b)b.textContent=yig(D);document.querySelectorAll("[data-nk]").forEach(x=>{const i=+x.dataset.nk;x.innerHTML=koshin(i,D[i]);x.setAttribute("aria-label",K[i][0]+", "+BY[D[i]])});tafsil(V,D)}
function tafsil(V=qiymat(),D=darlar(V)){const a=$("#na"),b=$("#nb_");if(!a)return;const i=tan,d=D[i],[nom,ish,B,at,tg_]=K[i],k=B[d],r=RG[Math.min(4,d+1)][1],q=SV&&SV.kim?SV.kim[i]:null;
  a.innerHTML=`<svg class="ar_" viewBox="0 0 200 250" preserveAspectRatio="none" aria-hidden="true"><path d="M4 250V92C4 50 62 34 100 4c38 30 96 46 96 88v158" fill="#16295f" stroke="#d9a441" stroke-width="2" vector-effect="non-scaling-stroke"/><path d="M14 250V96c0-36 52-50 86-78 34 28 86 42 86 78v154" fill="none" stroke="#2cc4b4" stroke-width="1.2" opacity=".55" vector-effect="non-scaling-stroke"/></svg>${koshin(i,d,'class="kt"')}<b>${esc(nom)}</b><small>${d?BY[d]+" koshin":"Hali qo'yilmagan"}</small><span class="n-z" role="img" aria-label="4 tadan ${d} ta bo'yoq">${[1,2,3,4].map(j=>`<i style="${j<=d?`background:${RG[j][1]};border-color:${RG[j][2]}`:""}"></i>`).join("")}</span>`;
  b.innerHTML=(k?`<p>${BY[d+1]} uchun: ${esc(ish.replace("{n}",son(k)))}</p><div class="ch" style="--r:${r}"><u style="width:${V[i]?Math.max(3,Math.min(100,V[i]/k*100)):0}%"></u></div><div class="so"><span>${son(Math.min(V[i],k))} / ${son(k)}</span>${q!=null?`<span>${q?`${q} o'quvchida bor`:"Hali hech kimda yo'q"}</span>`:""}</div>`:`<p>Zo'r! Bu koshin to'liq zarhallandi.</p><div class="so" style="margin-top:8px"><span>Natijangiz: ${son(V[i])}</span>${q?`<span>${q} o'quvchida bor</span>`:""}</div>`)+`<button class="btn" ${i===13&&men().tk!=null?"data-tak":at}>${i===13&&men().tk!=null?"Do'stimni chaqirish":esc(tg_)}</button>`;
  document.querySelectorAll("[data-nk]").forEach(x=>{const o=+x.dataset.nk===i;x.classList.toggle("on",o);x.setAttribute("aria-pressed",o)})}
function jadval(){const l=$("#nl");if(!l)return;const T=SV&&(sf?SV.sinf:SV.top);
  if(!T){if(vaqt)l.innerHTML=`<p class="sub">${xato==="eski"?"Ro'yxat tez orada ochiladi. Nishonlaringiz esa hozirdan yig'ilyapti.":"Ro'yxat ochilmadi. Internetni tekshirib, sahifani qayta oching."}</p>`;return}
  const o=yig(darlar(qiymat())),m=sf?SV.smen:SV.men,s=yig(darlar(SV.v));
  l.innerHTML=(T.length?T.map(([n,a,c,b,z,h])=>`<div class="n-l ${z?"me":""}"><b>${n}</b><span><strong>${esc(a)}${z?" (siz)":""}</strong><small>${esc(c)}</small>${yol(h)}</span><em>${b}<small>nishon</small></em></div>`).join(""):`<p class="sub">Hali hech kim nishon olmagan. Birinchi bo'ling!</p>`)+(m&&!T.some(x=>x[4])?`<div class="n-l me"><b>${m}</b><span><strong>Siz</strong>${yol(chiz(darlar(SV.v)))}</span><em>${s}<small>nishon</small></em></div>`:"")+(!men().adm&&o>s?`<p class="meta" style="margin-top:12px">Sizda ${o} ta nishon bor. Ro'yxatga qolgani keyinroq qo'shiladi, chunki bir kunda 400 balldan ortig'i ertaga yoziladi.</p>`:"")+(men().adm?`<p class="meta" style="margin-top:12px">Ustoz ro'yxatda ko'rinmaydi.</p>`:"")}
let vaqt=0,xato="",kut=null;
async function sora(){if(kut)return kut;if(SV&&vaqt&&Date.now()-vaqt<12e4)return SV;
  kut=(async()=>{let r=null;try{r=window.FL?await FL.call({act:"n_top"}):null}catch(e){}vaqt=Date.now();kut=null;
    if(r&&r.nis){SV=r;xato="";save("ek_nis",SV);kunlar(SV.kun);return SV}xato=r&&(r.me||r.err==="xato")?"eski":"net";return null})();return kut}

/* ---------- KUNLIK BALLAR ---------- Har kungi ball telefonda va Telegram bulutida saqlanadi, serverdan oxirgi kunlar qo'shiladi */
const kunlar=x=>{const o=load("ek_kunlar",{}),m=men();let y=0;const q=(k,b)=>{b=+b||0;if(b>(o[k]||0)){o[k]=b;y=1}};if(x)for(const k in x)if(/^D\d{8}$/.test(k))q(k,x[k]);if(m.d)q(kunK(),m.d);
  if(y){const L=Object.keys(o).sort();while(L.length>120)delete o[L.shift()];save("ek_kunlar",o)}return o};
const HF=["Du","Se","Cho","Pa","Ju","Sha","Yak"],OY=["yanvar","fevral","mart","aprel","may","iyun","iyul","avgust","sentabr","oktabr","noyabr","dekabr"],GR=["#3a1219","#a3352f","#d3602f","#eda03c","#ffe08a"],quv=b=>!b?0:b<100?1:b<250?2:b<400?3:4;
const naqsh=(q,bo)=>`<svg viewBox="0 0 50 40" preserveAspectRatio="none" aria-hidden="true">${bo?`<rect x="1" y="1" width="48" height="38" fill="none" stroke="#8e2f33" stroke-dasharray="3 4"/>`:`<rect width="50" height="40" fill="${GR[q]}"/>${q?`<path d="M25 3L47 20 25 37 3 20z" fill="#3a1219" opacity=".45"/><path d="M25 9L39 20 25 31 11 20z" fill="${GR[q]}"/><path d="M25 15l6 5-6 5-6-5z" fill="#5a1a24"/><path d="M0 0h9L0 7zM50 0h-9l9 7zM0 40h9l-9-7zM50 40h-9l9-7z" fill="#3a1219" opacity=".45"/>`:`<path d="M25 14l8 6-8 6-8-6z" fill="#5a1a24"/>`}`}</svg>`;
function gilam(O){const b=new Date(),h=(b.getDay()+6)%7;let s=HF.map(x=>`<span>${x}</span>`).join("");
  for(let i=-28-h;i<=6-h;i++){const t=new Date(Date.now()+i*864e5),k=kunK(i),v=O[k]||0,a=`${t.getDate()}-${OY[t.getMonth()]}`;s+=i>0?`<span aria-hidden="true" style="padding:0;aspect-ratio:1.25">${naqsh(0,1)}</span>`:`<button data-gk="${k}" data-ga="${a}" aria-label="${a}: ${v} ball">${naqsh(quv(v))}</button>`}
  return`<div class="s-gl"><div class="pp"></div><div class="tn"><div class="hk">${s}</div></div><div class="pp"></div></div><p class="n-u" style="justify-content:center"><span>Kam</span>${GR.slice(1).map(c=>`<i style="background:${c};width:18px;margin:3px 0 0"></i>`).join("")}<span>400 ball</span></p>`}

/* ---------- STATISTIKAM ---------- */
const YN=[["Grammatika",0],["O'qish",2],["Kitoblar",3],["Qo'shiqlar",4],["Shadowing",5],["Hikoyalar",6],["Multfilm",8],["Lug'at",9]];
function gul(V){let s="";const cx=170,cy=150;YN.forEach(([n,i],j)=>{const a=j*45,d=dar(i,V[i]),k=K[i][2][d],u=d>3?4:d+Math.min(1,V[i]/k)*.999,r=18+u*19,g=(l,c,f)=>`<path d="M${cx} ${cy}C${cx-l*.34} ${cy-l*.42} ${cx-l*.2} ${cy-l*.85} ${cx} ${cy-l}C${cx+l*.2} ${cy-l*.85} ${cx+l*.34} ${cy-l*.42} ${cx} ${cy}Z" transform="rotate(${a} ${cx} ${cy})" ${f}fill="${c}"/>`;
    s+=g(94,"none",'stroke="#3b4f86" stroke-width="1.3" ')+(V[i]?g(r,RG[Math.max(1,d)][1],""):"");const q=(a-90)*Math.PI/180,x=cx+Math.cos(q)*(j%4===2?103:112),y=cy+Math.sin(q)*(j%4===0?112:108),an=j%4===0?"middle":j<4?"start":"end";s+=`<text x="${x.toFixed(0)}" y="${(y+(j===0?-8:j===4?8:-2)).toFixed(0)}" text-anchor="${an}">${n}</text><text class="k" x="${x.toFixed(0)}" y="${(y+(j===0?7:j===4?23:14)).toFixed(0)}" text-anchor="${an}">${son(V[i])} ta</text>`});
  return`<svg class="s-f" viewBox="-35 8 410 292" role="img" aria-label="${YN.map(([n,i])=>n+": "+V[i]).join(", ")}">${s}<circle cx="${cx}" cy="${cy}" r="11" fill="#f0b94a"/><circle cx="${cx}" cy="${cy}" r="5" fill="#7a4b00"/></svg>`}
function kitob(){const I=ishlar(),L=KT.map(([n,N_,re,h,c])=>({n:n.replace("?",""),y:n[0]==="?",N:N_,h,c,o:Math.min(N_,Object.keys(I).filter(k=>re.test(k)&&(k[0]!=="r"||I[k]>=3)).length)})).filter(x=>!x.y||x.o),T=[];for(let i=0;i<L.length;i+=6)T.push(L.slice(i,i+6));kitob.L=L;
  return`<div class="s-j">${T.map((t,a)=>`<div class="tx">${t.map((x,b)=>`<button data-kb="${a*6+b}" style="--h:${176+(x.n.length*7+b*11)%26}px;--c:${x.c}" aria-label="${esc(x.n)}: ${x.o} / ${x.N}"><u style="height:${x.o/x.N*100}%"></u><b lang="en">${esc(x.n)}</b><small>${x.o===x.N?"✓":Math.round(x.o/x.N*100)+"%"}</small></button>`).join("")}</div>`).join("")}</div><div class="s-i" id="sk_" aria-live="polite"></div>`}
function kitobTanla(i){const x=kitob.L[i],o=$("#sk_");if(!x||!o)return;document.querySelectorAll("[data-kb]").forEach(b=>b.classList.toggle("on",+b.dataset.kb===i));
  o.innerHTML=`<span><b lang="en">${esc(x.n)}</b><br><span style="color:var(--soft)">${x.o===x.N?`Hammasi tugadi: ${x.N} ta`:x.o?`${x.o} ta tugadi, ${x.N-x.o} ta qoldi`:`Hali boshlanmagan, ${x.N} ta bor`}</span></span><button ${x.h?"data-kitob":'data-tab="read"'}>${x.o&&x.o<x.N?"Davom etish":"Ochish"}</button>`}
function gap(O){const m=men(),h=(new Date().getDay()+6)%7;let a=0,b=0,f=0,kd=0;for(let i=-h;i<=0;i++){a+=O[kunK(i)]||0;if(O[kunK(i)])f++}if((m.w||0)>a){a=m.w;f=0};for(let i=-h-7;i<=-h-7+h;i++)b+=O[kunK(i)]||0;for(let i=-h-7;i<-h;i++)if(O[kunK(i)])kd++;
  return`<p class="s-m">${a?`Bu hafta <b>${son(a)} ball</b> yig'dingiz${f?`, ${f} kun dars qildingiz`:""}.${kd>2&&b?a>b?` O'tgan haftaning shu kunidan ${son(a-b)} ball oldindasiz.`:a<b?` O'tgan haftaning shu kuniga yetishga ${son(b-a)} ball qoldi.`:"":""}`:"Bu hafta hali ball yig'madingiz. Bitta mashq ishlang, gilamingiz to'qila boshlaydi."}</p>`}
function statistika(){const chizish=()=>{const V=qiymat(),O=kunlar(),I=ishlar(),g=Object.keys(I).filter(k=>/^g\d+\.[0-5]$/.test(k)&&I[k]>0),yl=g.length?(g.reduce((a,k)=>a+Math.min(3,+I[k]),0)/g.length).toFixed(1).replace(".",","):0,T=YN.map(([n,i])=>[n,dar(i,V[i])+Math.min(.99,V[i]/(K[i][2][dar(i,V[i])]||1)),V[i]]).sort((a,b)=>b[1]-a[1]),q=yaqin(V);
  och(`${back}<h1>Statistikam</h1>${gap(O)}${window.UNVON?UNVON.karta():""}
  <h2>Kunlarim gilami</h2><p class="sub" style="margin:0">Har dars qilgan kuningiz bitta naqsh. Ko'p ball yig'ilsa, naqsh yorug'roq.</p>${gilam(O)}<p id="gt" role="status" style="text-align:center;min-height:26px;font-weight:700;margin-top:6px"></p>
  <h2>Kitob javonim</h2><p class="sub" style="margin:0">Kitob o'qiganingiz sari rangga to'ladi.</p>${kitob()}
  <h2>Qaysi bo'limda qancha ishladim</h2>${gul(V)}<p style="margin-top:6px">${T[0][2]?`Eng oldinda: <b>${esc(T[0][0])}</b>. ${T[7][2]?"Kamroq ishlagan bo'limingiz":"Hali boshlamagan bo'limingiz"}: <b>${esc(T[7][0])}</b>.`:"Bitta mashq ishlasangiz, birinchi gulbarg ochiladi."}${g.length>4?` Grammatika mashqlarida o'rtacha <b>${yl} yulduz</b> olyapsiz (3 tadan).`:""}</p>
  <h2>Eng yaqin nishon</h2><button class="p-n" data-nq="${q}"><span class="kk">${koshin(q,dar(q,V[q]))}</span><span><b>${esc(K[q][0])}</b><small>${esc(K[q][1].replace("{n}",son(K[q][2][dar(q,V[q])]||K[q][2][3])))}. Hozir ${son(V[q])} ta</small></span></button>`);
  const L=kitob.L;let j=L.findIndex(x=>x.o&&x.o<x.N);kitobTanla(j<0?0:j)};
  chizish();const e=JSON.stringify(load("ek_kunlar",{}));sora().then(o=>{if(o&&$("#gt")&&JSON.stringify(load("ek_kunlar",{}))!==e){const y=scrollY;chizish();scrollTo(0,y)}})}

/* ---------- PROFIL SAHIFASIGA ---------- */
function profil(){const V=qiymat(),D=darlar(V),O=kunlar();return`<button class="p-w" data-nis><span class="dv" aria-hidden="true">${D.map((d,i)=>koshin(i,d)).join("")}</span><span class="nm"><b>Nishonlarim</b><small>${yig(D)} / 64 nishon. Kim nechta olganini ham ko'ring</small></span></button>
  <button class="p-n" data-sts><span class="gk" aria-hidden="true">${[-6,-5,-4,-3,-2,-1,0].map(i=>{const b=O[kunK(i)]||0;return`<i style="height:${b?Math.max(16,Math.min(100,b/4)):8}%;background:${b?GR[quv(b)]:"#3b4f86"}"></i>`}).join("")}</span><span><b>Statistikam</b><small>Ballarim, kitoblarim va kunlarim</small></span></button>`}

/* ---------- YANGI NISHON ---------- Birinchi marta jim eslab qolinadi, keyin har yangisi tabriklanadi */
function tek(){const m=men();if(!m.ism||m.adm||document.querySelector("[role=dialog]"))return;const D=darlar(qiymat()),e=load("ek_nisd",null);kunlar();
  if(!e||e.length!==16){save("ek_nisd",D);return}const Y=D.map((d,i)=>d>e[i]?i:-1).filter(i=>i>=0);if(!Y.length)return;save("ek_nisd",D.map((d,i)=>Math.max(d,e[i])));
  const i=Y[0],d=D[i],x=document.createElement("div");x.className="n-y";x.setAttribute("role","dialog");x.setAttribute("aria-modal","true");x.setAttribute("aria-label","Yangi nishon");
  x.innerHTML=`<div>${koshin(i,d,'class="kt"')}<h2>${esc(K[i][0])}</h2><p>${BY[d]} koshin darvozangizga qo'yildi.${Y.length>1?` Yana ${Y.length-1} ta yangi nishon bor.`:""}</p><button class="btn" data-nb="1">Darvozamni ko'rish</button><button class="btn" data-nb="0" style="background:none;color:#f7f0df;margin-top:2px">Davom etish</button></div>`;
  document.body.append(x);x.querySelector("button").focus();x.onclick=e=>{const b=e.target.closest("[data-nb]");if(!b)return;e.stopPropagation();x.remove();if(b.dataset.nb==="1"){tan=i;bos=1;nishonlar()}}}

document.addEventListener("click",e=>{const b=e.target.closest("button");if(!b)return;const d=b.dataset;
  if("nis"in d){tan=null;bos=0;nishonlar()}else if("sts"in d)statistika();else if(d.nq){tan=+d.nq;bos=1;nishonlar()}else if(d.nk){tan=+d.nk;bos=1;tafsil()}
  else if(d.nf){sf=+d.nf;document.querySelectorAll("[data-nf]").forEach(x=>{const o=+x.dataset.nf===sf;x.classList.toggle("on",o);x.setAttribute("aria-pressed",o)});jadval()}
  else if(d.gk){const v=load("ek_kunlar",{})[d.gk]||0;document.querySelectorAll("[data-gk]").forEach(x=>x.classList.toggle("on",x===b));$("#gt").textContent=`${d.ga}: ${v?son(v)+" ball":"yozilgan ball yo'q"}`}
  else if(d.kb)kitobTanla(+d.kb)});
const N=window.NISHON={ich:0,profil,tek,nishonlar,statistika,hisob};
if(tab==="profil"&&!inner)home();setTimeout(tek,2500);
})();
