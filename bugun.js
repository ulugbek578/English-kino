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
function darslar(){const s=show,m=mode;let h="";const p=window.GP||{};try{show=x=>{h=x};mode="lessons";p.toliq=1;learn()}catch(e){}finally{show=s;mode=m;p.toliq=0}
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
/* ---------- MENING DARAXTIM ----------
   💧 Suv: kuniga kamida 1 ta vazifa bajarilsa, "Sug'orish" ochiladi (+1 o'sish).
   🧪 O'g'it: har mashq uchun tanga yig'iladi, o'g'it tangaga olinadi, kuniga 1 marta (+1 o'sish). Tanga reyting baliga tegmaydi.
   🌿 Yovvoyi o't: har 2 kunda bittadan chiqadi. Bittasini yulish uchun 3 ta so'zni topish kerak. 3 ta va undan ko'p bo'lsa, daraxt o'smaydi.
   Suvsiz: 1 kun hech narsa, 2-3 kun sarg'ayadi, 4-kundan har kuni 1 o'sish yo'qoladi. Hech qachon butunlay qurimaydi.
   ek_daraxt: g o'sish (0-40), m meva turi, tr meva terilgan, mv savatdagi mevalar, j do'kondan olingan bezaklar, k oxirgi sug'orilgan kun, e suv yig'ilgan kun, f o'g'it berilgan kun, w o'tlar soni, wk o't chiqqan kun,
   q o't sababli kutib turgan o'sish kuni, t tanga, td bugungi tanga, b bog'dagi daraxtlar, h bajarilgan ishlar soni */
const TO_LA=40,OGIT=25,TANGA=5,TANGA_KUN=50,OT_KUN=2,OT_MAX=5,OT_YOMON=3,BOS=[[0,"Urug'"],[1,"Nihol"],[4,"Ko'chat"],[10,"Yosh daraxt"],[18,"Katta daraxt"],[28,"Gullagan daraxt"],[40,"Mevali daraxt"]];
const ishlar=()=>{const O=x=>Object.values(x||{}),bor=x=>O(x).filter(Boolean).length,L=k=>load(k,{})||{};let n=0;
  n+=Object.keys(L("ek_done")).filter(k=>!/^(m|vpeppa-e|vlib-|vmarafon2)/.test(k)).length+O(L("ek_less")).reduce((a,x)=>a+(+x||0),0);
  for(const k of["gogo39","mult50","peppa1"])n+=bor(L(k).sc&&Object.fromEntries(Object.keys(L(k).sc).map(x=>[x,1])));
  for(const k of["speed-reading-24","reading-articles-book1","reading-marafon-2"])for(const x of O(L(k).u))n+=bor(x&&x.d);
  for(const k of["erc-uz-1","big-questions-1"])for(const x of O(L(k).done))n+=bor(x);
  for(const x of O(L("voc-1").d))n+=bor(x);
  for(const b of[...O(L("library-1")),...O(L("jasur-1"))])for(const x of O(b&&b.done))n+=bor(x);
  n+=Object.keys(L("cefr_n")).filter(k=>!/^d_/.test(k)).length;
  n+=O(L("english-stories").v).filter(x=>x&&x.ok).length;
  return n};
const kunFarq=(a,b)=>Math.round((new Date(b+"T12:00:00")-new Date(a+"T12:00:00"))/864e5);
let DT=null,dGap="",dSav=null,dDok=false;
/* Telegram xotirasida nusxa turadi: telefon almashsa ham daraxt yo'qolmaydi */
let bulutKor=0;const dBulut=()=>{const w=window.Telegram&&Telegram.WebApp;return w&&w.initData&&w.isVersionAtLeast&&w.isVersionAtLeast("6.9")?w.CloudStorage:null};
const dYoz=()=>{save("ek_daraxt",DT);try{const c=dBulut();c&&bulutKor===2&&c.setItem("ek_daraxt",JSON.stringify(DT))}catch(e){}};
const dKuch=x=>(x.b||0)*1000+(x.g||0),dOq=()=>tab==="bugun"&&!inner&&!document.body.classList.contains("gate");
function dBulutdan(){if(bulutKor)return;const c=dBulut();if(!c)return;bulutKor=1;
  try{c.getItem("ek_daraxt",(e,v)=>{if(e)return;bulutKor=2;let x=null;try{x=JSON.parse(v)}catch(z){}
    if(x&&typeof x.g==="number"&&dKuch(x)>dKuch(DT||{})){DT={...x,h:ishlar(),e:DT&&DT.e||x.e||""};save("ek_daraxt",DT);if(dOq())home()}else if(DT&&(DT.k||DT.t))dYoz()})}catch(e){}}
/* o - suvsiz o'tgan to'liq kunlar, g - ko'rinadigan o'sish, och - sarg'ayish */
const dHolat=(b=sana())=>{const z=DT.k?kunFarq(DT.k,b):0,o=Math.max(0,z-1),m=DT.g>=TO_LA;
  return{o,suv:!!DT.k&&z<=0,g:m||o<4?DT.g:Math.max(Math.min(1,DT.g),DT.g-(o-3)),och:m||o<2||DT.g<1?0:o<4?1:2,meva:m}};
function dSug(kun){const s=dHolat(kun);if(s.meva||s.suv)return;const y=DT.w>=OT_YOMON;DT.g=Math.min(TO_LA,s.g+(y?0:1));DT.q=y?kun:"";DT.k=kun;if(!DT.wk)DT.wk=kun}
function dYangila(ish){const h=ishlar(),b=sana(),d0=load("ek_daraxt",null);
  if(!DT)DT=d0&&typeof d0.g==="number"?d0:{g:0,k:"",e:"",f:"",w:0,wk:"",q:"",t:0,td:null,b:0,h};
  const oldin=JSON.stringify(DT);if(!DT.r)DT.r=1+Math.random()*9973|0;dBulutdan();
  if(h>DT.h){if(!DT.td||DT.td.k!==b)DT.td={k:b,n:0};const t=Math.min(TANGA_KUN-DT.td.n,(h-DT.h)*TANGA);DT.t+=t;DT.td.n+=t;if(t)dGap=`+${t} tanga 🪙`;ish=1}
  DT.h=h;if(DT.e&&DT.e<b&&(!DT.k||DT.k<DT.e))dSug(DT.e); // kecha suv yig'ib, bosishni unutgan bo'lsa, o'zi sug'oriladi
  if(ish)DT.e=b;
  if(DT.wk&&DT.g>0&&DT.g<TO_LA){const n=Math.floor(kunFarq(DT.wk,b)/OT_KUN);if(n>0){DT.w=Math.min(OT_MAX,DT.w+n);DT.wk=sana(n*OT_KUN,DT.wk)}}
  if(JSON.stringify(DT)!==oldin||!d0)dYoz()}
/* ---------- Daraxt rasmi (canvas) ---------- Har bir o'quvchida DT.r soni boshqa, shuning uchun shox-shabbasi ham boshqacha. */
const dRnd=s=>()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
const dMix=(a,b,t)=>a+(b-a)*t,dCl=x=>x<0?0:x>1?1:x,TW=Math.PI*2;
const dSk={};function dSkelet(sd){if(dSk[sd])return dSk[sd];const r=dRnd(sd*7919+13);let no=0;
  const yur=(d,a)=>{const n={a,l:d?.82+r()*.3:1,d,k:[],b:[],f:r()*TW,egri:(r()-.5)*.35};
    if(d>1)for(let i=0;i<7;i++)n.b.push({p:.25+r()*.85,a:r()*TW,m:3+r()*13,z:r(),s:.72+r()*.5,c:r(),i:no++,f:r()*TW});
    if(d<6){const q=d===0?3:r()<.42?3:2,y=d===0?.55:.5+r()*.16;for(let i=0;i<q;i++)n.k.push(yur(d+1,(i-(q-1)/2)*y*(q===2?1.25:.95)+(r()-.5)*.26))}return n};
  return dSk[sd]=yur(0,(r()-.5)*.08)}
/* barg, gul va olma rasmlari bir marta tayyorlanadi */
const dSpr={};function dRasmcha(k,w,h,f){if(dSpr[k])return dSpr[k];const c=document.createElement("canvas");c.width=w*3;c.height=h*3;const x=c.getContext("2d");x.scale(3,3);f(x);return dSpr[k]=c}
const RANG=[["#1c5a34","#277543","#35924f","#4fb25f","#7fd070","#b4e88a"],["#7a6a1e","#9a8526","#b99e30","#d3b843","#e6d064","#f3e592"],["#5e3a1c","#7c4d22","#99632b","#b37a38","#c99550","#dcb377"]];
const dBarg=(o,c)=>dRasmcha("b"+o+c,14,9,x=>{const g=x.createLinearGradient(0,0,0,9);g.addColorStop(0,RANG[o][Math.min(5,c+1)]);g.addColorStop(1,RANG[o][c]);x.fillStyle=g;x.beginPath();x.moveTo(0,4.5);x.quadraticCurveTo(5,-1.8,14,4.5);x.quadraticCurveTo(5,10.8,0,4.5);x.fill();x.strokeStyle="rgba(255,255,255,.22)";x.lineWidth=.6;x.beginPath();x.moveTo(1,4.5);x.lineTo(12,4.5);x.stroke()});
/* mevalar: nomi, inglizchasi, gul ranglari (ichi, cheti), 1 daraxtdagi soni, o'lchami, 1 donasining tangasi */
const MEVA=[["Olma","apple","#ffb3d1","#fff0f6",13,15,8],["O'rik","apricot","#f7a8c4","#ffe9f1",18,12,6],["Gilos","cherry","#ffe3ec","#ffffff",20,15,5],["Anor","pomegranate","#d9361f","#ff7a4d",11,18,9],["Shaftoli","peach","#ee6fa3","#ffc4dc",13,15,8],["Nok","pear","#fff3d9","#ffffff",13,17,8]];
const dGul=m=>dRasmcha("gul"+m,14,14,x=>{x.translate(7,7);for(let i=0;i<5;i++){x.rotate(TW/5);const g=x.createRadialGradient(0,-3.6,.4,0,-3.6,3.6);g.addColorStop(0,MEVA[m][2]);g.addColorStop(1,MEVA[m][3]);x.fillStyle=g;x.beginPath();x.ellipse(0,-3.7,2.5,3.1,0,0,TW);x.fill();if(m===2||m===5){x.strokeStyle="rgba(190,140,160,.4)";x.lineWidth=.35;x.stroke()}}x.fillStyle="#f7b52c";x.beginPath();x.arc(0,0,1.7,0,TW);x.fill()});
const dMeva=m=>dRasmcha("meva"+m,20,22,x=>{const R=(a,b,c,f,l,d,q)=>{const g=x.createRadialGradient(a-c*.35,b-c*.35,c*.1,a,b,c*1.15);g.addColorStop(0,f);g.addColorStop(.4,l);g.addColorStop(1,d);x.fillStyle=g;x.beginPath();q?q():x.arc(a,b,c,0,TW);x.fill();x.fillStyle="rgba(255,255,255,.5)";x.beginPath();x.ellipse(a-c*.42,b-c*.32,c*.15,c*.27,.5,0,TW);x.fill()},
  D=(...p)=>{x.strokeStyle="#4b2e18";x.lineWidth=1.3;x.lineCap="round";x.beginPath();x.moveTo(p[0],p[1]);x.quadraticCurveTo(p[2],p[3],p[4],p[5]);x.stroke()},B=(a,b)=>{x.fillStyle="#4fae52";x.beginPath();x.moveTo(a,b);x.quadraticCurveTo(a+3,b-4,a+7,b-1);x.quadraticCurveTo(a+3,b+2.5,a,b);x.fill()};
  if(m===0){D(10,7,10,2,12,1);B(11,3.4);R(10,13,8,"#ff9c86","#ee3f38","#9c1420",()=>{x.moveTo(10,7);x.bezierCurveTo(14,4,18.4,7,17.8,12.4);x.bezierCurveTo(17,18.4,13,21,10,19.6);x.bezierCurveTo(7,21,3,18.4,2.2,12.4);x.bezierCurveTo(1.6,7,6,4,10,7)})}
  if(m===1||m===4){D(10,6,10,3,11,1);B(11,3.6);R(10,13,7.8,...(m===1?["#ffe3a0","#ffb13d","#e2701c"]:["#ffd9a8","#ff9a6b","#d84a5e"]));x.strokeStyle=m===1?"rgba(190,85,15,.5)":"rgba(175,45,70,.5)";x.lineWidth=1;x.beginPath();x.moveTo(10,5.6);x.quadraticCurveTo(13.6,12,11,20);x.stroke()}
  if(m===2){D(6,15,7,6,12,1);D(14.5,16,15,7,12,1);B(12,2.4);R(5.8,16,4.7,"#ff8f8f","#d81e34","#7c0b20");R(14.6,17,4.6,"#ff8f8f","#c9182f","#6d081c")}
  if(m===3){x.fillStyle="#c8402f";x.beginPath();x.moveTo(7,6);x.lineTo(5.6,.8);x.lineTo(8.4,3);x.lineTo(10,.4);x.lineTo(11.6,3);x.lineTo(14.4,.8);x.lineTo(13,6);x.fill();R(10,13,8,"#ffb08f","#dc4035","#8c1626");x.fillStyle="#7c0f20";x.beginPath();x.ellipse(12.4,14,2.6,4,.35,0,TW);x.fill();x.fillStyle="#ff5a6e";for(const[a,b]of[[11.6,11.8],[13.3,12.6],[11.9,14],[13.4,15],[11.8,16.2]]){x.beginPath();x.arc(a,b,.85,0,TW);x.fill()}}
  if(m===5){D(10,4,10,2,12,.6);B(11,2.8);R(10,14,7.4,"#fbffb8","#d3dd55","#8ba32a",()=>{x.moveTo(10,3.6);x.bezierCurveTo(14,3.6,12.6,9,16,12);x.bezierCurveTo(19.4,16.4,15,21.4,10,21);x.bezierCurveTo(5,21.4,.6,16.4,4,12);x.bezierCurveTo(7.4,9,6,3.6,10,3.6)})}});
const dMevaUrl=m=>dSpr["u"+m]||(dSpr["u"+m]=dMeva(m).toDataURL());
/* Daraxtning o'zi: x0,y0 - ildizi, u - o'lcham, g - o'sish (kasr ham bo'ladi), v - vaqt */
function dDaraxt(x,x0,y0,u,g,o,sd,v,m=0,ter=0){
  const sh=v*.9,WIND=.013;
  if(g<1){const q=dCl(g);x.save();x.translate(x0,y0);x.scale(u,u);x.fillStyle="#6b4429";x.beginPath();x.ellipse(0,0,30,9,0,Math.PI,TW);x.fill();x.fillStyle="#54331e";x.beginPath();x.ellipse(0,0,30,5,0,0,TW);x.fill();
    const s=x.createRadialGradient(-3,-12,1,0,-9,11);s.addColorStop(0,"#ffe2a0");s.addColorStop(1,"#b9772c");x.fillStyle=s;x.beginPath();x.moveTo(0,-21);x.quadraticCurveTo(11,-10,0,-2);x.quadraticCurveTo(-11,-10,0,-21);x.fill();x.fillStyle="#6b4429";x.beginPath();x.ellipse(0,0,17,5.5,0,Math.PI,TW);x.fill();
    if(q>0){x.strokeStyle="#5fc05e";x.lineWidth=3;x.lineCap="round";x.beginPath();x.moveTo(0,-18);x.quadraticCurveTo(5,-24-q*8,1,-22-q*22);x.stroke()}x.restore();return}
  if(g<4){const h=(26+g*17)*u,egil=o*.16;x.save();x.translate(x0,y0);const uch=t=>[Math.sin(t*2.2+sh*.7)*t*3*u+h*egil*t*t,-h*t*(1-egil*t*.4)];
    x.lineCap="round";for(const[c,w]of[["#2f7d3c",5.6],[o?RANG[o][3]:"#6cc65c",3.2]]){x.strokeStyle=c;x.lineWidth=w*u*(.7+g*.1);x.beginPath();x.moveTo(0,0);for(let t=.1;t<=1.01;t+=.1)x.lineTo(...uch(t));x.stroke()}
    const n=2+Math.floor(g)*2;for(let i=0;i<n;i++){const t=1-Math.floor(i/2)*.24,[px,py]=uch(t),d=i%2?-1:1,s=(1.45+g*.22)*(1-Math.floor(i/2)*.1)*u*(i>=n-2?.55+.45*(g%1||1):1);x.save();x.translate(px,py);x.scale(d,1);x.rotate(-.55+(1-t)*.5+o*.55+Math.sin(sh*1.3+i)*.06);x.drawImage(dBarg(o,3+i%2),0,-4.5*s*1.5,14*s*1.7,9*s*1.5);x.restore()}
    x.restore();return}
  const t=dCl((g-4)/26),T=Math.pow(t,.85),B=dMix(122,192,T)*u,D=2.9+T*3.1,ln=B*.285,tw=dMix(6,17,T)*u,sk=dSkelet(sd),S=[],L=[];
  let my=1e9,mx=-1e9,lx=1e9,rx=-1e9;
  const yur=(n,px,py,a,l,w)=>{const q=dCl(D-n.d+.35);if(q<=0)return;const an=a+Math.sin(sh+n.f*.4+n.d*.5)*WIND*(n.d+.3)+o*.035*n.d*Math.sign(Math.sin(a)||1),ll=l*n.l*q,ex=px+Math.sin(an)*ll,ey=py-Math.cos(an)*ll,ww=w*dMix(.74,.6,n.d/6);
    S.push([px,py,ex,ey,w*q,ww*q,n.d,an,n.egri]);
    if(n.d>=D-3.1&&n.b.length)for(const b of n.b){if(o===2&&b.c>.4||o===1&&b.c>.86)continue;const c=px+(ex-px)*b.p+Math.cos(b.a)*b.m*u*(.7+T*.5),e=py+(ey-py)*b.p+Math.sin(b.a)*b.m*u*(.7+T*.5);L.push([c,e,b,q]);if(e<my)my=e;if(e>mx)mx=e;if(c<lx)lx=c;if(c>rx)rx=c}
    for(const k of n.k)yur(k,ex,ey,an+k.a*(1-.06*n.d)-Math.sin(an)*.1,ll/Math.max(q,.01)/n.l*(n.d?.8:.78),ww*(n.k.length>2?.72:.8))};
  yur(sk,x0,y0,sk.a,ln*1.05,tw);
  /* barg soyasi: yuqori chap tomondan quyosh tushadi */
  const cw=(rx-lx)||1,chh=(mx-my)||1,rang=(b,c,e)=>{const k=(1-(e-my)/chh)*.62+(1-(c-lx)/cw)*.38;return Math.max(0,Math.min(5,Math.round(k*4.6+(b.c-.5)*1.7)))};
  const barg=(P,orq)=>{const[c,e,b,q]=P,s=b.s*u*dMix(1.12,1.02,T)*(orq?1.12:1)*q,k=orq?Math.max(0,rang(b,c,e)-2):rang(b,c,e);x.save();x.translate(c,e);x.rotate(b.a*.5+(o?1.1:.2)+Math.sin(sh*1.7+b.f)*.13);x.drawImage(dBarg(o,k),-7*s,-4.5*s,14*s,9*s);x.restore()};
  if(L.length>20){if(o<2){const cx=(lx+rx)/2,cy=(my+mx)/2;x.fillStyle=RANG[o][0];for(let i=0;i<L.length;i+=4){const P=L[i];x.beginPath();x.arc(cx+(P[0]-cx)*.86,cy+(P[1]-cy)*.8,7.5*u*(.6+T*.5),0,TW);x.fill()}}}
  for(const P of L)if(P[2].z<.38)barg(P,1);
  const p0=o===2?["#4b3a2e","#86705d","#b09a85"]:["#4a2c1a","#7d5030","#b98457"];
  /* ildiz bo'g'zi */
  const gr=x.createLinearGradient(x0-tw,0,x0+tw,0);gr.addColorStop(0,p0[2]);gr.addColorStop(.4,p0[1]);gr.addColorStop(1,p0[0]);x.fillStyle=gr;x.beginPath();const hh=ln*.42;x.moveTo(x0-tw*1.5,y0+3*u);x.quadraticCurveTo(x0-tw*.55,y0-2*u,x0-tw*.46,y0-hh);x.lineTo(x0+tw*.46,y0-hh);x.quadraticCurveTo(x0+tw*.55,y0-2*u,x0+tw*1.6,y0+3*u);x.quadraticCurveTo(x0+tw*.5,y0+1*u,x0+tw*.2,y0+5*u);x.quadraticCurveTo(x0-tw*.4,y0+1*u,x0-tw*1.5,y0+3*u);x.fill();
  x.lineCap="round";for(const[a,b,c,e,w,ww,d,an]of S){const nx=Math.cos(an),ny=Math.sin(an);x.fillStyle=d<3?gr:p0[1];if(d>=3)x.fillStyle=d>4?p0[0]:p0[1];x.beginPath();x.moveTo(a-nx*w/2,b-ny*w/2);x.lineTo(c-nx*ww/2,e-ny*ww/2);x.arc(c,e,Math.max(.3,ww/2),an+Math.PI,an);x.lineTo(a+nx*w/2,b+ny*w/2);x.arc(a,b,Math.max(.3,w/2),an,an+Math.PI);x.fill();
    if(d<4&&w>2.4){x.strokeStyle=p0[2];x.globalAlpha=.5;x.lineWidth=w*.13;x.beginPath();x.moveTo(a-nx*w*.24,b-ny*w*.24);x.lineTo(c-nx*ww*.24,e-ny*ww*.24);x.stroke();x.strokeStyle=p0[0];x.globalAlpha=.45;x.beginPath();x.moveTo(a+nx*w*.2,b+ny*w*.2);x.lineTo(c+nx*ww*.12,e+ny*ww*.12);x.stroke();x.globalAlpha=1}}
  for(const P of L)if(P[2].z>=.38)barg(P,0);
  if(g>=20.5&&g<29.6&&o<2){const n=dCl((g-20.5)/7);for(const P of L)if(P[2].z>.5&&(P[2].i*37%101)/101<.05+n*.17){const s=(9.5+P[2].s*3.4)*u*dCl((g-20.5)*2);x.save();x.translate(P[0],P[1]);x.rotate(P[2].a);x.drawImage(dGul(m),-s/2,-s/2,s,s);x.restore()}}
  if(g>29.4&&ter<1){const M=[],K=L.filter(P=>P[2].z>.45&&P[1]>my+chh*.16).sort((a,b)=>a[2].i*7919%997-b[2].i*7919%997),mn=(m===1||m===2?19:25)*u;for(const P of K){if(M.length>=MEVA[m][4])break;if(M.every(m=>Math.hypot(m[0]-P[0],m[1]-P[1])>mn))M.push(P)}const s=dCl((g-29.4)/.6)*MEVA[m][5]*u;for(const[zi,P]of M.entries()){const tk=dCl(ter*2-zi/M.length),ty=P[1]+(y0-P[1]-s)*tk*tk;if(tk>=1)continue;x.save();x.translate(P[0],ty);x.rotate(Math.sin(sh*1.2+P[2].f)*.09+tk*3);x.drawImage(dMeva(m),-s/2,0,s,s*1.1);x.restore()}}
  return{my,mx,lx,rx}}
function dOtRasm(x,px,py,u,i,v,q){x.save();x.translate(px,py);x.scale(u*q,u*q);x.lineCap="round";const e=Math.sin(v*1.2+i*2)*.05;
  for(let j=0;j<9;j++){const a=(j-4)*.24+e*(1+j%3),h=17+(j*7%5)*4.4;x.strokeStyle=["#4d6b16","#6b8c22","#8aad31"][j%3];x.lineWidth=2.5;x.beginPath();x.moveTo((j-4)*1.3,0);x.quadraticCurveTo(Math.sin(a)*h*.35,-h*.65,Math.sin(a)*h,-Math.cos(a)*h);x.stroke()}
  for(const[a,h]of[[-.2,35],[.26,29]]){const c=Math.sin(a+e)*h,d=-Math.cos(a+e)*h;x.strokeStyle="#55751b";x.lineWidth=2.2;x.beginPath();x.moveTo(0,0);x.quadraticCurveTo(0,d*.6,c,d);x.stroke();for(let k=-3;k<4;k++){x.strokeStyle=k%2?"#c15fd6":"#9b3fb5";x.lineWidth=1.8;x.beginPath();x.moveTo(c,d);x.lineTo(c+k*2.1,d-8+Math.abs(k)*.9);x.stroke()}x.fillStyle="#5d7d22";x.beginPath();x.ellipse(c,d+1.5,4.2,4.4,0,0,TW);x.fill()}x.restore()}
/* do'kondagi bezaklar: nomi, inglizchasi, narxi, belgisi */
const DOKON=[["Devorcha","fence",80,"🪵"],["Qush uyi","birdhouse",120,"🐦"],["Skameyka","bench",160,"🪑"],["Chiroq","lantern",200,"🏮"],["Hovuzcha","pond",280,"🦆"],["Mushukcha","kitten",400,"🐱"]];
function dBezak(x,k,X,Y,W,u,v){const w=Math.min(W,430);x.save();x.lineCap="round";x.lineJoin="round";
  const ell=(a,b,c,d,f)=>{x.fillStyle=f;x.beginPath();x.ellipse(a,b,c,d,0,0,TW);x.fill()},R=(a,b,c,d,f)=>{x.fillStyle=f;x.fillRect(a,b,c,d)};
  if(k===0){const y=Y-13*u;for(const h of[-19,-9]){R(0,y+h*u,W,3.6*u,"#d9c3a0");R(0,y+(h+2.6)*u,W,1.2*u,"#a98d66")}for(let a=6*u;a<W;a+=17*u){const g=x.createLinearGradient(a,0,a+9*u,0);g.addColorStop(0,"#fff6e4");g.addColorStop(1,"#d2b98f");x.fillStyle=g;x.beginPath();x.moveTo(a,y+4*u);x.lineTo(a,y-24*u);x.lineTo(a+4.5*u,y-30*u);x.lineTo(a+9*u,y-24*u);x.lineTo(a+9*u,y+4*u);x.fill()}}
  if(k===1){x.translate(X-w*.4,Y-12*u);x.scale(u,u);ell(3,2,13,3.4,"rgba(10,40,20,.28)");R(-2.5,-62,5,64,"#7d5030");R(-15,-92,30,30,"#e8b25c");R(8,-92,7,30,"#c98f3c");x.fillStyle="#c23f35";x.beginPath();x.moveTo(-21,-90);x.lineTo(0,-110);x.lineTo(21,-90);x.fill();ell(0,-79,6,6,"#4a2c1a");R(-1.2,-70,2.4,7,"#7d5030");
    const b=Math.sin(v*2)>.2?-1.5:0;x.save();x.translate(0,-61+b);x.scale(1.15,1.15);ell(1,-7,6.5,5.2,"#3f8fe0");ell(-4,-11,4,3.8,"#3f8fe0");ell(0,-5.6,4,3.2,"#ffd9a8");x.fillStyle="#f2a51f";x.beginPath();x.moveTo(-7.6,-12);x.lineTo(-11.6,-10.6);x.lineTo(-7.6,-9.6);x.fill();ell(-5,-11.8,.9,.9,"#111");x.fillStyle="#2c6cb4";x.beginPath();x.moveTo(6,-8);x.lineTo(13,-11);x.lineTo(7,-4);x.fill();x.restore()}
  if(k===2){x.translate(X+w*.33,Y-3*u);x.scale(u,u);ell(2,3,34,5,"rgba(10,40,20,.28)");for(const a of[-24,20]){R(a,-14,4,17,"#3b4250");R(a,-34,4,22,"#3b4250")}for(const[b,h]of[[-36,6],[-28,6]]){R(-31,b,62,h,"#b9743d");R(-31,b,62,1.6,"#dba06b")}x.fillStyle="#cb8649";x.beginPath();x.moveTo(-31,-17);x.lineTo(31,-17);x.lineTo(35,-10);x.lineTo(-35,-10);x.fill();R(-35,-10,70,3.4,"#8f5528")}
  if(k===3){x.translate(X+w*.45,Y-15*u);x.scale(u,u);ell(2,2,11,3,"rgba(10,40,20,.28)");R(-2,-86,4,88,"#39424f");R(-6,-2,12,4,"#39424f");const g=x.createRadialGradient(0,-97,2,0,-97,34);g.addColorStop(0,`rgba(255,226,130,${.75+Math.sin(v*2.3)*.1})`);g.addColorStop(1,"rgba(255,226,130,0)");x.fillStyle=g;x.fillRect(-36,-133,72,72);x.fillStyle="#ffe9a6";x.beginPath();x.moveTo(-7,-107);x.lineTo(7,-107);x.lineTo(5,-87);x.lineTo(-5,-87);x.fill();x.fillStyle="#39424f";x.beginPath();x.moveTo(-10,-106);x.lineTo(0,-115);x.lineTo(10,-106);x.fill();R(-6.5,-88,13,3,"#39424f")}
  if(k===4){x.translate(X-w*.33,Y+15*u);x.scale(u,u);ell(0,0,45,13,"#9b9384");ell(0,-.6,41,11,"#3e93c9");ell(-7,-3,24,5,"#7cc3e8");x.strokeStyle="rgba(255,255,255,.6)";x.lineWidth=1;for(let i=0;i<2;i++){const z=(v*.35+i*.5)%1;x.globalAlpha=1-z;x.beginPath();x.ellipse(12,2,3+z*15,1+z*4.4,0,0,TW);x.stroke()}x.globalAlpha=1;for(let i=0;i<11;i++){const a=i/11*TW;ell(Math.cos(a)*43,Math.sin(a)*12,4.6,3,i%2?"#b8b0a1":"#8b8475")}
    const d=Math.sin(v*.5)*15,n=Math.cos(v*.5)>0?1:-1;x.save();x.translate(d,-3+Math.sin(v*2)*.7);x.scale(n,1);ell(0,-3,10,5.6,"#ffd23f");ell(7,-11,5,5,"#ffd23f");x.fillStyle="#f28c1c";x.beginPath();x.moveTo(11.4,-12);x.lineTo(17,-10.4);x.lineTo(11.4,-8.8);x.fill();ell(8.6,-12.2,1,1,"#111");x.fillStyle="#efb51f";x.beginPath();x.ellipse(-2,-3.6,5.4,3,-.2,0,TW);x.fill();x.beginPath();x.moveTo(-8,-5);x.lineTo(-14,-10);x.lineTo(-9,-1);x.fill();x.restore()}
  if(k===5){x.translate(X+w*.17,Y+13*u);x.scale(u*1.12,u*1.12);ell(2,1,19,4,"rgba(10,40,20,.28)");const c="#f2a044",q="#c9742a",e=Math.sin(v*2.2);x.strokeStyle=c;x.lineWidth=5.4;x.beginPath();x.moveTo(12,-4);x.bezierCurveTo(26,-3,23+e*4,-19,29+e*5,-22);x.stroke();
    x.fillStyle=c;x.beginPath();x.moveTo(-10,0);x.bezierCurveTo(-14,-20,-6,-27,0,-27);x.bezierCurveTo(9,-27,17,-16,14,0);x.fill();ell(-1,-10,6.4,9.4,"#fff1dc");x.strokeStyle=q;x.lineWidth=1.8;for(const y of[-19,-14,-9]){x.beginPath();x.moveTo(8,y);x.lineTo(13,y+2);x.stroke()}ell(-6,-1,4.6,2.8,"#fff1dc");ell(5,-1,4.6,2.8,"#fff1dc");
    x.save();x.translate(-1,-33);x.rotate(Math.sin(v*.9)*.07);x.fillStyle=c;for(const z of[-1,1]){x.fillStyle=c;x.beginPath();x.moveTo(z*12,-3);x.lineTo(z*11.4,-17);x.lineTo(z*2.4,-10);x.fill();x.fillStyle="#ffb9b0";x.beginPath();x.moveTo(z*10,-6);x.lineTo(z*9.8,-13);x.lineTo(z*5,-9.6);x.fill()}ell(0,0,12.6,10.8,c);ell(0,4.4,7,5,"#fff1dc");x.strokeStyle=q;x.lineWidth=1.7;for(const z of[-3.4,0,3.4]){x.beginPath();x.moveTo(z,-10);x.lineTo(z*.8,-6.4);x.stroke()}
    if((v%4.2)<.16&&v){x.strokeStyle="#33241a";x.lineWidth=1.5;for(const z of[-5,5]){x.beginPath();x.moveTo(z-2,-.6);x.lineTo(z+2,-.6);x.stroke()}}else for(const z of[-5,5]){ell(z,-.8,2.5,3,"#2c4a24");ell(z+.8,-1.9,.9,.9,"#fff")}ell(0,3,1.5,1.1,"#e8707a");x.strokeStyle="#7a4a30";x.lineWidth=1;x.beginPath();x.moveTo(-2.6,5.4);x.quadraticCurveTo(-1.3,6.8,0,5);x.quadraticCurveTo(1.3,6.8,2.6,5.4);x.stroke();x.strokeStyle="rgba(255,255,255,.85)";x.lineWidth=.7;for(const z of[-1,1])for(const y of[2.6,4.8]){x.beginPath();x.moveTo(z*7,y);x.lineTo(z*16,y+(y-3.6)*1.3);x.stroke()}x.restore()}
  x.restore()}
function dSavat(x,X,Y,u,m,n){if(!n)return;x.save();x.translate(X,Y);x.scale(u,u);x.fillStyle="rgba(10,40,20,.28)";x.beginPath();x.ellipse(2,1,25,5,0,0,TW);x.fill();for(const[a,b]of[[-13,-27],[-3,-31],[7,-30],[13,-25],[-7,-24],[3,-24]])x.drawImage(dMeva(m),a-7,b-(m===2?9:4),15,16.5);
  x.fillStyle="#b77a3c";x.beginPath();x.moveTo(-23,-20);x.lineTo(23,-20);x.lineTo(17,0);x.lineTo(-17,0);x.fill();x.strokeStyle="#8a5526";x.lineWidth=1.4;for(const y of[-15,-10,-5]){x.beginPath();x.moveTo(-21,y);x.lineTo(21,y);x.stroke()}for(let a=-16;a<18;a+=6.4){x.beginPath();x.moveTo(a*1.2,-20);x.lineTo(a,0);x.stroke()}x.fillStyle="#d79a55";x.fillRect(-25,-22,50,4.4);x.restore()}
/* Manzara va harakat */
let dA={g:null,w:null,raf:0,suv:0,ogit:0,sekin:0,ter:0,yangiB:-1};
function dFon(W,H,o){const c=document.createElement("canvas"),p=Math.min(2,devicePixelRatio||1);c.width=W*p;c.height=H*p;const x=c.getContext("2d");x.scale(p,p);const Y=H-52,
  Q=[["#3f8fd2","#9fd4f0","#eaf6e6","#8fc7a4","#63ad7c","#3f9358","#2c7443"],["#8a8fa6","#d8c79c","#f4e6bd","#b9b98a","#9fa565","#8a9a4a","#6d7d38"],["#6f7484","#b3a592","#d8c6a8","#a39a80","#8d8262","#87794c","#69603a"]][o];
  let g=x.createLinearGradient(0,0,0,Y);g.addColorStop(0,Q[0]);g.addColorStop(.65,Q[1]);g.addColorStop(1,Q[2]);x.fillStyle=g;x.fillRect(0,0,W,H);
  g=x.createRadialGradient(W*.86,H*.26,4,W*.86,H*.26,H*.5);g.addColorStop(0,"rgba(255,250,215,1)");g.addColorStop(.09,"rgba(255,240,170,.95)");g.addColorStop(.14,"rgba(255,236,170,.4)");g.addColorStop(1,"rgba(255,236,170,0)");x.fillStyle=g;x.fillRect(0,0,W,H);
  const tep=(y,a,f,c)=>{x.fillStyle=c;x.beginPath();x.moveTo(0,H);for(let i=0;i<=W+6;i+=6)x.lineTo(i,y-Math.sin(i/W*4+f)*a-Math.sin(i/W*9+f*2)*a*.35);x.lineTo(W,H);x.fill()};
  tep(Y-26,17,.6,Q[3]);tep(Y-9,12,2.6,Q[4]);const r=dRnd(5);for(let i=0;i<16;i++){const a=r()*W,s=5+r()*7;if(Math.abs(a-W/2)<34)continue;x.fillStyle=Q[4];x.beginPath();x.arc(a,Y-14-r()*7,s,0,TW);x.arc(a+s*.8,Y-11,s*.8,0,TW);x.fill()}
  g=x.createLinearGradient(0,Y-8,0,H);g.addColorStop(0,Q[5]);g.addColorStop(1,Q[6]);x.fillStyle=g;x.beginPath();x.moveTo(0,H);for(let i=0;i<=W+6;i+=6)x.lineTo(i,Y-4+Math.cos(i/W*TW)*4);x.lineTo(W,H);x.fill();
  for(let i=0;i<W*1.1;i++){const a=r()*W,b=Y+4+r()*(H-Y),h=4+r()*6;x.strokeStyle=r()<.5?Q[4]:Q[6];x.globalAlpha=.55;x.lineWidth=1.3;x.beginPath();x.moveTo(a,b);x.quadraticCurveTo(a+1,b-h*.6,a+(r()-.5)*6,b-h);x.stroke()}x.globalAlpha=1;
  if(!o)for(let i=0;i<13;i++){const a=r()*W,b=Y+12+r()*(H-Y-16);if(Math.abs(a-W/2)<58)continue;x.fillStyle=["#fff","#ffe08a","#ffc2dc"][i%3];for(let k=0;k<5;k++){x.beginPath();x.arc(a+Math.cos(k*TW/5)*2.1,b+Math.sin(k*TW/5)*2.1,1.5,0,TW);x.fill()}x.fillStyle="#f0a92c";x.beginPath();x.arc(a,b,1.3,0,TW);x.fill()}
  return c}
const dKo=g=>g<=4?g:4+(g-4)*26/(TO_LA-4); // o'sish qadamini rasm o'lchamiga o'tkazadi (rasm 0-30 da chizilgan)
function dMount(){const c=document.querySelector("canvas.d-c");if(!c)return;cancelAnimationFrame(dA.raf);const b=c.parentNode,W=b.clientWidth,H=b.clientHeight,p=Math.min(2,devicePixelRatio||1),x=c.getContext("2d");c.width=W*p;c.height=H*p;
  const s=dHolat(),o=s.och,G=dKo(s.g),O=s.meva?0:DT.w,sd=DT.r||1,F=dFon(W,H,o),X=W/2,Y=H-34,u=H/300*1.02,jim=matchMedia("(prefers-reduced-motion:reduce)").matches,r=dRnd(77);
  const dan=dA.g==null||Math.abs(dA.g-G)>3?G:dA.g,wd=dA.w==null?O:dA.w,t0=performance.now(),suv=dA.suv,ogit=dA.ogit;dA.g=G;dA.w=O;dA.suv=dA.ogit=0;const tr=dA.ter,yB=dA.yangiB,J=DT.j||[],SV=(DT.mv||[]).reduce((a,n,i)=>n?[i,a[1]+n]:a,[0,0]);dA.ter=0;dA.yangiB=-1;const kut=suv?1500:ogit?900:0;
  const U=[...Array(o?9:G>=21&&G<30?12:G>=8?4:0)].map(()=>({x:r(),f:r(),v:.05+r()*.05,a:r()*TW})),OT=[[-.24,8],[.2,12],[-.34,-2],[.33,0],[-.09,17]];
  let old=0,og=31,KS=null,sk=0;const kadr=n=>{if(!c.isConnected)return;if(!jim)dA.raf=requestAnimationFrame(kadr);if(document.hidden||!jim&&n-old<og)return;old=n;const b0=performance.now(),m=jim?9e3:n-t0,v=jim?0:n/1000;
    const e=dCl((m-kut)/1300),E=1-Math.pow(1-e,3),g=dan+(G-dan)*E+(G>dan&&e<1?Math.sin(e*Math.PI)*.25:0);x.setTransform(p,0,0,p,0,0);x.drawImage(F,0,0,W,H);
    for(let i=0;i<3;i++){const a=((i*.41+v*.006*(1+i*.3))%1.3-.15)*W,y=H*(.13+i*.085),z=(1.05-i*.22);x.fillStyle=o?"rgba(255,250,235,.45)":"rgba(255,255,255,.85)";x.beginPath();for(const[k,l,q]of[[0,0,15],[17,-6,18],[37,-1,14],[-16,4,10],[53,5,9]]){x.moveTo(a+k*z+q*z,y+l*z);x.arc(a+k*z,y+l*z,q*z,0,TW)}x.fill()}
    const bz=k=>{if(!J.includes(k))return;const z=k===yB?dCl(m/700):1;x.globalAlpha=z;dBezak(x,k,X,Y-(1-z)*30,W,u,v);x.globalAlpha=1},TK=DT.tr?tr?dCl(m/2200):1:0;bz(0);bz(1);bz(3);
    const T=dCl(g/30);x.fillStyle="rgba(10,40,20,.28)";x.beginPath();x.ellipse(X+8*u,Y+4*u,(24+T*78)*u,(5+T*9)*u,0,0,TW);x.fill();
    if(g>=1){x.fillStyle=o?"#7a5a3c":s.suv?"#4d2f1c":"#6b4529";x.beginPath();x.ellipse(X,Y+2*u,(23+T*24)*u,(6+T*3)*u,0,0,TW);x.fill()}
    if(dA.sekin){const gs=m>kut?G:dan;if(!KS||KS.g!==gs+TK*(TK>=1)*1000){KS=document.createElement("canvas");KS.width=W*p;KS.height=H*p;KS.g=gs+TK*(TK>=1)*1000;const k=KS.getContext("2d");k.scale(p,p);dDaraxt(k,X,Y,u,gs,o,sd,0,DT.m||0,TK>=1?1:0)}
      x.save();x.translate(X,Y);x.transform(1,0,Math.sin(v*.9)*.016,1,0,0);x.drawImage(KS,-X,-Y,W,H);x.restore()}else dDaraxt(x,X,Y,u,g,o,sd,v,DT.m||0,TK);
    bz(2);bz(4);bz(5);if(SV[1]&&(!tr||m>1100))dSavat(x,X-52*u,Y+11*u,u*1.05,SV[0],SV[1]);
    for(let i=0;i<5;i++){const k=i<O?i<wd?1:dCl(m/900):i<wd?1-dCl(m/700):0;if(k>0)dOtRasm(x,X+OT[i][0]*Math.min(W,430),Y+OT[i][1]*.8*u,u*1.12,i,v,k)}
    if(!jim){for(const z of U){const k=(z.f+v*z.v)%1,a=X+(z.x-.5)*190*u+Math.sin(k*9+z.a)*16*u,y=Y-175*u*(.35+T*.6)*(1-k)+4;x.save();x.globalAlpha=k<.1?k*10:k>.9?(1-k)*10:1;x.translate(a,y);x.rotate(k*8+z.a);if(!o&&G>=21){x.fillStyle=MEVA[DT.m||0][3];x.beginPath();x.ellipse(0,0,3.6,2.3,0,0,TW);x.fill()}else x.drawImage(dBarg(o,3),-5,-3,11,7);x.restore()}
      if(!o&&G>=4)for(let i=0;i<(G>=21?2:1);i++){const w=v*.35+i*3,a=X+Math.sin(w)*W*.33,y=Y-(70+i*55)*u+Math.sin(w*2.3)*24*u,f=Math.abs(Math.sin(v*11+i));x.save();x.translate(a,y);x.rotate(Math.cos(w)*.3);x.fillStyle=i?"#ffb43d":"#fff";x.strokeStyle="rgba(60,30,20,.5)";x.lineWidth=.6;for(const d of[-1,1]){x.beginPath();x.ellipse(d*4.4*f,-2.4,4.8*f+.4,5,d*.5,0,TW);x.ellipse(d*3.4*f,3.2,3.4*f+.3,3.5,-d*.4,0,TW);x.fill();x.stroke()}x.fillStyle="#3a241a";x.beginPath();x.ellipse(0,0,1,5,0,0,TW);x.fill();x.restore()}
      if(suv&&m<2700){const k=m<350?m/350:m>2350?(2700-m)/350:1,a=X-82*u,y=Y-(110+T*70)*u;x.save();x.globalAlpha=dCl(k);x.translate(a,y+(1-k)*-14);x.rotate(.5*dCl((m-200)/450));x.fillStyle="#e2553f";x.beginPath();x.roundRect?x.roundRect(-24,-15,38,32,6):x.rect(-24,-15,38,32);x.fill();x.fillStyle="#f47e63";x.fillRect(-20,-11,6,24);x.strokeStyle="#b63c2b";x.lineWidth=5;x.beginPath();x.arc(-25,1,12,TW*.25,TW*.75);x.stroke();x.beginPath();x.moveTo(12,8);x.lineTo(36,-9);x.stroke();x.fillStyle="#b63c2b";x.beginPath();x.ellipse(38,-11,4,8,-.6,0,TW);x.fill();x.restore();
        if(m>550)for(let i=0;i<34;i++){const z=((m-550)/620+i/34)%1;if((m-550)/620<i/34*.9)continue;const dx=a+34*u+(18+(i*37%60))*u*z*1.2+i%5,dy=y+14*u+(Y-y-14*u)*z*z;x.strokeStyle="rgba(130,205,255,.95)";x.lineWidth=2.3;x.lineCap="round";x.beginPath();x.moveTo(dx,dy);x.lineTo(dx+1.5,dy+7*z+2);x.stroke();if(z>.93){x.strokeStyle="rgba(190,230,255,.7)";x.lineWidth=1;x.beginPath();x.ellipse(dx,Y+3,6,2,0,0,TW);x.stroke()}}}
      if((ogit||suv)&&m>kut&&m<kut+1900){const k=(m-kut)/1900;for(let i=0;i<26;i++){const a=i*2.4,R=(20+i%7*13)*u*(.4+k),px=X+Math.cos(a)*R*1.2,py=Y-(20+T*110)*u-k*46*u+Math.sin(a)*R;x.globalAlpha=(1-k)*(.6+.4*Math.sin(m/70+i));x.fillStyle=i%2?"#ffe680":"#fff";const z=2+i%3;x.beginPath();x.moveTo(px,py-z*2);x.lineTo(px+z*.5,py-z*.5);x.lineTo(px+z*2,py);x.lineTo(px+z*.5,py+z*.5);x.lineTo(px,py+z*2);x.lineTo(px-z*.5,py+z*.5);x.lineTo(px-z*2,py);x.lineTo(px-z*.5,py-z*.5);x.fill()}x.globalAlpha=1}}
  const z=performance.now()-b0;if(z>26&&++sk>3)dA.sekin=1;og=Math.min(140,Math.max(31,z*2.2))};old=-99;kadr(t0+(jim?9e3:1))}
function dBogRasm(){document.querySelectorAll("canvas.d-bc").forEach((c,i)=>{c.width=140;c.height=160;const x=c.getContext("2d");x.fillStyle="rgba(0,0,0,.25)";x.beginPath();x.ellipse(72,150,44,7,0,0,TW);x.fill();dDaraxt(x,70,150,.63,30,0,(DT.r||1)%97+101*(i+1),0,(DT.bm||[]).slice(-12)[i]||0)})}
function daraxt(){const s=dHolat(),g=s.g,i=BOS.reduce((a,x,j)=>g>=x[0]?j:a,0),kn=BOS[i+1],yo=DT.g-g,b=sana(),bor=DT.e===b,yom=DT.w>=OT_YOMON,fed=DT.f===b,sav0=(DT.mv||[]).reduce((a,n,j)=>a+(n||0)*MEVA[j][6],0);
  const tan=DT.m==null&&!s.meva,mv=MEVA[DT.m||0],gap=tan?["🌱 Qaysi mevani ekasiz?","Urug'ingizni tanlang. Meva bergach, keyingi safar boshqasini ekasiz."]:s.meva?[`🎉 ${mv[0]} daraxtingiz meva berdi!`,DT.tr?"Daraxtni bog'ingizga o'tkazib, yangi urug' eking.":"Mevalarni tering! Ularni tangaga almashtirasiz."]
    :s.och===2?["🥀 Daraxtingiz juda suvsadi",`${s.o} kun sug'orilmadi${yo?`, ${yo} qadam kichraydi`:""}. ${bor?"Tezroq sug'oring!":"Bitta vazifa bajarib, suv yig'ing."}`]
    :s.och===1?["🍂 Barglari sarg'aydi",`${s.o} kun sug'orilmadi. ${bor?"Tezroq sug'oring!":"Bitta vazifa bajarib, suv yig'ing."}`]
    :yom?["🌿 Yovvoyi o't bosib ketdi","O'tlar suv va oziqni tortib olyapti, daraxt o'smayapti. O'tlarni yuling."]
    :!s.suv?bor?["💧 Suv tayyor!",g?"Sug'orish tugmasini bosing, daraxtingiz o'sadi.":"Sug'orish tugmasini bosing, urug' unib chiqadi."]:[g?"Daraxtingiz suv kutyapti":"Bu sizning urug'ingiz","Bitta vazifa bajaring, suv yig'iladi."]
    :!fed&&DT.t>=OGIT?["🧪 O'g'itga tangangiz yetadi!","O'g'it bersangiz, daraxt bugun yana bir qadam o'sadi."]
    :["🌞 Daraxtingiz xursand",kn?`"${kn[1]}" bo'lishiga ${kn[0]-g} qadam qoldi. Ertaga ham keling.`:""];
  const K=(a,c,em,n,m)=>`<button data-d="${a}" class="${c}"><i>${em}</i>${n}<small>${m}</small></button>`;
  const sav=dSav?`<div class="d-x" aria-live="polite"><p>🌿 O'tni yulish: ${dSav.n} / 3 topildi</p><b lang="en">${esc(dSav.s[0])}</b> nima degani?<div class="d-v">${dSav.v.map((x,j)=>`<button data-dv="${j}" ${dSav.j!=null?"disabled":""} class="${dSav.j==null?"":x===dSav.s[1]?"ok":j===dSav.j?"no":""}">${esc(x)}</button>`).join("")}</div></div>`:"";
  return`<section class="d-k" aria-label="Mening daraxtim"><div class="d-r o${s.och}"><canvas class="d-c" role="img" aria-label="${BOS[i][1]}"></canvas><b class="d-n">${BOS[i][1]}${DT.m!=null?`<img src="${dMevaUrl(DT.m)}" width="20" height="22" alt="${mv[0]}">`:""}</b><b class="d-t2" aria-label="${DT.t} tanga">🪙 ${DT.t}</b></div><div class="d-m"><b role="status">${gap[0]}</b><p>${gap[1]}</p>
  <div class="d-p" role="img" aria-label="${g} / ${TO_LA}"><i style="width:${g/TO_LA*100}%"></i></div><small>O'sishi: ${g} / ${TO_LA} qadam</small>
  ${s.meva?!DT.tr?`<button class="btn" data-d="ter">🧺 Mevalarni terish</button>`:`<button class="btn" data-d="bog">🌱 Bog'imga o'tkazish</button>`:tan?`<div class="d-g">${MEVA.map((z,j)=>`<button data-d="meva" data-m="${j}"><img src="${dMevaUrl(j)}" width="40" height="44" alt=""><span>${z[0]}</span><small lang="en">${z[1]}</small></button>`).join("")}</div>`:`<div class="d-g">${K("suv",s.suv?"ok":bor?"tay":"",s.suv?"✅":"💧",s.suv?"Sug'orildi":"Sug'orish",s.suv?"bugunga yetadi":bor?"suv tayyor":"vazifa bajaring")}${K("ogit",fed?"ok":s.suv&&!yom&&DT.t>=OGIT?"tay":"",fed?"✅":"🧪",fed?"Oziqlandi":"O'g'it",fed?"bugunga yetadi":`${OGIT} tanga`)}${K("ot",DT.w?yom?"yom":"tay":"ok","🌿",DT.w?"O't yulish":"Toza",DT.w?`${DT.w} ta o't bor`:"o't yo'q")}</div>`}
  ${sav||(dGap?`<div class="d-x" role="status"><p>${dGap}</p></div>`:"")}
  ${sav0?`<div class="d-x"><p><b style="font-size:18px">🧺 Savatimda</b></p><div class="d-sv">${(DT.mv||[]).map((n,j)=>n?`<span><img src="${dMevaUrl(j)}" width="26" height="29" alt="${MEVA[j][0]}">${n}</span>`:"").join("")}</div><button class="btn" data-d="sot">🪙 ${sav0} tangaga almashtirish</button></div>`:""}
  <button class="d-do" data-d="dokon" aria-expanded="${dDok}">🛍 Bog' do'koni <span>${dDok?"yopish ▲":`${(DT.j||[]).length} / ${DOKON.length} olingan ▼`}</span></button>${dDok?`<div class="d-g d-dg">${DOKON.map((z,j)=>{const o=(DT.j||[]).includes(j);return`<button data-d="ol" data-j="${j}" class="${o?"ok":DT.t>=z[2]?"tay":""}"><i>${z[3]}</i>${z[0]}<small lang="en">${z[1]}</small><small>${o?"✅ bor":`🪙 ${z[2]}`}</small></button>`}).join("")}</div>`:""}
  ${DT.b?`<div class="d-b"><b>🌳 Mening bog'im: ${DT.b} ta daraxt</b><div>${'<canvas class="d-bc" aria-hidden="true"></canvas>'.repeat(Math.min(12,DT.b))}</div></div>`:""}
  <details><summary>Daraxtni qanday parvarish qilaman?</summary><p>💧 <b>Suv.</b> Har kuni bitta vazifa bajaring, suv yig'iladi. Keyin "Sug'orish"ni bosing: daraxt 1 qadam o'sadi.</p><p>🧪 <b>O'g'it.</b> Har mashq uchun ${TANGA} tanga olasiz, kuniga ko'pi bilan ${TANGA_KUN} ta. ${OGIT} tangaga o'g'it oling: daraxt yana 1 qadam o'sadi. Har kuni sug'orib, o'g'it bersangiz, 3 haftada meva beradi. Reyting ballingiz kamaymaydi.</p><p>🧺 <b>Meva.</b> Daraxt meva bersa, mevalarni tering va tangaga almashtiring. Tangaga bog' do'konidan bezak ham olasiz.</p><p>🌿 <b>Yovvoyi o't.</b> Har ${OT_KUN} kunda bittadan chiqadi. Bittasini yulish uchun 3 ta so'z tarjimasini toping. O't ${OT_YOMON} ta bo'lsa, daraxt o'smaydi.</p><p>🍂 1 kun kelmasangiz, hech narsa bo'lmaydi. 2 kun kelmasangiz, barglari sarg'ayadi. 4-kundan har kuni 1 qadam kichrayadi, lekin butunlay qurimaydi.</p></details></div></section>`}
const dTer=()=>{const m=DT.m||0;DT.mv=DT.mv||[];for(let i=0;i<6;i++)DT.mv[i]=DT.mv[i]||0;DT.mv[m]+=MEVA[m][4];DT.tr=1};
const dChiz=()=>{const x=document.querySelector(".d-k");if(!x)return;const o=x.querySelector("details").open;x.outerHTML=daraxt();if(o)document.querySelector(".d-k details").open=true;dMount();dBogRasm()};
const dYangiSavol=()=>{const W=Object.values(WORDS).flat().filter(x=>x[1]),r=a=>a[Math.random()*a.length|0];let s;do s=r(W);while(dSav.bor.includes(s[0])&&dSav.bor.length<W.length);dSav.bor.push(s[0]);const v=[s[1]];while(v.length<3){const z=r(W)[1];if(!v.includes(z))v.push(z)}v.sort(()=>Math.random()-.5);Object.assign(dSav,{s,v,j:null})};
document.addEventListener("click",e=>{const v=e.target.closest("[data-dv]");
  if(v&&dSav&&dSav.j==null){const j=+v.dataset.dv,ok=dSav.v[j]===dSav.s[1],S0=dSav;dSav.j=j;if(ok)dSav.n++;dChiz();
    setTimeout(()=>{if(dSav!==S0)return;if(dSav.n>=3){dSav=null;DT.w=Math.max(0,DT.w-1);dGap="Barakalla! Bitta o't yulindi 🌿";
      if(DT.q===sana()&&DT.w<OT_YOMON){DT.g=Math.min(TO_LA,DT.g+1);DT.q="";dA.ogit=1;dGap="Barakalla! O'tlar kamaydi, daraxt yana o'sdi 🌳"}dYoz()}else dYangiSavol();dChiz()},ok?600:1700);return}
  const x=e.target.closest("[data-d]");if(!x||!DT)return;const a=x.dataset.d,b=sana(),s=dHolat();if(a!=="ot")dSav=null;dGap="";
  if(a==="ter"&&s.meva&&!DT.tr){dTer();dA.ter=1;dGap=`Barakalla! ${MEVA[DT.m||0][4]} ta meva terdingiz 🧺`;dYoz()}
  if(a==="sot"){const n=(DT.mv||[]).reduce((q,z,j)=>q+(z||0)*MEVA[j][6],0);if(n){DT.t+=n;DT.mv=[];dA.ogit=1;dGap=`+${n} tanga 🪙 O'g'it yoki bog'ingizga bezak oling.`;dYoz()}}
  if(a==="dokon")dDok=!dDok;
  if(a==="ol"){const j=+x.dataset.j,z=DOKON[j];DT.j=DT.j||[];if(DT.j.includes(j))dGap=`${z[0]} bog'ingizda turibdi. Inglizchasi: ${z[1]}`;else if(DT.t<z[2])dGap=`${z[0]} uchun yana ${z[2]-DT.t} tanga kerak.`;else{DT.t-=z[2];DT.j.push(j);dA.yangiB=j;dGap=`${z[0]} endi sizniki! Inglizchasi: ${z[1]} 🎉`;dYoz()}}
  if(a==="bog"&&s.meva){if(!DT.tr)dTer();DT.b++;(DT.bm=DT.bm||[]).push(DT.m||0);dA.g=null;Object.assign(DT,{m:null,tr:0,r:1+Math.random()*9973|0,g:0,k:"",f:"",w:0,wk:"",q:""});dGap="Daraxt bog'ingizga o'tdi. Endi yangi urug' tanlang 🌱";dYoz()}
  if(a==="meva"){DT.m=+x.dataset.m;dGap=`${MEVA[DT.m][0]} urug'i ekildi! Inglizchasi: ${MEVA[DT.m][1]} 🌱`;dYoz()}
  if(a==="suv"){if(s.suv)dGap="Bugun sug'orilgan. Ertaga yana suv kerak bo'ladi.";else if(DT.e!==b)dGap="Suv hali yig'ilmadi. Avval tepadagi bugungi vazifalardan bittasini oxirigacha bajaring 👆";
    else{dSug(b);dA.suv=1;dGap=DT.q?"Sug'orildi, lekin o'tlar suvni ichib qo'ydi. Daraxt o'sishi uchun o'tlarni yuling 🌿":"Daraxtingiz 1 qadam o'sdi! 🌳";dYoz()}}
  if(a==="ogit"){if(DT.f===b)dGap="Bugun o'g'it berilgan. Ertaga yana berasiz.";else if(!s.suv)dGap="Avval sug'oring, keyin o'g'it bering 💧";
    else if(DT.w>=OT_YOMON)dGap="Avval o'tlarni yuling, bo'lmasa o'g'itni o'tlar yeb qo'yadi 🌿";
    else if(DT.t<OGIT)dGap=`Yana ${OGIT-DT.t} tanga kerak. Har mashq uchun ${TANGA} tanga olasiz.`;
    else{DT.t-=OGIT;DT.f=b;DT.g=Math.min(TO_LA,DT.g+1);dA.ogit=1;dGap="O'g'it berildi, daraxt yana 1 qadam o'sdi! 🌳";dYoz()}}
  if(a==="ot"){if(!DT.w)dGap="O't yo'q, atrofi top-toza. Barakalla!";else if(!dSav){dSav={n:0,bor:[]};dYangiSavol()}}
  dChiz()});
const dst=document.createElement("style");dst.textContent=`.d-sv{display:flex;flex-wrap:wrap;gap:12px;margin-top:6px;font-weight:800;font-size:18px}.d-sv span{display:flex;align-items:center;gap:5px}.d-do{width:100%;margin-top:14px;background:var(--up);border-radius:14px;min-height:50px;padding:8px 14px;font-weight:700;display:flex;justify-content:space-between;align-items:center;text-align:left}.d-do span{color:var(--soft);font-weight:400;font-size:14px}.d-dg{margin-top:8px}.d-g{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin-top:14px}.d-g button{background:var(--up);border:2px solid transparent;border-radius:16px;min-height:104px;padding:10px 4px;text-align:center;font-weight:700;font-size:15px;line-height:1.25}.d-g img{display:block;margin:0 auto 4px}.d-n img{vertical-align:-5px;margin-left:6px}.d-g i{display:block;font-style:normal;font-size:28px;line-height:1.2}.d-g small{display:block;font-weight:400;font-size:13px}.d-g .tay{border-color:var(--main)}.d-g .ok{background:var(--okbg);color:var(--ok)}.d-g .yom{border-color:var(--no);background:var(--nobg)}.d-t2{position:absolute;right:12px;top:12px;background:#0d1420cc;color:#ffd166;font-weight:800;border-radius:99px;padding:5px 13px;font-size:15px}.d-x{background:var(--up);border-radius:14px;padding:12px 14px;margin-top:12px}.d-x p{color:var(--ink)}.d-x b{font-size:22px}.d-v{display:grid;gap:8px;margin-top:10px}.d-v button{background:var(--card);border:2px solid var(--line);border-radius:12px;min-height:50px;padding:8px 14px;text-align:left}.d-v .ok{background:var(--okbg);border-color:var(--ok)}.d-v .no{background:var(--nobg);border-color:var(--no)}.d-k{background:var(--card);border-radius:20px;overflow:hidden;margin:10px 0 20px}.d-r{position:relative;height:300px;background:#7fbfe6}.d-c{display:block;width:100%;height:100%}.d-bc{width:70px;height:80px}.d-n{position:absolute;left:12px;top:12px;background:#0d1420cc;color:#fff;border-radius:99px;padding:5px 13px;font-size:15px}
.d-m{padding:14px 16px 16px}.d-m>b{font-size:19px}.d-m p{color:var(--soft);margin:3px 0 0}.d-p{height:10px;background:var(--up);border-radius:9px;overflow:hidden;margin:12px 0 5px}.d-p i{display:block;height:100%;background:var(--ok);border-radius:9px}.d-m small{color:var(--soft);font-size:14px}.d-m .btn{margin-top:12px}.d-b{margin-top:14px}.d-b div{display:flex;flex-wrap:wrap;gap:4px;margin-top:6px;background:#1c4a30;border-radius:14px;padding:8px}
.d-m details{margin-top:10px}.d-m summary{color:var(--main);font-weight:700;min-height:40px;display:flex;align-items:center;cursor:pointer}`;document.head.append(dst);
const dBg=()=>{const w=window.bugun;window.bugun=()=>{w();dMount();dBogRasm()}};
window.bugun=()=>{
  let P=load("ek_bugun",null);olov(P);const d=daraja();
  if(!P||P.k!==sana()||P.d!==d||!P.L.length){P={k:sana(),d,L:reja(d)};save("ek_bugun",P)}
  const o=olov(P),ok=P.L.map(bajar),n=ok.filter(Boolean).length,N=P.L.length,nx=ok.indexOf(false),me=load("ek_me",{})||{};dYangila(n);
  show(`<div class="b-t"><h1>${me.ism?`Salom, ${esc(me.ism)}! 👋`:"Bugungi darsim"}</h1>${o?`<span class="b-o" aria-label="Ketma-ket ${o} kun">🔥 ${o} kun</span>`:""}</div>`+(window.UNVON?UNVON.karta():"")+daraxt()+
  (n===N?`<div class="b-z"><b>${N?"🎉 Bugungi reja tugadi!":"🏆 Hamma darslar tugadi!"}</b><p>${N?"Barakalla! Yangi reja ertaga chiqadi. Yana mashq qilmoqchi bo'lsangiz, «O'rganish» bo'limidan tanlang.":"«O'rganish» bo'limidan istaganingizni takrorlang."}</p></div>`
    :`<p class="sub" style="margin-bottom:4px">Bugungi ${N} ta vazifa. Bajarildi: ${n} / ${N}</p><div class="b-p"><i style="width:${n/N*100}%"></i></div>`)+
  P.L.map((t,i)=>`<button class="b-c ${ok[i]?"done":i===nx?"nav":""}" data-bv="${i}"><span class="row"><span class="e">${ok[i]?"✓":t.b}</span><span><span class="name">${esc(t.n)}</span><span class="meta">${ok[i]?"Bajarildi":esc(t.s)}</span></span></span>${i===nx?`<span class="btn">▶ Boshlash</span>`:""}</button>`).join("")+
  lugat()+`<h2>Darajam</h2><div class="b-d">${Object.entries(DAR).map(([k,v])=>`<button data-dar="${k}" class="${k===d?"on":""}" aria-pressed="${k===d}">${v.n}<small>${v.s}</small></button>`).join("")}</div>`,false)};
dBg();
/* Bugundan ochilgan dars tugagach yoki orqaga bosilganda yana Bugunga qaytamiz */
let qayt=0;const oh=home;home=()=>{oh();if(qayt&&(!inner||window.GP&&GP.royxat)&&tab!=="bugun"){qayt=0;tab="bugun";oh()}};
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
