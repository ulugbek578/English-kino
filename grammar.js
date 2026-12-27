/* Grammar topshiriq: har dars alohida, 6 bosqichli o'yin.
   pick: gap=javob=tarjima(=variantlar); build: gap=tarjima; find: gap=to'g'ri gap (bir xil bo'lsa, gap to'g'ri)=izoh; match: chap=o'ng; fast: so'z=javob */
(()=>{
const A=x=>`<b class="g-am">${x}</b>`,I=x=>`<b class="g-is">${x}</b>`,R=x=>`<b class="g-are">${x}</b>`,N=x=>`<b class="g-no">${x}</b>`;
const LES=[{e:"🙋",t:"am, is, are",d:"Men o'quvchiman. U shifokor. Biz do'stmiz.",
rule:[
["Har kimning o'z so'zi bor",`<div class="g-c">🙋 I ${A("am")}<small>I am happy. Men xursandman.</small></div><div class="g-c">👦 he 👧 she 🐶 it ${I("is")}<small>She is happy. U xursand.</small></div><div class="g-c">👨‍👩‍👧 you, we, they ${R("are")}<small>We are happy. Biz xursandmiz.</small></div>`],
["Uni tashlab ketmang!",`<div class="g-c">Men o'quvchiman.<small>O'zbekchada -man yetarli.</small></div><div class="g-c">I ${A("am")} a pupil.<small>Inglizchada am albatta kerak.</small></div><div class="g-c">❌ I a pupil.<small>Bunday deyilmaydi.</small></div>`],
["Gapirganda qisqartiramiz",`<div class="g-c">I am → I${A("'m")}</div><div class="g-c">She is → She${I("'s")}</div><div class="g-c">They are → They${R("'re")}</div>`]],
o:"am,is,are",
pick:["I _ ten years old.=am=Men o'n yoshdaman.","My mother _ a doctor.=is=Onam shifokor.","We _ in the classroom.=are=Biz sinfdamiz.","The cat _ under the table.=is=Mushuk stol tagida.","You _ my best friend.=are=Sen mening eng yaqin do'stimsan.","Tom and Ann _ happy today.=are=Tom va Ann bugun xursand.","It _ cold in winter.=is=Qishda sovuq bo'ladi.","I _ very hungry.=am=Qornim juda och."],
build:["I am from Uzbekistan.=Men O'zbekistondanman.","She is my sister.=U mening singlim.","They are at school.=Ular maktabda.","My bag is blue.=Mening sumkam ko'k.","We are good friends.=Biz yaxshi do'stmiz.","He is a football player.=U futbolchi."],
find:["I is a pupil.=I am a pupil.=I bilan faqat am.","She is tall.=She is tall.=She bilan is.","They is late.=They are late.=They bilan are.","My dog are funny.=My dog is funny.=Bitta it, demak is.","You are clever.=You are clever.=You bilan are.","We're ready.=We're ready.=We're bu we are ning qisqasi."],
match:["I'm happy=Men xursandman","She's sad=U xafa","We're tired=Biz charchaganmiz","They're hungry=Ularning qorni och","He's strong=U kuchli","It's hot=Havo issiq"],
fast:["I=am","she=is","he=is","it=is","we=are","you=are","they=are","my brother=is","my friends=are","the book=is","the books=are","Ali=is","Ali and Vali=are","my teacher=is","the dogs=are"]},
{e:"🙅",t:"isn't, aren't",d:"Emas deymiz va savol beramiz.",
rule:[
["Emas = not",`<div class="g-c">🙋 I'm ${N("not")}<small>I'm not tired. Men charchamaganman.</small></div><div class="g-c">👦 he 👧 she 🐶 it ${I("is")}${N("n't")}<small>He isn't tired. U charchamagan.</small></div><div class="g-c">👨‍👩‍👧 you, we, they ${R("are")}${N("n't")}<small>We aren't tired. Biz charchamaganmiz.</small></div>`],
["Savolda joyini almashtiramiz",`<div class="g-c">She ${I("is")} at home.<small>U uyda.</small></div><div class="g-c">🔄 ${I("Is")} she at home?<small>U uydami?</small></div><div class="g-c">🔄 ${R("Are")} you ready?<small>Tayyormisan?</small></div>`],
["Qisqa javob",`<div class="g-c">Are you ready?</div><div class="g-c">✅ Yes, I ${A("am")}.<small>Ha</small></div><div class="g-c">❌ No, I'm ${N("not")}.<small>Yo'q</small></div>`]],
o:"am not,isn't,aren't",
pick:["I _ a teacher, I am a pupil.=am not=Men o'qituvchi emasman, o'quvchiman.","He _ at home. He is at school.=isn't=U uyda emas. U maktabda.","We _ sad. We are happy!=aren't=Biz xafa emasmiz. Biz xursandmiz!","The bag _ heavy, it is light.=isn't=Sumka og'ir emas, yengil.","_ you ready?=Are=Tayyormisan?=Am,Is,Are","_ she your sister?=Is=U sening singlingmi?=Am,Is,Are","Are you hungry? Yes, I _.=am=Qorning ochmi? Ha.=am,is,are","Is he a doctor? No, he _.=isn't=U shifokormi? Yo'q."],
build:["Is she a teacher?=U o'qituvchimi?","Are you at home?=Sen uydamisan?","He isn't my brother.=U mening akam emas.","We aren't late.=Biz kechikmadik.","I'm not hungry.=Qornim och emas.","Are they your friends?=Ular sening do'stlaringmi?"],
find:["I amn't cold.=I'm not cold.=I amn't degan so'z yo'q.","She isn't angry.=She isn't angry.=She bilan isn't.","He aren't here.=He isn't here.=He bilan isn't.","Is they at school?=Are they at school?=They bilan are.","We aren't sad.=We aren't sad.=We bilan aren't.","Are you ready? Yes, I'm.=Are you ready? Yes, I am.=Yes dan keyin qisqartirmaymiz."],
match:["Are you ready?=Tayyormisan?","Is it cold?=Sovuqmi?","I'm not tired=Men charchamaganman","She isn't here=U bu yerda emas","We aren't late=Biz kechikmadik","They aren't friends=Ular do'st emas"],
fast:["I=am not","she=isn't","he=isn't","it=isn't","we=aren't","you=aren't","they=aren't","my sister=isn't","my parents=aren't","the car=isn't","the cars=aren't","Lola=isn't","Lola and Nodir=aren't","the cats=aren't"]},
{e:"🍎",t:"there is, there are",d:"Biror narsa bor deymiz.",
rule:[
["Bor = there is, there are",`<div class="g-c">🍎 There ${I("is")} an apple.<small>Bitta olma bor.</small></div><div class="g-c">🍎🍎🍎 There ${R("are")} three apples.<small>Uchta olma bor.</small></div>`],
["Gap there bilan boshlanadi",`<div class="g-c">Stolda kitob bor.</div><div class="g-c">There ${I("is")} a book on the table.<small>Bor + kitob + stolda</small></div>`],
["Avval there, keyin it yoki they",`<div class="g-c">🐶 There is a dog. ${I("It")} is big.<small>It bor. U katta.</small></div><div class="g-c">👦👦 There are two boys. ${R("They")} are my friends.<small>Ikki bola bor. Ular do'stlarim.</small></div>`]],
o:"is,are",
pick:["There _ a cat on the chair.=is=Stulda mushuk bor.","There _ five pupils in the room.=are=Xonada beshta o'quvchi bor.","There _ a bank near my house.=is=Uyim yonida bank bor.","There _ two windows in my room.=are=Xonamda ikkita deraza bor.","There _ some apples in the bag.=are=Sumkada olmalar bor.","There _ a TV in the kitchen.=is=Oshxonada televizor bor.","There is a dog in the garden. _ is big.=It=Bog'da it bor. U katta.=It,They,There","There are two boys outside. _ are my friends.=They=Tashqarida ikki bola bor. Ular do'stlarim.=It,They,There"],
build:["There is a pen on the desk.=Partada ruchka bor.","There are ten chairs here.=Bu yerda o'nta stul bor.","There is a park in my town.=Shahrimda park bor.","There are birds in the tree.=Daraxtda qushlar bor.","There is a lamp on the table.=Stolda chiroq bor.","There are seven days in a week.=Haftada yetti kun bor."],
find:["There are a book on the desk.=There is a book on the desk.=Bitta kitob, demak is.","There are three cats.=There are three cats.=Uchta mushuk, demak are.","There is two cars.=There are two cars.=Ikkita mashina, demak are.","There is an egg.=There is an egg.=Bitta tuxum, demak is.","There is many trees here.=There are many trees here.=Ko'p daraxt, demak are.","There's a bus stop here.=There's a bus stop here.=There's bu there is ning qisqasi."],
match:["🐱=There is a cat","🐱🐱=There are two cats","🍎=There is an apple","🍎🍎🍎=There are three apples","🚗🚗=There are two cars","⚽=There is a ball"],
fast:["a dog=is","two dogs=are","one egg=is","many books=are","a park=is","five cars=are","an apple=is","some pens=are","a school=is","three girls=are","a big tree=is","ten chairs=are"],fp:"There …"},
{e:"🔍",t:"there isn't, there aren't",d:"Yo'q deymiz va bormi deb so'raymiz.",
rule:[
["Yo'q",`<div class="g-c">There ${I("is")}${N("n't")} a park.<small>Park yo'q. (bitta)</small></div><div class="g-c">There ${R("are")}${N("n't")} any shops.<small>Do'konlar yo'q. (ko'p)</small></div>`],
["Bormi?",`<div class="g-c">🔄 ${I("Is")} there a park?<small>Park bormi?</small></div><div class="g-c">🔄 ${R("Are")} there any shops?<small>Do'konlar bormi?</small></div><div class="g-c">✅ Yes, there is. ❌ No, there isn't.</div>`],
["a, some, any",`<div class="g-c">☝️ ${A("a")} = bitta<small>There is a cup.</small></div><div class="g-c">✅ ${I("some")} = bor gapda<small>There are some cups.</small></div><div class="g-c">❌❓ ${R("any")} = yo'q va savolda<small>There aren't any cups. Are there any cups?</small></div>`]],
o:"isn't,aren't",
pick:["There _ a cinema here. We watch films at home.=isn't=Bu yerda kinoteatr yo'q. Filmni uyda ko'ramiz.","There _ any apples. The box is empty.=aren't=Olma yo'q. Quti bo'sh.","_ there a park near your house?=Is=Uying yonida park bormi?=Is,Are","_ there any shops in this street?=Are=Bu ko'chada do'konlar bormi?=Is,Are","Is there a bank here? Yes, there _.=is=Bu yerda bank bormi? Ha, bor.=is,are,isn't","Are there any boys in the room? No, there _.=aren't=Xonada bolalar bormi? Yo'q.=are,isn't,aren't","There are _ cups on the table.=some=Stolda piyolalar bor.=a,some,any","There isn't _ milk in the fridge.=any=Muzlatkichda sut yo'q.=a,some,any"],
build:["Is there a park here?=Bu yerda park bormi?","There isn't a hospital here.=Bu yerda kasalxona yo'q.","There aren't any cars.=Mashinalar yo'q.","Are there any questions?=Savollar bormi?","There is some water.=Suv bor.","There aren't any clouds today.=Bugun bulut yo'q."],
find:["There isn't any books.=There aren't any books.=Kitoblar ko'p, demak aren't.","Is there a map?=Is there a map?=Bitta xarita, demak is.","There aren't some pens.=There aren't any pens.=Yo'q gapda any.","Are there a bank here?=Is there a bank here?=Bitta bank, demak is.","There is some bread.=There is some bread.=Non sanalmaydi, demak is.","There aren't any trees.=There aren't any trees.=Ko'p narsa yo'q, demak aren't."],
match:["There is a bus=Avtobus bor","There isn't a bus=Avtobus yo'q","Is there a bus?=Avtobus bormi?","There are some buses=Bir nechta avtobus bor","There aren't any buses=Avtobuslar yo'q","Are there any buses?=Avtobuslar bormi?"],
fast:["a bank=isn't","any shops=aren't","a dog=isn't","any dogs=aren't","an egg=isn't","any pens=aren't","a lamp=isn't","any girls=aren't","a school=isn't","any trees=aren't","a door=isn't","any chairs=aren't"],fp:"There …"}];
const ST=[["rule","📖","Qoida","3 ta qisqa ekran"],["pick","🎯","To'g'risini tanla","8 ta savol"],["build","🧩","Gap tuz","6 ta gap"],["find","🕵️","Xatoni top","6 ta gap"],["match","🔗","Juftini top","6 ta juftlik"],["fast","⚡","Tezkor o'yin","45 soniya"]];
let G=load("ek_less",{}),cur=null,step=null;
const stars=n=>n?"⭐".repeat(n):"",sh=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
const chips=()=>`<div class="chips">${[["lessons","Darslar"],["tests","Qisqa testlar"],["words","Lug'at"]].map(([m,t])=>`<button class="chip ${mode===m?"on":""}" data-mode="${m}">${t}</button>`).join("")}</div>`;
const st=document.createElement("style");st.textContent=`.g-am{color:#ff9a5c}.g-is{color:#6bb8ff}.g-are{color:#c99bff}.g-no{color:var(--no)}
.g-c{background:var(--card);border-radius:18px;padding:18px;margin:12px 0;font-size:24px;font-weight:700;line-height:1.35}.g-c b{font-size:32px;font-weight:800}.g-c small{display:block;font-size:16px;font-weight:400;color:var(--soft);margin-top:6px}
.g-bar{height:12px;border-radius:9px;background:var(--up);overflow:hidden;margin:4px 0 22px}.g-bar i{display:block;height:100%;background:var(--main);border-radius:9px;transition:width .3s}
.g-q{font-size:26px;font-weight:800;line-height:1.35;margin:10px 0 20px}.g-q u{text-decoration:none;border-bottom:3px solid var(--main);padding:0 14px;color:var(--main)}
.g-o{display:grid;gap:12px}.g-o button,.g-t button{background:var(--up);border:2px solid var(--line);border-radius:16px;min-height:58px;padding:10px 18px;font-size:20px;font-weight:700;text-align:center}
.g-o .ok,.g-m .ok{background:var(--okbg);border-color:var(--ok);color:var(--ok)}.g-o .no,.g-m .no{border-color:var(--no);color:var(--no)}
.g-t{display:flex;flex-wrap:wrap;gap:10px;min-height:64px}.g-t button{min-height:50px;padding:8px 16px}.g-t.a{border-bottom:2px solid var(--line);padding-bottom:12px;margin-bottom:20px}
.g-m{display:grid;grid-template-columns:1fr 1fr;gap:10px}.g-m div{display:grid;gap:10px}.g-m button{background:var(--up);border:2px solid var(--line);border-radius:14px;min-height:64px;padding:8px;font-size:17px;font-weight:600;text-align:center}.g-m .on{border-color:var(--main)}.g-m .ok{opacity:.55}
.g-f{border-radius:18px;padding:16px 18px;margin-top:20px;background:var(--okbg)}.g-f.no{background:var(--card);border:2px solid var(--no)}.g-f b{font-size:20px}
.g-big{font-size:42px;font-weight:800;text-align:center;margin:26px 0}.g-e{font-size:64px;text-align:center;margin-top:30px}
@media (prefers-reduced-motion:no-preference){.g-f,.g-e{animation:gp .25s}@keyframes gp{from{transform:scale(.85);opacity:0}}}`;document.head.append(st);
const top=(p,t)=>`${back}<div class="g-bar"><i style="width:${p}%"></i></div><p class="meta">${t}</p>`;
const old=learn;learn=()=>{cur=step=null;
  if(mode!=="lessons"){const m=mode;if(m==="tests")mode="lessons";old();mode=m;$(".chips").outerHTML=chips();return}
  show(`<h1>Grammar topshiriq</h1>${chips()}`+LES.map((l,i)=>{const s=ST.reduce((a,_,j)=>a+(G[i+"."+j]||0),0),f=ST.every((_,j)=>G[i+"."+j]);
    return`<button class="card ${f?"done":""}" data-gl="${i}"><span class="row"><span style="font-size:38px">${l.e}</span><span><span class="meta">${i+1}-dars</span><span class="name" lang="en" style="font-size:20px">${l.t}</span><span class="meta">${s?`⭐ ${s} / 18`:l.d}</span></span></span></button>`}).join(""),false)};
function les(){step=null;const l=LES[cur],nx=ST.findIndex((_,j)=>!G[cur+"."+j]);
  show(`${back}<p class="meta">${cur+1}-dars</p><h1 lang="en">${l.e} ${l.t}</h1><p class="sub">${l.d}</p>`+ST.map((s,j)=>{const g=G[cur+"."+j];
    return`<button class="card ${g?"done":""}" data-gs="${j}" ${j===nx?'style="border:2px solid var(--main)"':""}><span class="row"><span style="font-size:30px">${s[1]}</span><span><span class="name">${j+1}. ${s[2]}</span><span class="meta">${g?stars(g):j===nx?"Shu yerdan davom eting":s[3]}</span></span></span></button>`}).join("")+(nx<0&&cur<LES.length-1?`<button class="btn" data-gl="${cur+1}">Keyingi dars →</button>`:""),true)}
function end(n,msg){const k=cur+"."+step;G[k]=Math.max(G[k]||0,n);save("ek_less",G);const j=step;
  show(`${back}<div class="g-e">${n===3?"🏆":n===2?"🎉":"💪"}</div><p class="g-big">${stars(n)}</p><h1 style="text-align:center">${n===3?"Zo'r!":n===2?"Yaxshi!":"Yana urinib ko'ring"}</h1><p class="sub" style="text-align:center">${msg}</p>${j<5?`<button class="btn" data-gs="${j+1}">Keyingisi: ${ST[j+1][2]}</button>`:`<button class="btn" data-gl="${cur}">Darsga qaytish</button>`}<button class="btn alt" data-gs="${j}">Yana o'ynash</button>`,true)}
const rate=(s,n)=>s/n>=.9?3:s/n>=.6?2:1;
function run(j){step=j;const l=LES[cur],k=ST[j][0];
  if(k==="rule"){let i=0;const d=()=>{const[t,h]=l.rule[i];show(`${top((i+1)/3*100,"Qoida "+(i+1)+" / 3")}<h1>${t}</h1><div lang="en">${h}</div><button class="btn" id="n">${i<2?"Tushundim, keyingisi":"Mashqqa o'tamiz!"}</button>`,true);$("#n").onclick=()=>{if(++i<3)d();else end(3,"Qoidani bilib oldingiz. Endi mashq qilamiz.")}};return d()}
  if(k==="match")return match(l);if(k==="fast")return fast(l);
  const all=sh(l[k]),Q=all.map(q=>[q,0]),n=Q.length;let ok=0,dn=0;
  const next=()=>{if(!Q.length)return end(rate(ok,n),`${n} tadan ${ok} tasini birinchi urinishda topdingiz.`);
    const[q,again]=Q.shift(),p=q.split("=");show(top(dn/n*100,again?"🔁 Xato bo'lgan savol":ST[j][2])+`<div id="b"></div><div id="f" role="status"></div>`,true);const b=$("#b");
    const fin=(good,txt,uz,x)=>{if(good){dn++;if(!again)ok++}else Q.push([q,1]);$(".g-bar i").style.width=dn/n*100+"%";
      $("#f").innerHTML=`<div class="g-f ${good?"":"no"}"><b>${good?["To'g'ri! 🎉","Barakalla! 👏","Zo'r! ⭐"][Math.random()*3|0]:"Unday emas"}</b><p lang="en" style="font-size:19px;font-weight:700;margin-top:6px">${esc(txt)}</p><p>${esc(uz)}</p>${x?`<p>${esc(x)}</p>`:""}</div><button class="btn" id="n">Davom etish</button>`;
      if(canSay)say(txt);$("#n").onclick=next;$("#n").scrollIntoView({block:"nearest"})};
    if(k==="pick"){const o=(p[3]||l.o).split(",");b.innerHTML=`<p class="g-q" lang="en">${esc(p[0]).replace("_","<u>?</u>")}</p><div class="g-o">${o.map(x=>`<button>${esc(x)}</button>`).join("")}</div>`;
      b.querySelectorAll("button").forEach((x,i)=>x.onclick=()=>{b.querySelectorAll("button").forEach((y,z)=>{y.disabled=true;if(o[z]===p[1])y.classList.add("ok")});const g=o[i]===p[1];if(!g)x.classList.add("no");b.querySelector("u").textContent=p[1];fin(g,p[0].replace("_",p[1]),p[2])})}
    if(k==="find"){const g0=p[0]===p[1];b.innerHTML=`<p class="g-q" lang="en">${esc(p[0])}</p><p style="margin-bottom:14px">Bu gap to'g'rimi?</p><div class="g-o" style="grid-template-columns:1fr 1fr"><button>✅ To'g'ri</button><button>❌ Xato</button></div>`;
      b.querySelectorAll("button").forEach((x,i)=>x.onclick=()=>{b.querySelectorAll("button").forEach(y=>y.disabled=true);const g=(i===0)===g0;x.classList.add(g?"ok":"no");fin(g,p[1],p[2])})}
    if(k==="build"){const w=p[0].split(" "),t=sh(w.map((x,i)=>i));if(t.every((x,i)=>x===i))t.reverse();let a=[];
      const d=()=>{b.innerHTML=`<p class="g-q">${esc(p[1])}</p><p class="meta">So'zlarni tartib bilan bosing:</p><div class="g-t a" lang="en">${a.map(i=>`<button data-x="${i}">${esc(w[i])}</button>`).join("")}</div><div class="g-t" lang="en">${t.filter(i=>!a.includes(i)).map(i=>`<button data-i="${i}">${esc(w[i])}</button>`).join("")}</div>${a.length===w.length?`<button class="btn" id="c">Tekshirish</button>`:""}`;
        b.querySelectorAll("[data-i]").forEach(x=>x.onclick=()=>{a.push(+x.dataset.i);d()});b.querySelectorAll("[data-x]").forEach(x=>x.onclick=()=>{a=a.filter(i=>i!==+x.dataset.x);d()});
        if($("#c"))$("#c").onclick=()=>{$("#c").remove();b.querySelectorAll("button").forEach(y=>y.disabled=true);fin(a.map(i=>w[i]).join(" ")===p[0],p[0],p[1])}};d()}};
  next()}
function match(l){const P=l.match.map(x=>x.split("=")),n=P.length;let s=null,bad=0,dn=0;
  const col=c=>`<div>${sh(P.map((p,i)=>[p[c],i])).map(([t,i])=>`<button data-c="${c}" data-n="${i}" ${/[a-z]/i.test(t)?"":'style="font-size:28px"'}>${esc(t)}</button>`).join("")}</div>`;
  show(top(0,"Chapdan bittasini, keyin o'ngdan juftini bosing")+`<div class="g-m">${col(0)}${col(1)}</div>`,true);
  $(".g-m").onclick=e=>{const b=e.target.closest("button");if(!b||b.disabled)return;
    if(!s||s.dataset.c===b.dataset.c){if(s)s.classList.remove("on");s=b;b.classList.add("on");return}
    const a=s;s=null;a.classList.remove("on");
    if(a.dataset.n===b.dataset.n){[a,b].forEach(x=>{x.classList.add("ok");x.disabled=true});dn++;$(".g-bar i").style.width=dn/n*100+"%";const t=P[a.dataset.n].find(x=>/^[A-Z]/.test(x)&&/\b(is|are|isn|aren|there|I'm|'s|'re)/i.test(x));if(canSay&&t)say(t);
      if(dn===n)setTimeout(()=>{if(step===4)end(bad===0?3:bad<4?2:1,bad?`Hammasi topildi, ${bad} ta xato bo'ldi.`:"Bitta ham xato qilmadingiz!")},700)}
    else{bad++;[a,b].forEach(x=>{x.classList.add("no");setTimeout(()=>x.classList.remove("no"),500)})}}}
function fast(l){const o=l.o.split(","),k="ek_fast"+cur;let q=[],s=0,c,t0,tm;
  show(`${back}<div class="g-e">⚡</div><h1 style="text-align:center;margin-top:16px">Tezkor o'yin</h1><p class="sub" style="text-align:center">45 soniyada iloji boricha ko'p to'g'ri javob toping. Rekord: ${load(k,0)}</p><button class="btn" id="n">Boshladik!</button>`,true);
  $("#n").onclick=()=>{show(top(100,"To'g'ri javob: <b id='s'>0</b>")+`<p class="g-big" lang="en" id="w"></p><div class="g-o">${o.map(x=>`<button>${esc(x)}</button>`).join("")}</div>`,true);
    const bar=$(".g-bar i"),bs=[...document.querySelectorAll(".g-o button")];t0=Date.now();
    const nx=()=>{if(!q.length)q=sh(l.fast);c=q.pop().split("=");bs.forEach(b=>{b.className="";b.disabled=false});$("#w").innerHTML=(l.fp?`<span style="font-size:22px;display:block">${l.fp}</span>`:"")+esc(c[0])};nx();
    bs.forEach((b,i)=>b.onclick=()=>{bs.forEach(x=>x.disabled=true);const g=o[i]===c[1];if(g){s++;$("#s").textContent=s;b.className="ok"}else{b.className="no";bs[o.indexOf(c[1])].className="ok"}setTimeout(()=>{if(bar.isConnected)nx()},g?180:900)});
    tm=setInterval(()=>{if(!bar.isConnected)return clearInterval(tm);const r=45-(Date.now()-t0)/1000;bar.style.width=Math.max(0,r/45*100)+"%";if(r<=0){clearInterval(tm);const rec=s>load(k,0);if(rec)save(k,s);end(s>=20?3:s>=10?2:1,`${s} ta to'g'ri javob.${rec?" Yangi rekord!":""} 3 yulduz uchun 20 ta kerak.`)}},200)}}
const oh=home;home=()=>{if(tab==="learn"&&step!==null)les();else oh()};
document.addEventListener("click",e=>{const x=e.target.closest("button");if(x&&x.dataset.tab)cur=step=null},true);
document.addEventListener("click",e=>{const x=e.target.closest("button");if(!x)return;const d=x.dataset;if(d.gl){cur=+d.gl;les()}else if(d.gs)run(+d.gs)});
if(new URLSearchParams(location.search).get("tab")==="learn"){tab="learn";home()}
})();
