/* Qo'shiqlar bo'limi. Qator: id | nomi | ijrochi | grammatika kodi | tarjima mashqi (en = uz) | so'zlar (en=uz; ...)
   Qo'shiq matni bu yerda yo'q: u videoning o'zida yoziladi. Mashq gaplari o'zimizniki. */
(()=>{
const LV=["1-bosqich: eng oson","2-bosqich: oson","3-bosqich: o'rta","4-bosqich: qiyinroq","5-bosqich: qiyin"];
const G={
be:["To be: am / is / are","Kim yoki qanday ekanini aytamiz. O'zbekchada alohida so'z emas, -man, -san, -dir qo'shimchasi bo'ladi yoki tushib qoladi.","You are kind.","Sen mehribonsan."],
ps:["Present Simple","Odat va doimiy holat. He / she / it bilan fe'lga -s qo'shiladi. O'zbekchaga -adi, -aman deb o'giring.","She sings every day.","U har kuni kuylaydi."],
imp:["Buyruq gap","Fe'l bilan boshlanadi, ega yo'q. Don't bilan inkor bo'ladi. O'zbekchada: kel, ket, qilma.","Don't be sad.","Xafa bo'lma."],
let:["Let me + fe'l","Ruxsat so'rash: menga ... ruxsat ber. Let's esa birga qilaylik degani.","Let me help you.","Senga yordam berishimga ruxsat ber."],
can:["Can / can't","Qo'lidan kelish. O'zbekchada -a olaman, -a olmayman.","I can't sleep.","Uxlay olmayapman."],
want:["Want / need + to","To dan keyin fe'l asl holatda. O'zbekchada -moqchiman yoki -ishim kerak.","I need to go home.","Uyga borishim kerak."],
poss:["My, your, his, her","Kimga tegishli ekani. O'zbekchada -im, -ing, -i qo'shimchasi: my hand, qo'lim.","This is my dream.","Bu mening orzuim."],
cont:["Present Continuous","Hozir bo'layotgan ish: am / is / are + -ing. O'zbekchada -yapman, -yapti.","It is raining now.","Hozir yomg'ir yog'yapti."],
wh:["Savol gaplar","Avval savol so'zi, keyin yordamchi fe'l, keyin ega. O'zbekchada savol so'zi fe'l oldida turadi.","Where do you live?","Qayerda yashaysan?"],
will:["Will: kelajak va va'da","Will + fe'l. Qisqasi: I'll. O'zbekchada -aman, -adi.","I will wait for you.","Men seni kutaman."],
past:["Past Simple","O'tgan ish. To'g'ri fe'lga -ed qo'shiladi, noto'g'risi o'zgaradi: go, went. O'zbekchada -dim, -di.","We met last summer.","Biz o'tgan yozda uchrashdik."],
was:["Was / were","O'tgandagi holat. O'zbekchada edim, eding, edi.","I was very young.","Men juda yosh edim."],
used:["Used to + fe'l","Ilgari bo'lgan, hozir yo'q odat. O'zbekchada -ar edim.","We used to play here.","Biz bu yerda o'ynar edik."],
pp:["Present Perfect","Have / has + 3-shakl. Natijasi hozir muhim. O'zbekchada -ganman, -gan.","I have lost my key.","Kalitimni yo'qotib qo'yganman."],
if1:["If + Present, will","Real shart. If dan keyin will qo'ymaymiz. O'zbekchada -sa.","If you call, I will come.","Qo'ng'iroq qilsang, kelaman."],
if2:["If + Past, would","Xayoliy shart: aslida bunday emas. O'zbekchada -sa edi, -ar edi.","If I had wings, I would fly.","Qanotim bo'lsa edi, uchar edim."],
should:["Should","Maslahat yoki to'g'ri bo'lar edi degan fikr. O'zbekchada kerak.","You should rest.","Sen dam olishing kerak."],
comp:["Qiyoslash: -er, than, as...as","Better, stronger + than. O'zbekchada -roq va -dan ko'ra. As...as esa ...dek.","Today is better than yesterday.","Bugun kechagidan yaxshiroq."],
like:["Like: o'xshatish","Like + ot o'zbekchada -dek yoki kabi bo'ladi. Fe'l bo'lsa, yoqtirmoq degani, adashtirmang.","She runs like the wind.","U shamoldek yuguradi."],
rel:["Who, that, where bilan bog'lash","Gapni bog'laydi. O'zbekchada -gan: the song that I love, men sevgan qo'shiq. Tarjimani oxiridan boshlang.","This is the place where we met.","Bu biz uchrashgan joy."],
wish:["Wish + Past","Aslida bo'lmagan narsani orzu qilish. O'zbekchada koshki ... edi.","I wish I knew the answer.","Koshki javobni bilsam edi."],
phr:["Phrasal verbs","Fe'l + kichik so'z yangi ma'no beradi: give up, taslim bo'lmoq. So'zma-so'z tarjima qilmang.","Never give up.","Hech qachon taslim bo'lma."]};
const S=[[
"LTsR3LfhdxI|Pretty Little Baby|Connie Francis|be|You are my little star. = Sen mening kichkina yulduzimsan.|pretty=chiroyli;little=kichkina;baby=azizim, chaqaloq;flower=gul;spring=bahor;summer=yoz;winter=qish;kiss=o'pich, o'pmoq;today=bugun;always=doim",
"j8n1pj8RfFs|Baby|Justin Bieber|will|I will be there. = Men o'sha yerda bo'laman.|love=muhabbat, sevmoq;heart=yurak;shout=baqirmoq;together=birga;friend=do'st;never=hech qachon;first=birinchi;break=sindirmoq;ring=uzuk;believe=ishonmoq",
"0SC_y5X0V_I|Favorite Girl|Justin Bieber|poss|My favorite color is blue. = Mening sevimli rangim ko'k.|favorite=sevimli;girl=qiz;world=dunyo;name=ism;know=bilmoq;special=alohida, maxsus;picture=rasm;smile=tabassum;without=...siz;beautiful=go'zal",
"X10ylnhvUKA|I Love You So|The Walters|ps|I miss my old friends. = Eski do'stlarimni sog'inaman.|so=shunchalik;leave=ketmoq, tashlab ketmoq;let go=qo'yib yubormoq;tell=aytmoq;hard=qiyin;try=urinmoq;mean=anglatmoq;stay=qolmoq;crazy=aqldan ozgan;please=iltimos",
"v8fgGXC4ywY|My Love Mine All Mine|Mitski|poss|This small room is mine. = Bu kichkina xona meniki.|moon=oy;mine=meniki;hole=teshik;light=yorug'lik;shine=porlamoq;nothing=hech narsa;belong=tegishli bo'lmoq;free=bepul, ozod;send=yubormoq;down=pastga",
"dnHmh2ZPoHA|Cupid|FIFTY FIFTY|ps|She dreams every night. = U har kecha tush ko'radi.|dream=orzu, tush;lonely=yolg'iz;chance=imkoniyat;fool=ahmoq;silly=tentak;real=haqiqiy;find=topmoq;chase=quvmoq;hopeless=umidsiz;another=boshqa",
"axvWdQhMHKU|I Need You|LeAnn Rimes|want|I need fresh air. = Menga toza havo kerak.|need=muhtoj bo'lmoq;water=suv;breath=nafas;rain=yomg'ir;sky=osmon;hope=umid;freedom=ozodlik;hand=qo'l;more=ko'proq;give=bermoq",
"kuR7S5MIiro|So Easy (To Fall In Love)|Olivia Dean|be|This task is so easy. = Bu topshiriq juda oson.|easy=oson;fall in love=sevib qolmoq;perfect=mukammal;mix=aralashma;maybe=balki;life=hayot;anyone=har kim, biror kishi;fun=qiziqarli;sweet=shirin, yoqimli;right=to'g'ri",
"RSk2lWC5WxM|Those Eyes|New West|ps|Your eyes tell the truth. = Ko'zlaring rostini aytadi.|eyes=ko'zlar;party=ziyofat;laugh=kulmoq;hair=soch;street=ko'cha;hold=ushlamoq;ground=yer;little things=mayda narsalar;swear=qasam ichmoq;remember=eslamoq",
"V5ibdKDEbQI|blue|yung kai|will|I will show you the sea. = Senga dengizni ko'rsataman.|blue=ko'k;ocean=okean;morning=tong;sun=quyosh;stars=yulduzlar;by my side=yonimda;forever=abadiy;close=yaqin;night=tun;stay=qolmoq"],[
"XDsWtUdHwUY|Let Me Love You|DJ Snake, Justin Bieber|let|Let me tell you a story. = Senga bir hikoya aytib beray.|let=ruxsat bermoq;give up=taslim bo'lmoq;believe=ishonmoq;drown=cho'kmoq;soul=qalb, ruh;peace=tinchlik;run out=tugab qolmoq;save=qutqarmoq;stand=turmoq;until=...gacha",
"Pr-fGuRIk3Q|That Should Be Me|Justin Bieber|should|You should tell the truth. = Sen rostini aytishing kerak.|should=kerak;hold hands=qo'l ushlashmoq;gift=sovg'a;wrong=noto'g'ri;laugh=kulmoq;feel=his qilmoq;forget=unutmoq;promise=va'da;fair=adolatli;fight=kurashmoq",
"3CNQQJ9CHNk|Someone You Loved|Lewis Capaldi|used|He used to live here. = U ilgari bu yerda yashar edi.|someone=kimdir;loved=sevgan;save=qutqarmoq;get used to=ko'nikmoq;pain=og'riq;heal=davolamoq, tuzalmoq;fade=so'nmoq;arms=quchoq, qo'llar;need=muhtoj bo'lmoq;fall=yiqilmoq",
"Qd1aAkG7GP8|Flowers|Miley Cyrus|can|I can cook dinner myself. = Kechki ovqatni o'zim pishira olaman.|flowers=gullar;myself=o'zim;buy=sotib olmoq;sand=qum;write=yozmoq;gold=oltin;house=uy;burn=yonmoq;better=yaxshiroq;talk=gaplashmoq",
"X-f2LK6KgQ4|We Don't Talk Anymore|Charlie Puth, Selena Gomez|ps|They don't live here anymore. = Ular endi bu yerda yashamaydi.|anymore=endi, ortiq;talk=gaplashmoq;hope=umid qilmoq;look for=qidirmoq;someone=kimdir;heard=eshitdim (hear);reason=sabab;wonder=bilgisi kelmoq;lie=yotmoq, yolg'on gapirmoq;used to=ilgari ... edi",
"q540Vr5AOyI|Every Breath You Take|The Police|will|I will watch the game tonight. = Bugun kechqurun o'yinni ko'raman.|breath=nafas;take=olmoq;move=harakat;step=qadam;watch=kuzatmoq;bond=rishta;vow=qasam;game=o'yin;replace=o'rnini bosmoq;belong=tegishli bo'lmoq",
"aWrESifSFnU|Until I Found You|Stephen Sanchez, Em Beihold|past|I found your book yesterday. = Kecha kitobingni topdim.|until=...gacha;found=topdim (find);lost=yo'qolgan;held=quchoqladim (hold);heaven=jannat;darkness=qorong'ilik;fall=yiqilmoq;never=hech qachon;again=yana;within=ichida",
"tUeqARfDiUk|When I Was Your Man|Bruno Mars|was|The bed was too big for me. = Karavot menga juda katta edi.|bed=karavot;same=bir xil;radio=radio;sound=eshitilmoq, tovush;pride=g'urur;ego=manmanlik;young=yosh;mistake=xato;dance=raqs tushmoq;hour=soat",
"_nyO9SH1Ttw|Man I Need|Olivia Dean|imp|Talk to me, please. = Iltimos, men bilan gaplash.|man=erkak, inson;need=kerak bo'lmoq;talk=gaplashmoq;time=vaqt;ready=tayyor;come=kelmoq;show=ko'rsatmoq;enough=yetarli;ask=so'ramoq;want=xohlamoq",
"_lh8x7zDzUI|The End Of The World|Sienna Spiro|wh|Why do birds sing in the morning? = Nega qushlar tongda sayraydi?|end=oxir;world=dunyo;sun=quyosh;shine=porlamoq;sea=dengiz;shore=qirg'oq;bird=qush;sing=kuylamoq;star=yulduz;wonder=hayron bo'lmoq"],[
"_3ygL4m4HIU|Say Yes To Heaven|Lana Del Rey|if1|If you smile, I will smile. = Kulsang, men ham kulaman.|say=aytmoq;heaven=jannat;dance=raqs tushmoq;fight=kurashmoq;chance=imkoniyat;peace=tinchlik;leave=ketmoq;mind=aql, fikr;yes=ha;stay=qolmoq",
"THw3gyON6Gk|Somewhere Only We Know|Keane|rel|This is the tree that my father planted. = Bu otam ekkan daraxt.|somewhere=qayerdadir;empty=bo'sh;land=yer, o'lka;river=daryo;tree=daraxt;tired=charchagan;simple=oddiy;rely on=tayanmoq;branch=shox;path=yo'lak",
"iyenPUcnRDs|The Night We Met|Lord Huron|past|We met on a cold night. = Biz sovuq kechada uchrashdik.|night=tun;met=uchrashdik (meet);guide=yo'l ko'rsatuvchi;ghost=arvoh;haunt=ta'qib qilmoq, tinch qo'ymaslik;take back=qaytarib olib bormoq;traveler=sayohatchi;fear=qo'rquv;strength=kuch;enough=yetarli",
"XH8VlB8mpQw|Beautiful Things|Benson Boone|imp|Please don't take my book. = Iltimos, kitobimni olma.|thing=narsa;lately=so'nggi paytlarda;thank=rahmat aytmoq;family=oila;sane=aqli joyida;lose=yo'qotmoq;take away=olib qo'ymoq;pray=duo qilmoq;stay=qolmoq;terrified=juda qo'rqqan",
"bV9EHvEYmXE|It Will Rain|Bruno Mars|if1|If it rains, we will stay home. = Yomg'ir yog'sa, uyda qolamiz.|rain=yomg'ir yog'moq;leave=tashlab ketmoq;floor=pol;sunlight=quyosh nuri;clear=ochiq, tiniq;door=eshik;pain=og'riq;keep=saqlamoq;religion=din;lose=yo'qotmoq",
"6-Dci8X2Zvk|Always Remember Us This Way|Lady Gaga|will|I will always remember this day. = Bu kunni doim eslayman.|remember=eslamoq;way=yo'l, tarz;desert=cho'l;poet=shoir;rhyme=qofiya;goodbye=xayr;memory=xotira;golden=oltin rang;whisper=shivirlamoq;hurt=og'rimoq, xafa qilmoq",
"3Bgu82-6sNI|Rewrite The Stars|Anne-Marie, James Arthur|if2|If we were rich, we would travel. = Boy bo'lsak edi, sayohat qilar edik.|rewrite=qayta yozmoq;star=yulduz;fate=taqdir;mountain=tog';door=eshik;wall=devor;impossible=imkonsiz;hide=yashirmoq;decide=qaror qilmoq;apart=ajralgan",
"rQDUuw0-fFI|On Bended Knee|Boyz II Men|can|Can we start again? = Qaytadan boshlay olamizmi?|knee=tizza;bend=bukmoq;beg=yolvormoq;forgive=kechirmoq;tear=ko'z yoshi;return=qaytmoq;fault=ayb;somebody=kimdir;promise=va'da bermoq;change=o'zgarmoq",
"Mo8uxKIaL18|Golden Hour|JVKE|cont|The sun is setting. = Quyosh botyapti.|golden=oltin rang;hour=soat;shine=porlamoq;glow=nur sochmoq;radiant=yorqin;slow=sekin;breeze=shabada;moment=lahza;skin=teri;freeze=muzlamoq, to'xtab qolmoq",
"Wfq1Ixqd1OU|I Thought I Saw Your Face Today|She & Him|past|I thought about you today. = Bugun sen haqingda o'yladim.|thought=o'yladim (think);saw=ko'rdim (see);face=yuz;turn=burmoq;head=bosh;away=nariga;pretend=o'zini ... qilib ko'rsatmoq;mistake=xato;crowd=olomon;pass=o'tib ketmoq"],[
"PvpTIa3OSG0|The Only Exception|Paramore|was|When I was a child, I was shy. = Bolaligimda uyatchan edim.|exception=istisno;only=yagona, faqat;swear=qasam ichmoq;exist=mavjud bo'lmoq;distance=masofa;comfortable=qulay;proof=isbot;risk=tavakkal;content=mamnun;reality=voqelik",
"WrcjRldfDEY|Die With A Smile|Lady Gaga, Bruno Mars|if2|If today were a holiday, I would sleep late. = Bugun bayram bo'lsa edi, kech uyg'onar edim.|smile=tabassum;end=tugamoq;wake up=uyg'onmoq;dream=tush;tomorrow=ertaga;promise=va'da qilmoq;next to=yonida;lost=yo'qolgan;hold=quchoqlamoq;goodbye=xayrlashuv",
"kMWJM6maQZQ|Slipping Through My Fingers|Mamma Mia|cont|My daughter is growing fast. = Qizim tez ulg'ayyapti.|slip=sirg'alib chiqmoq;finger=barmoq;schoolbag=maktab sumkasi;wave=qo'l silkitmoq;absent-minded=parishonxotir;surrender=taslim bo'lmoq;precious=qadrli;adventure=sarguzasht;melancholy=mahzunlik;capture=ushlab qolmoq",
"CVXGNUWLIPk|Wide Awake|Katy Perry|pp|I have learned my lesson. = Men saboq oldim.|awake=uyg'oq;wide=keng, butunlay;blind=ko'r;clear=aniq, tiniq;lesson=saboq;concrete=beton;thunder=momaqaldiroq;born=tug'ilgan;castle=qasr;crumble=qulamoq",
"D9EcP6AqLkM|Forever Young|Alphaville|want|I want to live by the sea. = Dengiz bo'yida yashashni xohlayman.|forever=abadiy;young=yosh;race=poyga;leader=yetakchi;diamond=olmos;adventure=sarguzasht;youth=yoshlik;perish=halok bo'lmoq;swing=tebranmoq;hope=umid qilmoq",
"BhPvST5exEo|Golden|Huntrix|cont|We are going up together. = Biz birga yuqoriga chiqyapmiz.|golden=oltindek;ghost=arvoh;alone=yolg'iz;throne=taxt;hide=yashirinmoq;shine=porlamoq;born=tug'ilgan;voice=ovoz;path=yo'l;believe=ishonmoq",
"Xk2bEsNYYxo|Heather|Conan Gray|wish|I wish I were taller. = Koshki bo'yim balandroq bo'lsa edi.|sweater=sviter;remember=eslamoq;third=uchinchi;December=dekabr;polyester=poliester mato;wish=orzu qilmoq;angel=farishta;pretty=chiroyli;hate=yomon ko'rmoq;bored=zerikkan",
"TicuGgUZcuc|Glimpse of Us|Joji|comp|This song is slower than that one. = Bu qo'shiq unisidan sekinroq.|glimpse=bir qur ko'rish;perfect=mukammal;storm=bo'ron;calm=tinch;fault=ayb, kamchilik;pass=o'tib ketmoq;touch=teginmoq;ease=yengillashtirmoq;hope=umid qilmoq;instead=o'rniga",
"a7br4zUO2aw|La La La|Naughty Boy, Sam Smith|cont|I am not listening to you. = Men seni tinglamayapman.|cover=yopmoq;ears=quloqlar;kid=bola;noise=shovqin;word=so'z;meaning=ma'no;loud=baland ovozda;hush=jim qilmoq;river=daryo;block=to'smoq",
"yaC_wmZF6NA|Little Bit Better|Calleb Hearn, ROSIE|comp|I feel better than yesterday. = O'zimni kechagidan yaxshi his qilyapman.|a little bit=ozgina;better=yaxshiroq;feel=his qilmoq;heavy=og'ir;heal=tuzalmoq;scar=chandiq;hurt=og'riq;help=yordam bermoq;through=orqali, ichidan;slowly=asta-sekin"],[
"gwiNnlxyJaY|Angels Like You|Miley Cyrus|like|He swims like a fish. = U baliqdek suzadi.|angel=farishta;flower=gul;hand=qo'l;fault=ayb;misery=baxtsizlik;company=hamrohlik;ruin=barbod qilmoq;fly=uchmoq;expect=kutmoq;disappoint=hafsalasini pir qilmoq",
"pLGHB3Dk_04|BIRDS OF A FEATHER|Billie Eilish|phr|Birds of a feather stick together. = O'xshash odamlar birga yuradi (maqol).|feather=pat;stick together=birga bo'lmoq;grave=qabr;until=...gacha;light=yorug'lik;change=o'zgartirmoq;weather=ob-havo;forever=abadiy;stupid=ahmoqona;rot=chirimoq",
"PacY9EuR-xQ|Ordinary|Alex Warren|like|Her voice is like honey. = Uning ovozi asaldek.|ordinary=oddiy;extraordinary=g'ayrioddiy;sculptor=haykaltarosh;clay=loy;holy=muqaddas;altar=mehrob;angel=farishta;jealous=hasadgo'y;eternal=abadiy;vine=tok, chirmoviq",
"ZQ6zJNn7Z7Q|Iris|Goo Goo Dolls|rel|She is the only person who understands me. = U meni tushunadigan yagona inson.|feel=his qilmoq;touch=teginmoq;somehow=qandaydir;closest=eng yaqin;taste=ta'm;moment=lahza;breathe=nafas olmoq;understand=tushunmoq;bleed=qonamoq;alive=tirik",
"TLLIGimgXSY|Don't Dream It's Over|Crowded House|phr|The wall came down. = Devor quladi.|over=tugagan;freedom=ozodlik;within=ichida;deluge=sel, toshqin;paper cup=qog'oz stakan;battle=jang;wall=devor;build=qurmoq;between=orasida;tow=shatakka olmoq",
"1iDwreVtvkw|Chasing Pavements|Adele|should|Should I stay or go? = Qolaymi yoki ketaymi?|chase=quvmoq;pavement=yo'lak, trotuar;lead=olib bormoq;nowhere=hech qayerga;waste=behuda ketish;even if=...sa ham;place=joy;leave=qoldirmoq;argue=bahslashmoq;circle=aylana",
"sMlZca3NIy8|Heat Waves|Glass Animals|wish|I wish it were summer. = Koshki hozir yoz bo'lsa edi.|heat=issiqlik;wave=to'lqin;late=kech;June=iyun;mirror=ko'zgu;road=yo'l;shimmer=jimirlamoq;fake=soxta;middle=o'rta;realize=anglab yetmoq",
"wi_swLdycJ4|House of Memories|Panic! At The Disco|if1|If you forget me, I will be sad. = Meni unutsang, xafa bo'laman.|memory=xotira;build=qurmoq;king=qirol;lover=oshiq;desire=istak;alive=tirik;moment=lahza;promise=va'da;thought=fikr;fight=kurashmoq",
"uWB0vnqBNZ4|Run Away with Me|Carly Rae Jepsen|phr|The cat ran away. = Mushuk qochib ketdi.|run away=qochib ketmoq;weekend=dam olish kunlari;city=shahar;secret=sir;sinner=gunohkor;corner=burchak;tie=bog'lamoq;feeling=his;turn=aylantirmoq;stuck=tiqilib qolgan",
"zI8pXHuMjF0|The Fate of Ophelia|Taylor Swift|pp|She has saved my life. = U mening hayotimni saqlab qoldi.|fate=taqdir;save=qutqarmoq;heart=yurak;grave=qabr;tower=minora;fire=olov;land=quruqlik, yer;sea=dengiz;sky=osmon;melancholy=mahzunlik"]].map(l=>l.map(x=>{const[id,t,by,g,p,w]=x.split("|");return{id,t,by,g,p:p.split(" = "),w:w.split(";").map(y=>{const i=y.indexOf("=");return[y.slice(0,i),y.slice(i+1)]})}}));
const ALL=S.flat(),KEY=s=>"s"+s.id;let cur=null,dir="en|uz";
const STEPS=["Gapning fe'lini toping: nima bo'lyapti?","Egani toping: kim yoki nima? U o'zbekchada gap boshida turadi.","Zamonni aniqlang: -ed, will, -ing, have.","So'zlarni joylang: inglizchada ega + fe'l + qolgani, o'zbekchada fe'l oxirida keladi.","So'zma-so'z emas, ma'nosini yozing. Qo'shiqda ko'chma ma'no ko'p."];
const steps=`<div class="card"><ol style="padding-left:20px;display:grid;gap:8px">${STEPS.map(x=>`<li>${x}</li>`).join("")}</ol></div>`;
function songs(){
  cur=null;const n=ALL.filter(s=>done[KEY(s)]).length;let k=0;
  show(`<h1>Qo'shiqlar</h1><p class="sub">50 ta qo'shiq, osondan qiyinga. ${n} / 50 tasining testi yechildi.</p><div class="two"><button class="btn alt" data-tr>🌐 Tarjimon</button><button class="btn alt" data-how>Qanday tarjima qilinadi?</button></div>`+
  S.map((l,i)=>`<h2>${LV[i]}</h2><div class="grid">${l.map(s=>`<button class="item" data-song="${k}"><span class="th"><img src="https://i.ytimg.com/vi/${s.id}/hqdefault.jpg" alt="" loading="lazy"><span class="lv">${++k}</span>${done[KEY(s)]?'<span class="seen">✓</span>':""}</span><span class="name" lang="en">${esc(s.t)}</span><span class="meta">${esc(s.by)}</span></button>`).join("")}</div>`).join(""),false)}
function song(i){
  const s=ALL[i],g=G[s.g];cur=s;
  show(`<button class="back" data-back>← Orqaga</button><iframe class="video" src="https://www.youtube.com/embed/${s.id}?playsinline=1&rel=0" title="${esc(s.t)}" referrerpolicy="strict-origin-when-cross-origin" allow="autoplay; encrypted-media; fullscreen; picture-in-picture" allowfullscreen></iframe>
  <h1 lang="en">${esc(s.t)}</h1><p class="meta">${esc(s.by)}. Video: Cakes &amp; Eclairs</p><p style="margin:10px 0">1-marta shunchaki tinglang. 2-marta so'zlarni kuzating. 3-marta birga kuylang.</p>
  <button class="btn alt" data-link="https://www.youtube.com/watch?v=${s.id}">YouTube'da ochish</button>
  <h2>Lug'at: 10 ta kalit so'z</h2><div class="card">${s.w.map(row).join("")}</div><button class="btn" data-scards>Kartochka bilan yodlash</button>
  <h2>Grammatika: ${esc(g[0])}</h2><div class="card"><p>${esc(g[1])}</p><p style="margin-top:10px"><b lang="en">${esc(g[2])}</b><br><span class="meta">${esc(g[3])}</span></p></div>
  <h2>Tarjima mashqi</h2><div class="card"><p class="meta">Avval o'zingiz tarjima qiling:</p><b lang="en">${esc(s.p[0])}</b><button class="btn alt" id="ans">Javobni ko'rish</button></div>
  <h2>Tushunmagan joyingiz bormi?</h2>${box()}
  <h2>Test</h2><div id="quiz"></div>`,true);
  $("#ans").onclick=e=>{e.target.outerHTML=`<p style="margin-top:10px">✓ ${esc(s.p[1])}</p>`};wire();
  const sh=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
  quiz(sh(s.w).slice(0,6).map(w=>{const o=sh([w[1],...sh(s.w.filter(x=>x[1]!==w[1])).slice(0,2).map(x=>x[1])]);return[w[0],o,o.indexOf(w[1])]}),KEY(s))}
const box=()=>`<div class="card"><div class="chips" style="margin-top:0"><button class="chip" data-dir="en|uz">Inglizcha → o'zbekcha</button><button class="chip" data-dir="uz|en">O'zbekcha → inglizcha</button></div><textarea id="tx" rows="3" maxlength="450" placeholder="Gap yoki so'z yozing" aria-label="Tarjima uchun matn" style="width:100%;font:inherit;color:inherit;background:var(--bg);border:1px solid var(--line);border-radius:12px;padding:10px 14px"></textarea><button class="btn" id="go">Tarjima qilish</button><p id="out" role="status" style="font-size:19px;font-weight:700"></p><button class="btn alt" id="goo">Google Tarjimon'da ochish</button><p class="meta">Matn MyMemory xizmatiga yuboriladi. Ismingiz yoki shaxsiy ma'lumot yozmang. Avtomatik tarjimada xato bo'lishi mumkin.</p></div>`;
function wire(){
  const paint=()=>document.querySelectorAll("[data-dir]").forEach(b=>b.classList.toggle("on",b.dataset.dir===dir));paint();
  document.querySelectorAll("[data-dir]").forEach(b=>b.onclick=()=>{dir=b.dataset.dir;paint()});
  const out=$("#out"),tx=$("#tx");
  $("#goo").onclick=()=>{const[a,b]=dir.split("|"),u=`https://translate.google.com/?sl=${a}&tl=${b}&op=translate&text=${encodeURIComponent(tx.value.trim())}`;tg?tg.openLink(u):window.open(u,"_blank","noopener")};
  $("#go").onclick=async()=>{const q=tx.value.trim();if(!q){out.textContent="Avval matn yozing.";return}
    out.textContent="Tarjima qilinmoqda…";
    const hit=dir==="en|uz"&&[...Object.values(WORDS).flat(),...ALL.flatMap(s=>s.w)].find(w=>w[0].toLowerCase()===q.toLowerCase());
    if(hit){out.textContent=hit[1];return}
    try{const r=await fetch("https://api.mymemory.translated.net/get?q="+encodeURIComponent(q)+"&langpair="+encodeURIComponent(dir)),j=await r.json();
      if(+j.responseStatus!==200||!j.responseData.translatedText)throw 0;out.textContent=j.responseData.translatedText}
    catch(e){out.textContent="Hozir tarjima qilib bo'lmadi (kunlik limit yoki internet). Pastdagi Google Tarjimon tugmasini bosing."}}}
const b=document.createElement("button");b.dataset.tab="songs";b.innerHTML="<i>🎵</i>Qo'shiq";document.querySelector('nav [data-tab="podkast"]').before(b);
const st=document.createElement("style");st.textContent="nav button{min-width:0;font-size:12px}";document.head.append(st);
let tmp="";const clear=()=>{if(tmp){delete WORDS[tmp];topic=Object.keys(WORDS)[0];tmp=""}};
const oh=home;home=()=>{clear();tab==="songs"?songs():oh()};
document.addEventListener("click",e=>{const x=e.target.closest("button");if(!x)return;const d=x.dataset;
  if(d.song)song(+d.song);else if("scards" in d){tmp=topic="🎵 "+cur.t;WORDS[tmp]=cur.w;cards()}
  else if("tr" in d){show(`<button class="back" data-back>← Orqaga</button><h1>Onlayn tarjimon</h1><p class="sub">Avval o'zingiz urinib ko'ring, keyin solishtiring.</p>${box()}`,true);wire()}
  else if("how" in d)show(`<button class="back" data-back>← Orqaga</button><h1>Qanday tarjima qilinadi?</h1><p class="sub">Har bir gapda shu 5 qadamni bajaring.</p>${steps}<h2>Misol</h2><div class="card"><b lang="en">I will wait for you at the station.</b><p style="margin-top:8px">Fe'l: wait, kutmoq. Ega: I, men. Zamon: will, kelajak. Tartib: men + seni + bekatda + kutaman.</p><p style="margin-top:8px"><b>Men seni bekatda kutaman.</b></p></div><h2>Grammatika kalitlari</h2>${Object.values(G).map(g=>`<div class="card"><b>${esc(g[0])}</b><p style="margin:6px 0">${esc(g[1])}</p><span lang="en">${esc(g[2])}</span><br><span class="meta">${esc(g[3])}</span></div>`).join("")}`,true)});
})();
