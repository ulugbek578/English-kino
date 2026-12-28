/* Bugungi darsim: har kuni 3 ta vazifa (grammatika, o'qish, video). Daraja sinfga qarab tanlanadi, o'quvchi o'zgartira oladi.
   Reja kun davomida o'zgarmaydi. Kamida bitta vazifa bajarilgan kun ketma-ket kunlar hisobiga qo'shiladi. */
(()=>{
const DAR={
a:{n:"🌱 Boshlang'ich",s:"1–4-sinf",video:["gogo","masha","peppa"],oqish:["leaders","savollar"]},
b:{n:"🚀 O'rta",s:"5–7-sinf",video:["masha","media"],oqish:["leaders","savollar","speed"]},
c:{n:"🏆 Yuqori",s:"8–11-sinf",video:["media"],oqish:["speed","marathon"]}};
const MULT={gogo:["gogo.html","gogo39",39,"🐲","Gogo Loves English"],masha:["masha.html","mult50",50,"🐻","Masha and The Bear"],peppa:["peppa.html","peppa1",107,"🐷","Peppa Pig"]};
const KURS={
leaders:{n:"English Reading & Comprehension",b:"✨",x:"erc-uz-1",f:"leaders.html#u",kun:30,q:["oqish","sozlar","qoida","mashq","oyin","gapirish"]},
savollar:{n:"Big Questions, Simple Answers",b:"🌍",x:"big-questions-1",f:"savollar.html#u",kun:17,q:["o","s","b","t","g","d"]},
speed:{n:"Speed Reading",b:"⚡",x:"speed-reading-24",f:"speed2.html#u-",kun:30,rev:1,u:1,q:["k","v","t","q","m","g"]},
marathon:{n:"Reading Marathon",b:"🏃",x:"reading-articles-book1",f:"marathon.html#u-",kun:30,u:1,q:["k","v","t","q","m","g"]}};
const sana=(z=0,k)=>{const d=k?new Date(k+"T12:00:00"):new Date();d.setDate(d.getDate()+z);return d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0")};
const matn=(p,d)=>p.rev?d-Math.floor(d/5):d;
const kunOk=(id,d)=>{const p=KURS[id],X=load(p.x,{});
  if(p.rev&&d%5===0)return!!load("ek_done",{})["rev"+d];
  const n=matn(p,d),o=p.u?((X.u||{})[n]||{}).d:(X.done||{})[n];
  return!!o&&(id==="savollar"&&d===p.kun?["r","q"]:p.q).every(k=>o[k])};
/* Grammatika darslari ro'yxatini grammar.js ning o'zidan olamiz: yangi dars qo'shilsa, bu yerni o'zgartirish shart emas */
function darslar(){const s=show,m=mode;let h="";try{show=x=>{h=x};mode="lessons";learn()}catch(e){}finally{show=s;mode=m}
  const t=document.createElement("template");t.innerHTML=h;
  return[...t.content.querySelectorAll("[data-gl]")].map(x=>({i:+x.dataset.gl,ok:x.classList.contains("done"),yop:x.classList.contains("g-l"),t:(x.querySelector(".name")||{}).textContent||""}))}
const bajar=t=>{
  if(t.y==="g"){if(t.rev){const D=load("ek_rev5",{ans:[],best:-1});return D.best>=0||D.ans.length>=t.rev}const G=load("ek_less",{});return t.k.every(k=>G[k])}
  if(t.y==="o")return kunOk(t.id,t.d);
  if(t.y==="m")return(load(MULT[t.id][1],{}).done||0)>=t.d;
  return!!load("ek_done",{})["v"+t.id]};
function reja(d){const L=[],D=DAR[d],g=darslar().find(x=>!x.ok&&!x.yop);
  if(g){const G=load("ek_less",{}),k=[0,1,2,3,4,5].map(j=>g.i+"."+j).filter(x=>!G[x]).slice(0,g.i<4?2:1);
    if(/^Takrorlash/.test(g.t)){const a=load("ek_rev5",{ans:[]}).ans.length;L.push({y:"g",i:g.i,rev:a+10,b:"📚",n:`${g.i+1}-dars: ${g.t}`,s:"Grammatika: 10 ta savolga javob bering"})}
    else L.push({y:"g",i:g.i,k,b:"📚",n:`${g.i+1}-dars: ${g.t}`,s:`Grammatika: navbatdagi ${k.length} ta mashq`})}
  for(const id of D.oqish){const p=KURS[id];let d=1;while(d<=p.kun&&kunOk(id,d))d++;if(d<=p.kun){L.push({y:"o",id,d,b:p.b,n:p.n,s:`O'qish: ${d}-kun`});break}}
  for(const id of D.video){
    if(id==="media"){const v=[...MEDIA.podkast.items.map(m=>["podkast",m]),...MEDIA.serial.items.map(m=>["serial",m])].find(([,m])=>!load("ek_done",{})["v"+m.id]);
      if(v){L.push({y:"v",id:v[1].id,tab:v[0],b:v[0]==="podkast"?"🎧":"🎬",n:v[1].t,s:`${v[0]==="podkast"?"Tinglash":"Video"} va qisqa test`});break}}
    else{const m=MULT[id],n=load(m[1],{}).done||0;if(n<m[2]){L.push({y:"m",id,d:n+1,b:m[3],n:m[4],s:`Video: ${n+1}-qism`});break}}}
  return L}
const daraja=()=>{const d=load("ek_daraja",""),n=parseInt((load("ek_me",{})||{}).sinf);return DAR[d]?d:n<=4?"a":n<=7?"b":n?"c":"b"};
function olov(P){const o=load("ek_olov",{n:0});if(P&&P.L&&o.k!==P.k&&P.L.some(bajar)){o.n=o.k===sana(-1,P.k)?o.n+1:1;o.k=P.k;save("ek_olov",o)}return o.k===sana()||o.k===sana(-1)?o.n:0}
const st=document.createElement("style");st.textContent=`.b-t{display:flex;align-items:center;gap:14px;margin:0 0 6px}.b-t h1{flex:1;min-width:0}.b-o{flex:none;background:var(--up);border-radius:99px;padding:8px 14px;font-weight:800;color:var(--main)}.b-p{height:12px;border-radius:9px;background:var(--up);overflow:hidden;margin:6px 0 20px}.b-p i{display:block;height:100%;background:var(--ok);border-radius:9px}
.b-c{display:block;width:100%;background:var(--card);border:2px solid transparent;border-radius:18px;padding:16px;margin-bottom:12px}.b-c.nav{border-color:var(--main)}.b-c .e{flex:none;width:54px;height:54px;border-radius:16px;background:var(--up);display:grid;place-items:center;font-size:29px}.b-c.done .e{background:var(--ok);color:#06281a;font-weight:800}.b-c .name{font-size:19px}.b-c.done .name{color:var(--soft)}.b-c .btn{margin:14px 0 0}
.b-z{background:var(--okbg);border-radius:18px;padding:18px;margin-bottom:14px}.b-z b{display:block;font-size:22px;color:var(--ok)}.b-d{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}.b-d button{background:var(--card);border:2px solid transparent;border-radius:14px;min-height:60px;padding:8px 4px;text-align:center;font-weight:700;font-size:14px}.b-d small{display:block;font-weight:400;color:var(--soft);font-size:13px}.b-d .on{border-color:var(--main)}
nav [data-tab]{padding:0 1px;overflow-wrap:normal}@media(max-width:480px){nav button{font-size:10.5px!important}}`;document.head.append(st);
/* Vocabulary (vocabulary.html): Bugun sahifasida va "Lug'at" ichida turadi */
const VQ=["s","j","e","g","h","t"],lugat=()=>{const V=load("voc-1",{}).d||{};let n=1,k=0;for(let i=1;i<=30;i++)if(VQ.every(q=>V[i]&&V[i][q]))k++;while(n<30&&VQ.every(q=>V[n]&&V[n][q]))n++;const b=V[n]?VQ.filter(q=>V[n][q]).length:0;
  return`<h2>Bugungi lug'at</h2><button class="b-c" data-voc><span class="row"><span class="e">📒</span><span><span class="name">Vocabulary</span><span class="meta">${k===30?"Hammasi tugadi! O'yinlar bilan takrorlang":b?`${n}-kun: ${b} / 6 bajarildi`:`${n}-kun: 10 ta yangi so'z va ibora`}</span></span></span></button>`};
const ln=learn;learn=()=>{ln();const f=mode==="words"&&$("#find");if(f)f.insertAdjacentHTML("beforebegin",lugat().replace("Bugungi lug'at","Har kuni 10 ta so'z")+"<h2>Mavzular bo'yicha lug'at</h2>")};
window.bugun=()=>{
  let P=load("ek_bugun",null);olov(P);const d=daraja();
  if(!P||P.k!==sana()||P.d!==d||!P.L.length){P={k:sana(),d,L:reja(d)};save("ek_bugun",P)}
  const o=olov(P),ok=P.L.map(bajar),n=ok.filter(Boolean).length,N=P.L.length,nx=ok.indexOf(false),me=load("ek_me",{})||{};
  show(`<div class="b-t"><h1>${me.ism?`Salom, ${esc(me.ism)}! 👋`:"Bugungi darsim"}</h1>${o?`<span class="b-o" aria-label="Ketma-ket ${o} kun">🔥 ${o} kun</span>`:""}</div>`+
  (n===N?`<div class="b-z"><b>${N?"🎉 Bugungi reja tugadi!":"🏆 Hamma darslar tugadi!"}</b><p>${N?"Barakalla! Yangi reja ertaga chiqadi. Yana mashq qilmoqchi bo'lsangiz, pastdagi bo'limlardan tanlang.":"Pastdagi bo'limlardan istaganingizni takrorlang."}</p></div>`
    :`<p class="sub" style="margin-bottom:4px">Bugungi ${N} ta vazifa. Bajarildi: ${n} / ${N}</p><div class="b-p"><i style="width:${n/N*100}%"></i></div>`)+
  P.L.map((t,i)=>`<button class="b-c ${ok[i]?"done":i===nx?"nav":""}" data-bv="${i}"><span class="row"><span class="e">${ok[i]?"✓":t.b}</span><span><span class="name">${esc(t.n)}</span><span class="meta">${ok[i]?"Bajarildi":esc(t.s)}</span></span></span>${i===nx?`<span class="btn">▶ Boshlash</span>`:""}</button>`).join("")+
  lugat()+`<h2>Darajam</h2><div class="b-d">${Object.entries(DAR).map(([k,v])=>`<button data-dar="${k}" class="${k===d?"on":""}" aria-pressed="${k===d}">${v.n}<small>${v.s}</small></button>`).join("")}</div>`,false)};
/* Bugundan ochilgan dars tugagach yoki orqaga bosilganda yana Bugunga qaytamiz */
let qayt=0;const oh=home;home=()=>{oh();if(qayt&&!inner&&tab!=="bugun"){qayt=0;tab="bugun";oh()}};
const ket=u=>{try{sessionStorage.setItem("ek_qayt","bugun")}catch(e){}location.href=u};
document.addEventListener("click",e=>{const x=e.target.closest("button");if(x&&x.dataset.tab)qayt=0},true);
document.addEventListener("click",e=>{const x=e.target.closest("button");if(!x)return;if("voc" in x.dataset)return ket("vocabulary.html");
  if(x.dataset.dar){save("ek_daraja",x.dataset.dar);home();return}
  if(!x.dataset.bv)return;const t=load("ek_bugun",{L:[]}).L[+x.dataset.bv];if(!t)return;
  if(t.y==="o"){const p=KURS[t.id];if(p.rev&&t.d%5===0){mark("rev"+t.d);ket("speed2.html#arcade")}else ket(p.f+matn(p,t.d))}
  else if(t.y==="m")ket(MULT[t.id][0]);
  else if(t.y==="v"){tab=t.tab;qayt=1;const i=MEDIA[tab].items.findIndex(m=>m.id===t.id);i<0?home():open_(i)}
  else{tab="learn";mode="lessons";qayt=1;const b=document.createElement("button");b.dataset.gl=t.i;b.hidden=true;document.body.append(b);b.click();b.remove()}});
addEventListener("pageshow",e=>{if(e.persisted&&tab==="bugun")home()});
document.addEventListener("visibilitychange",()=>{if(!document.hidden&&tab==="bugun"&&!inner&&!document.body.classList.contains("gate"))home()});
if(tab==="bugun"&&!document.body.classList.contains("gate"))home();
})();
