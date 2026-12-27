/* O'qish bo'limi: papkalar. Har bir kitobcha alohida papkada turadi.
   YANGI PAPKA QO'SHISH: PAPKALAR ichidagi namunaning boshidan // ni olib tashlang, "sahifa" ga kitobcha faylini yozing. */
const PAPKALAR=[
  {nom:"Speed Reading",izoh:"30 kunlik kurs: 24 ta matn, ovozi bilan",belgi:"⚡",rang:"#ff8a3d",sahifa:"speed"},
//{nom:"Reading Marathon",izoh:"Har kuni bitta matn",belgi:"🏃",rang:"#4fb7c5",sahifa:"marathon.html"},
//{nom:"Wonders of Reading",izoh:"Hikoyalar va mashqlar",belgi:"✨",rang:"#ffcf5c",sahifa:"wonders.html"},
];
/* 30 kunlik Speed Reading: 24 matn + har 5-kuni takrorlash. Matnlar speed.html ichida. */
(()=>{
const T=["What Is Speed Reading?|Tez o'qish nima?","What Would Life Be Like in the Future?|Kelajakda hayot qanday bo'ladi?","Why Setting Clear Goals Is Important|Nega aniq maqsad qo'yish muhim?","Unusual Customs and Traditions|Dunyoning g'aroyib urf-odatlari","Why Sleep Is Important|Nega uyqu muhim?","Reading and Its Benefits|Mutolaa va uning foydalari","A Brief History of Tea|Choyning qisqacha tarixi","Chocolate|Shokolad","How to Be Innovative|Qanday qilib ijodkor bo'lish mumkin?","The Wonders of Honeybees|Asalarilar mo'jizasi","The Amazing World of Ants|Chumolilarning ajoyib dunyosi","The Amazing World of Smart Plants|Aqlli o'simliklar olami","Why Lazy People Might Be Very Creative|Nega dangasalar ijodkor bo'lishi mumkin?","Reading People|Odamlarni o'qish san'ati","Why Being Introverted Is Good|Nega introvert bo'lish yaxshi?","Why Being Extroverted Is Good|Nega ekstrovert bo'lish yaxshi?","The Importance of Positive Thinking|Ijobiy fikrlashning ahamiyati","Why Reading News Is Killing Your Time|Nega yangiliklar vaqtingizni o'g'irlaydi?","Charlie Chaplin|Kambag'allikdan afsonagacha","Different Types of Learners|O'quvchilar turlari","Do Animals Talk to Each Other?|Hayvonlar bir-biri bilan gaplashadimi?","The Possibility of Aliens|O'zga sayyoraliklar bormi?","Why Do People Look Different?|Nega odamlar turlicha ko'rinadi?","The History of Potatoes|Kartoshka tarixi"];
const go=h=>location.href="speed.html#"+h;
let ochiq=false;
const st=document.createElement("style");st.textContent=`.fd{display:block;position:relative;width:100%;margin:36px 0 0;padding:18px;border-radius:4px 18px 18px;background:var(--f);color:#14181f;min-height:128px}.fd:before{content:"";position:absolute;left:0;top:-15px;width:42%;height:16px;border-radius:10px 10px 0 0;background:var(--f);filter:brightness(.86)}.fd b{display:block;font-size:25px;line-height:1.15;font-weight:800;padding-right:54px}.fd span{display:block;margin:4px 54px 12px 0}.fd small{display:inline-block;background:#ffffffd9;border-radius:9px;padding:4px 12px;font-size:15px;font-weight:700}.fd i{position:absolute;right:16px;top:16px;font-style:normal;font-size:38px;line-height:1}`;document.head.append(st);
function kunlar(){const u=load("speed-reading-24",{}).u||{};let ok=0,n=0;for(let d=1;d<=30;d++){const rev=d%5===0,k=rev?0:++n;if(rev?done["rev"+d]:(u[k]&&u[k].d&&u[k].d.t))ok++}return ok}
function papkalar(){ochiq=false;
  show(`<h1>O'qish</h1><p class="sub">Papkani tanlang va o'qishni boshlang.</p>`+PAPKALAR.map((p,i)=>`<button class="fd" data-fd="${i}" style="--f:${p.rang}"><b lang="en">${esc(p.nom)}</b><span>${esc(p.izoh)}</span><small>${p.sahifa==="speed"?kunlar()+" / 30 kun bajarildi":"Ochish"}</small><i aria-hidden="true">${p.belgi}</i></button>`).join(""),false)}
function read(){ochiq=true;
  const u=load("speed-reading-24",{}).u||{};let n=0,ok=0,out="";
  for(let d=1;d<=30;d++){
    const rev=d%5===0,k=rev?0:++n,[a,b]=rev?["Takrorlash kuni","So'z o'yinlari va natijalar"]:T[k-1].split("|");
    const f=rev?done["rev"+d]:(u[k]&&u[k].d&&u[k].d.t);if(f)ok++;
    if(d%5===1)out+=`<h2>${d}–${d+4}-kunlar</h2>`;
    out+=`<button class="card ${f?"done":""}" ${rev?`data-rev="${d}"`:`data-read="${k}"`}><span class="row"><span class="num">${f?"✓":d}</span><span><span class="name"${rev?"":' lang="en"'}>${rev?"🎮 ":""}${esc(a)}</span><span class="meta">${esc(b)}</span></span></span></button>`}
  show(`${back}<h1>30 kunlik Speed Reading</h1><p class="sub">Har kuni bitta matn: tinglang, vaqtga o'qing, so'zlarni yodlang. ${ok} / 30 kun bajarildi.</p><button class="btn alt" data-res>Tezligim va natijalarim</button>${out}`,true)}
fetch("speed.html",{method:"HEAD"}).then(r=>{if(!r.ok)return;
  const b=document.createElement("button");b.dataset.tab="read";b.innerHTML="<i>📖</i>O'qish";
  document.querySelector('nav [data-tab="learn"]').before(b);
  const old=home;home=()=>tab==="read"?papkalar():old();
  document.addEventListener("click",e=>{const x=e.target.closest("button");if(!x)return;const d=x.dataset;
    if(d.fd){const p=PAPKALAR[+d.fd];p.sahifa==="speed"?read():location.href=p.sahifa}else if(d.read)go("u-"+d.read);else if(d.rev){mark("rev"+d.rev);go("arcade")}else if("res" in d)go("natija")});
  addEventListener("pageshow",e=>{if(e.persisted&&tab==="read")ochiq?read():papkalar()});
  if(new URLSearchParams(location.search).get("tab")==="read"){tab="read";home();read()}
}).catch(()=>{});
})();
