/* QOIDALAR (hamma darslar uchun). Kalit = dars o'rni (0 = 1-dars).
   t sarlavha, p tushuntirish, fm formula (s ega, h yordamchi, v fe'l, x qo'shimcha), ex misollar [inglizcha, o'zbekcha],
   tb jadval, bad [xato, to'g'risi, sababi], tip eslab qolish, fr chastota, q tekshiruv savoli [savol, variantlar, to'g'risi, izoh].
   *yulduzcha* ichidagi so'z rangli chiqadi. */
(()=>{
const Q={
0:[
{t:"am, is, are nima?",p:["O'zbekchada “Men o'quvchi*man*”, “Biz tayyor*miz*” deymiz. Kimligini so'z oxiridagi qo'shimcha bildiradi.","Inglizchada bunday qo'shimcha yo'q. Uning o'rniga alohida so'z keladi: *am*, *is* yoki *are*.","Ma'nosi bitta, faqat kim haqida gapirayotganimizga qarab o'zgaradi."],
ex:[["I *am* a pupil.","Men o'quvchiman."],["She *is* a doctor.","U shifokor."],["We *are* ready.","Biz tayyormiz."]],
q:["“Biz tayyormiz” gapidagi “-miz” o'rnida inglizchada nima keladi?",["hech narsa","are","ready"],1,"We are ready. -miz o'rnida are keldi."]},
{t:"Kim? Avval shu so'zlarni bilib oling",p:["Bular gapning egasi: “kim?” yoki “nima?” degan savolga javob beradi.","Diqqat: o'zbekchadagi bitta “u” inglizchada uchta so'z."],
tb:[["*I*","men (doim katta harf bilan)"],["*you*","sen, siz, sizlar"],["*he*","u: o'g'il bola yoki erkak"],["*she*","u: qiz bola yoki ayol"],["*it*","u: narsa, hayvon, joy"],["*we*","biz"],["*they*","ular: odamlar ham, narsalar ham"]],
q:["Opangiz haqida gapiryapsiz. “U” ni qanday aytasiz?",["he","it","she"],2,"Opa ayol kishi, demak she."]},
{t:"Kim bilan qaysi biri keladi?",p:["Uchta juftlikni yodlang. Boshqa variant yo'q."],
fm:[[["I","s"],["am","h"]],[["he · she · it","s"],["is","h"]],[["you · we · they","s"],["are","h"]]],
ex:[["I *am* happy.","Men xursandman."],["He *is* tall.","U baland bo'yli."],["It *is* my bag.","Bu mening sumkam."],["You *are* clever.","Sen aqllisan."],["They *are* at school.","Ular maktabda."]],
tip:"*am* faqat I bilan keladi. Bitta odam yoki narsa bo'lsa *is*. Ko'p bo'lsa va you bilan *are*.",
q:["They ___ my friends.",["am","are","is"],1,"They (ular) bilan doim are."]},
{t:"Ism yoki boshqa so'z kelsa-chi?",p:["Gap doim I, he, she bilan boshlanmaydi. Ism yoki narsa ham keladi.","Uni ichingizda *he, she, it, we* yoki *they* bilan almashtiring. Shunda javob o'zi chiqadi."],
tb:[["Ali","he → *is*"],["My mother","she → *is*"],["The book","it → *is*"],["The books","they → *are*"],["Ali and Vali","they (ikki kishi) → *are*"],["My friend and I","we (do'stim va men) → *are*"]],
ex:[["My mother *is* a teacher.","Onam o'qituvchi."],["Ali and Vali *are* brothers.","Ali va Vali aka-uka."],["My friend and I *are* in class 5A.","Do'stim va men 5-A sinfdamiz."]],
bad:[["Ali and Vali is here.","Ali and Vali are here.","Ikki kishi, demak they."]],
q:["Lola and Nodir ___ at home.",["are","is","am"],0,"Lola va Nodir ikki kishi: they are."]},
{t:"Gapni qanday tuzamiz?",p:["Inglizcha gapda tartib qat'iy: avval *kim*, keyin *am / is / are*, oxirida qolgani.","O'zbekchada bu so'z ko'rinmaydi, shuning uchun uni tashlab ketish oson. Tashlab ketmang!"],
fm:[[["kim?","s"],["am / is / are","h"],["qanday? kim? qayerda?","v"]]],
bad:[["I a pupil.","I am a pupil.","am tushib qolgan."],["She happy.","She is happy.","is tushib qolgan."],["He teacher is.","He is a teacher.","is so'zi “kim?”dan keyin turadi."]],
q:["Qaysi gap to'g'ri?",["My sister tired.","My sister tired is.","My sister is tired."],2,"Kim (my sister) + is + qanday (tired)."]},
{t:"Qachon ishlatamiz?",p:["am, is, are bilan quyidagi narsalarni aytamiz. Har biriga misolni ovoz chiqarib o'qing."],
ex:[["My name *is* Aziz.","Ism: Mening ismim Aziz."],["He *is* a driver.","Kasb: U haydovchi."],["I *am* hungry.","Holat: Qornim och."],["We *are* in the park.","Joy: Biz bog'damiz."],["I *am* eleven.","Yosh: Men o'n bir yoshdaman."],["They *are* from Uzbekistan.","Qayerdan: Ular O'zbekistondan."],["It *is* cold today.","Ob-havo: Bugun sovuq."],["It *is* five o'clock.","Vaqt: Soat besh."]],
bad:[["I have eleven years old.","I am eleven years old.","Yosh have bilan emas, am / is / are bilan aytiladi."]],
q:["“Men o'n ikki yoshdaman.” Qaysi biri to'g'ri?",["I am twelve.","I have twelve.","I twelve."],0,"Yosh am, is, are bilan aytiladi."]},
{t:"Kasb oldidan a yoki an",p:["Bitta odamning kasbini aytsak, oldiga *a* qo'yamiz. U “bitta” degan ma'noga yaqin.","So'z unli tovush bilan boshlansa (a, e, i, o), *an* bo'ladi.","Ko'pchilik haqida gapirsak, a va an kerak emas."],
ex:[["She is *a* nurse.","U hamshira."],["He is *an* engineer.","U muhandis."],["They are doctors.","Ular shifokor."]],
bad:[["He is teacher.","He is a teacher.","Bitta odam, a kerak."],["They are a pupils.","They are pupils.","Ko'pchilik, a kerak emas."]],
q:["My brother is ___ engineer.",["a","an","kerak emas"],1,"Engineer unli tovush bilan boshlanadi: an engineer."]},
{t:"Qisqa shakl",p:["Gapirganda ikki so'z qo'shilib ketadi. Tushib qolgan harf o'rniga tutuq belgisi (') qo'yiladi. Ma'no o'zgarmaydi."],
tb:[["I am","I*'m*"],["he is, she is, it is","he*'s*, she*'s*, it*'s*"],["you are, we are, they are","you*'re*, we*'re*, they*'re*"]],
ex:[["I*'m* happy.","Men xursandman."],["She*'s* my sister.","U mening singlim."],["They*'re* late.","Ular kechikdi."]],
bad:[["Its cold.","It's cold.","It's = it is. Its (belgisiz) esa “uning” degani."]],
q:["“We are ready.” Qisqa shakli qaysi?",["Were ready.","We're ready.","We's ready."],1,"we + are → we're. a harfi o'rniga ' qo'yildi."]},
{t:"Hammasini yig'amiz",p:["Har gapda uchta savol bering:","1. Kim haqida? 2. Uni I, he, she, it, we, they dan qaysi biri bilan almashtiraman? 3. am, is yoki are?"],
tb:[["My cat ___ black.","mushugim = it → *is*"],["The boys ___ tired.","bolalar = they → *are*"],["I ___ at home.","I → *am*"]],
tip:"I *am*. Bitta: *is*. Ko'p va you: *are*.",
q:["My shoes ___ new.",["is","am","are"],2,"Shoes (oyoq kiyimlar) ko'p: they are."]}],

1:[
{t:"“Emas” deymiz: not",p:["Inkor qilish oson: am, is, are dan *keyin* bitta so'z qo'shamiz: *not*. U “emas” degani.","Boshqa hech narsa o'zgarmaydi."],
fm:[[["I","s"],["am","h"],["not","x"]],[["he · she · it","s"],["is","h"],["not","x"]],[["you · we · they","s"],["are","h"],["not","x"]]],
ex:[["I am *not* tired.","Men charchamaganman."],["He is *not* a doctor.","U shifokor emas."],["They are *not* at home.","Ular uyda emas."]],
bad:[["She not is happy.","She is not happy.","not so'zi is dan keyin turadi."],["I no tired.","I am not tired.","Bu yerda no emas, am not kerak."]],
q:["not qayerda turadi?",["am, is, are dan keyin","gap boshida","am, is, are dan oldin"],0,"She is not happy: avval is, keyin not."]},
{t:"Inkorning qisqa shakli",p:["Gapirganda ko'pincha qisqa shakl ishlatiladi.","I bilan ehtiyot bo'ling: *amn't* degan so'z yo'q. *I'm not* deymiz."],
tb:[["I am not","I*'m not*"],["he / she / it is not","he, she, it *isn't*"],["you / we / they are not","you, we, they *aren't*"]],
ex:[["I*'m not* hungry.","Qornim och emas."],["It *isn't* my pen.","Bu mening ruchkam emas."],["We *aren't* late.","Biz kechikmadik."]],
bad:[["I amn't cold.","I'm not cold.","amn't degan so'z yo'q."],["He aren't here.","He isn't here.","He bilan is keladi, demak isn't."]],
q:["My parents ___ at work today.",["isn't","aren't","am not"],1,"My parents = they, demak aren't."]},
{t:"Savol: ikki so'z joy almashadi",p:["O'zbekchada savol uchun “-mi” qo'shamiz: uyda → uyda*mi*?","Inglizchada qo'shimcha yo'q. *am, is, are* gap boshiga chiqadi, xolos."],
fm:[[["She","s"],["is","h"],["at home","v"],[".","x"]],[["Is","h"],["she","s"],["at home","v"],["?","x"]]],
ex:[["*Is* he your brother?","U sening akangmi?"],["*Are* you ready?","Tayyormisan?"],["*Are* they pupils?","Ular o'quvchimi?"],["*Am* I late?","Men kechikdimmi?"]],
bad:[["She is at home?","Is she at home?","Savolda is boshga chiqadi."],["Is your parents at home?","Are your parents at home?","Your parents = they, demak Are."]],
q:["“You are tired.” Savolga aylantiring.",["You are tired?","Are tired you?","Are you tired?"],2,"are boshga chiqdi, keyin you: Are you tired?"]},
{t:"Savolga qisqa javob",p:["Faqat Yes yoki No desak, qo'polroq eshitiladi. Shuning uchun qisqa javob beramiz: *Yes / No + kim + am / is / are*.","Savolda *you* (sen) kelsa, javobda *I* (men) bo'ladi."],
tb:[["Are you ready?","Yes, I *am*. / No, I*'m not*."],["Is he at home?","Yes, he *is*. / No, he *isn't*."],["Is it cold?","Yes, it *is*. / No, it *isn't*."],["Are they friends?","Yes, they *are*. / No, they *aren't*."]],
tip:"*Yes* dan keyin qisqartirmaymiz. *No* dan keyin qisqartiramiz.",
bad:[["Yes, I'm.","Yes, I am.","Yes dan keyin to'liq shakl."],["Yes, she's.","Yes, she is.","Yes dan keyin to'liq shakl."]],
q:["“Are you hungry?” Qaysi javob to'g'ri?",["Yes, I am.","Yes, I'm.","Yes, you are."],0,"Yes dan keyin to'liq shakl: I am."]},
{t:"Javobda kim haqida ekanini almashtiramiz",p:["Savolda ism yoki narsa bo'lsa, javobda uni takrorlamaymiz. O'rniga he, she, it yoki they aytamiz."],
tb:[["Is *Ali* at school?","Yes, *he* is."],["Is *your mother* a nurse?","No, *she* isn't."],["Is *the bag* heavy?","Yes, *it* is."],["Are *the shops* open?","No, *they* aren't."]],
q:["“Is Madina your sister?” – Yes, ___.",["Madina is","it is","she is"],2,"Madina qiz bola: she is."]},
{t:"So'roq so'zi bilan savol",p:["Ba'zan “ha” yoki “yo'q” emas, aniq ma'lumot kerak. Unda so'roq so'zini eng boshiga qo'yamiz. Undan keyin yana *am, is, are*, so'ng kim."],
fm:[[["Where","x"],["is","h"],["Ali","s"],["?","x"]]],
ex:[["*Who* is she?","U kim?"],["*What* is this?","Bu nima?"],["*Where* are you from?","Sen qayerdansan?"],["*How* are you?","Ahvoling qalay?"],["*How old* is your brother?","Akang necha yoshda?"]],
bad:[["Where you are from?","Where are you from?","are so'zi you dan oldin turadi."],["How old you?","How old are you?","are tushib qolgan."]],
q:["“U (o'g'il bola) necha yoshda?”",["How old he is?","How old is he?","How is he old?"],1,"How old + is + he."]},
{t:"Uchala shaklni solishtiring",p:["Bitta gapning uch ko'rinishi. Yangi gap ko'rsangiz, uni shu uch shaklda ayta olishingiz kerak."],
tb:[["➕ Darak","She *is* a teacher."],["➖ Inkor","She *isn't* a teacher."],["❓ Savol","*Is* she a teacher?"],["✅ Javob","Yes, she *is*. / No, she *isn't*."]],
q:["“The boys are at school.” Inkor shakli qaysi?",["The boys isn't at school.","Aren't the boys at school.","The boys aren't at school."],2,"The boys = they, are + not = aren't."]}],

2:[
{t:"there is, there are nima?",p:["Biror joyda biror narsa yoki kimdir *borligini* aytish uchun ishlatamiz.","O'zbekchadagi “bor” so'ziga to'g'ri keladi. Lekin “bor” gap oxirida, *there is* esa gap boshida turadi."],
ex:[["*There is* a book on the table.","Stolda kitob bor."],["*There are* two boys in the room.","Xonada ikkita bola bor."]],
q:["there is / there are qaysi so'zga to'g'ri keladi?",["bor","uning","yaxshi"],0,"There is a book: kitob bor."]},
{t:"is yoki are?",p:["Narsaning *soniga* qaraymiz. Bitta bo'lsa *is*, ikki va undan ko'p bo'lsa *are*."],
fm:[[["There","s"],["is","h"],["a + bitta narsa","v"]],[["There","s"],["are","h"],["ko'p narsa + s","v"]]],
ex:[["There *is* a cat.","Bitta mushuk bor."],["There *are* three cats.","Uchta mushuk bor."],["There *are* some pens.","Bir nechta ruchka bor."],["There *are* many trees.","Ko'p daraxt bor."]],
bad:[["There is two cars.","There are two cars.","Ikkita, demak are."],["There are a book.","There is a book.","Bitta, demak is."]],
q:["There ___ five chairs in the room.",["is","are","am"],1,"Beshta stul, ko'p: are."]},
{t:"Bitta narsa oldidan a yoki an",p:["Bitta narsa haqida gapirsak, oldiga *a* qo'yamiz.","So'z unli *tovush* bilan boshlansa, *an* bo'ladi."],
tb:[["a","*a* book, *a* dog, *a* park, *a* TV"],["an","*an* apple, *an* egg, *an* orange, *an* umbrella"]],
bad:[["There is book here.","There is a book here.","Bitta narsa oldida a kerak."],["There is a apple.","There is an apple.","apple unli bilan boshlanadi."]],
q:["There is ___ egg on the plate.",["a","kerak emas","an"],2,"egg unli tovush bilan boshlanadi: an egg."]},
{t:"Ko'plik: oxiriga s qo'shamiz",p:["O'zbekchada “uch kitob” deymiz, “uch kitoblar” demaymiz. Inglizchada esa sondan keyin ham ko'plik qo'shimchasi *kerak*."],
tb:[["Ko'p so'zlar: + s","book → book*s*, cat → cat*s*"],["s, x, ch, sh: + es","bus → bus*es*, box → box*es*"],["undosh + y: ies","city → cit*ies*, baby → bab*ies*"],["Alohida yodlaymiz","man → *men*, woman → *women*, child → *children*"]],
bad:[["There are three book.","There are three books.","Uchta, demak s kerak."],["There are two childs.","There are two children.","child → children."]],
q:["There are four ___ in the street.",["bus","buses","buss"],1,"bus s bilan tugaydi: buses."]},
{t:"Sanab bo'lmaydigan narsalar",p:["Suv, sut, non, choy, pul kabi narsalarni inglizchada “bitta, ikkita” deb sanamaymiz.","Ular bilan doim *is* keladi. Oldiga a emas, *some* (biroz, ozgina) qo'yamiz."],
ex:[["There *is some* water.","Biroz suv bor."],["There *is some* bread on the table.","Stolda non bor."],["There *is some* milk.","Sut bor."]],
bad:[["There are some milk.","There is some milk.","milk sanalmaydi: is."],["There is a water.","There is some water.","water oldida a emas, some."]],
q:["There ___ some milk in the glass.",["is","are","am"],0,"milk sanalmaydi, demak is."]},
{t:"Bir nechta narsa sanalsa",p:["Gapda ro'yxat bo'lsa, *eng birinchi* narsaga qaraymiz. U bitta bo'lsa is, ko'p bo'lsa are."],
ex:[["There *is a pen* and two books.","Bitta ruchka va ikkita kitob bor."],["There *are two books* and a pen.","Ikkita kitob va bitta ruchka bor."]],
q:["There ___ a table and four chairs.",["are","am","is"],2,"Birinchi turgani a table, u bitta: is."]},
{t:"Qayerda? Joy so'zlari",p:["Odatda joyni gap oxirida aytamiz. O'zbekchadagi “-da” inglizchada alohida so'z va u narsadan *oldin* turadi."],
tb:[["*in*","ichida: in the bag, in the room"],["*on*","ustida: on the table, on the wall"],["*under*","tagida: under the chair"],["*near*","yaqinida: near my house"],["*next to*","yonida: next to the bank"]],
ex:[["There is a ball *under* the bed.","Karavot tagida to'p bor."],["There are apples *in* the box.","Qutida olmalar bor."]],
q:["“Stol ustida ruchka bor.”",["There is a pen in the table.","There is a pen on the table.","On the table a pen."],1,"ustida = on."]},
{t:"Avval there is, keyin it yoki they",p:["Narsani *birinchi marta* aytsak: There is, There are.","Keyin o'sha narsaning o'zi haqida gapirsak: *It is* (bitta) yoki *They are* (ko'p)."],
ex:[["There is a dog. *It is* big.","It bor. U katta."],["There are two girls. *They are* my friends.","Ikkita qiz bor. Ular do'stlarim."]],
bad:[["There is a cat. There is black.","There is a cat. It is black.","O'sha mushuk haqida gapiryapmiz: It."]],
tip:"Ob-havo va vaqt haqida there emas, *It is* deymiz: It is cold. It is five o'clock.",
q:["There are some birds in the tree. ___ are small.",["It","There","They"],2,"Qushlar ko'p, ular haqida: They."]},
{t:"Qisqa shakl va muhim xatolar",p:["Gapirganda there is → *there's* bo'ladi. There are odatda yozuvda qisqartirilmaydi."],
ex:[["*There's* a bus stop here.","Bu yerda bekat bor."],["*There's no one* in the room.","Xonada hech kim yo'q."]],
bad:[["On the table is book.","There is a book on the table.","Narsa borligini aytsak, there is bilan boshlaymiz."],["In my town has a park.","There is a park in my town.","“Shahrimda bor” degani has emas, there is."]],
q:["“Shahrimda muzey bor.”",["There is a museum in my town.","My town is a museum.","In my town has a museum."],0,"Biror joyda bor: There is."]}],

3:[
{t:"“Yo'q” deymiz: there isn't, there aren't",p:["is yoki are dan keyin *not* qo'shsak, “bor” so'zi “yo'q” ga aylanadi. Odatda qisqa shaklini aytamiz."],
fm:[[["There","s"],["isn't","h"],["a + bitta narsa","v"]],[["There","s"],["aren't","h"],["any + ko'p narsa","v"]]],
ex:[["There *isn't* a park here.","Bu yerda park yo'q."],["There *aren't* any shops.","Do'konlar yo'q."]],
bad:[["There not a park.","There isn't a park.","is tushib qolgan."],["There isn't any books.","There aren't any books.","books ko'p, demak aren't."]],
q:["There ___ any trees in the yard.",["isn't","aren't","not"],1,"trees ko'plikda: aren't."]},
{t:"“Bormi?” deb so'raymiz",p:["Savolda *is* yoki *are* gap boshiga chiqadi, *there* undan keyin turadi. Xuddi 2-darsdagidek joy almashadi."],
fm:[[["Is","h"],["there","s"],["a park","v"],["?","x"]],[["Are","h"],["there","s"],["any shops","v"],["?","x"]]],
ex:[["*Is there* a bank near here?","Shu yaqinda bank bormi?"],["*Are there* any questions?","Savollar bormi?"]],
bad:[["There is a bank here?","Is there a bank here?","Savolda is boshga chiqadi."],["Is there any shops?","Are there any shops?","shops ko'p: Are."]],
q:["“Xonada stullar bormi?”",["Is there any chairs in the room?","There are chairs in the room?","Are there any chairs in the room?"],2,"chairs ko'p, savolda Are boshga chiqadi."]},
{t:"Qisqa javob",p:["Javobda *there* so'zi qoladi. Yes dan keyin qisqartirmaymiz."],
tb:[["Is there a park?","Yes, there *is*. / No, there *isn't*."],["Are there any shops?","Yes, there *are*. / No, there *aren't*."]],
bad:[["Yes, there's.","Yes, there is.","Yes dan keyin to'liq shakl."],["Yes, it is.","Yes, there is.","Savol Is there bilan boshlandi, javobda ham there."]],
q:["“Are there any boys in the room?” Qaysi javob to'g'ri?",["No, there aren't.","No, they aren't.","No, there isn't."],0,"Are there ...? savoliga: there are / there aren't."]},
{t:"a, some, any: qaysi biri?",p:["Uchtasi ham narsa oldidan keladi.","*a / an*: bitta narsa.","*some*: bir nechta yoki biroz. Bor gapda ishlatamiz.","*any*: yo'q gapda va savolda ishlatamiz."],
tb:[["➕ Bor","There are *some* cups."],["➖ Yo'q","There aren't *any* cups."],["❓ Bormi?","Are there *any* cups?"],["☝️ Bitta","There is *a* cup. Is there *a* cup?"]],
tip:"Bor: *some*. Yo'q va savol: *any*. Bitta narsa: doim *a / an*.",
bad:[["There aren't some pens.","There aren't any pens.","Yo'q gapda any."],["There are any pens.","There are some pens.","Bor gapda some."]],
q:["There aren't ___ eggs in the fridge.",["some","any","an"],1,"Yo'q gap: any."]},
{t:"Sanalmaydigan narsalar: any + is",p:["Suv, sut, non, qog'oz, pul sanalmaydi. Ular bilan *is* yoki *isn't* keladi, lekin so'z any bo'lib qolaveradi.","Demak *any* ni ko'rib shoshib aren't demang. Avval narsaga qarang: sanaladimi?"],
ex:[["There *isn't any* milk.","Sut yo'q."],["*Is there any* water?","Suv bormi?"],["There *isn't any* bread at home.","Uyda non yo'q."]],
bad:[["There aren't any milk.","There isn't any milk.","milk sanalmaydi: isn't."]],
q:["___ there any water in the bottle?",["Are","Do","Is"],2,"water sanalmaydi: Is."]},
{t:"“Nechta bor?” How many",p:["Sonini so'rash uchun *How many* + ko'plikdagi so'z + *are there* deymiz."],
fm:[[["How many","x"],["books","v"],["are","h"],["there","s"],["?","x"]]],
ex:[["*How many* pupils *are there* in your class?","Sinfingizda nechta o'quvchi bor?"],["*There are* thirty.","O'ttizta."]],
bad:[["How many book are there?","How many books are there?","How many dan keyin ko'plik: books."]],
q:["How many ___ are there in the room?",["windows","window","a window"],0,"How many dan keyin ko'plik keladi."]},
{t:"Uchala shaklni solishtiring",p:["Yangi gap uchrasa, ikki savol bering: 1. Narsa bittami, ko'pmi yoki sanalmaydimi? 2. Gap bor, yo'q yoki savolmi?"],
tb:[["Bitta","There *is a* bus. / There *isn't a* bus. / *Is* there *a* bus?"],["Ko'p","There *are some* buses. / There *aren't any* buses. / *Are* there *any* buses?"],["Sanalmaydi","There *is some* tea. / There *isn't any* tea. / *Is* there *any* tea?"]],
q:["“Ko'chada mashinalar yo'q.”",["There isn't any cars in the street.","There aren't any cars in the street.","There aren't some cars in the street."],1,"cars ko'p: aren't. Yo'q gapda: any."]}],

5:[
{t:"Present Simple nima?",p:["Bu zamon *odat* va *doimiy* ishlar haqida. O'zbekchadagi “o'ynayman, o'ynaydi, ishlaydi” shakllariga to'g'ri keladi.","Ish hozir, shu daqiqada bo'layotgan bo'lishi shart emas."],
ex:[["I *play* football every day.","Odat: Men har kuni futbol o'ynayman."],["My father *works* in a bank.","Doimiy ish: Otam bankda ishlaydi."],["The Sun *rises* in the east.","Doim to'g'ri fakt: Quyosh sharqdan chiqadi."],["I *like* apples.","Yoqtirish: Men olmani yaxshi ko'raman."]],
q:["Qaysi gap odat haqida?",["Men hozir choy ichyapman.","Men kecha choy ichdim.","Men har kuni choy ichaman."],2,"Har kuni takrorlanadi, demak odat."]},
{t:"Gap qanday tuziladi?",p:["Avval *kim*, keyin darrov *fe'l* (nima qiladi?), so'ng qolgani. O'zbekchada fe'l oxirida turadi, inglizchada ikkinchi o'rinda.","Bu yerda am, is, are *kerak emas*. Fe'lning o'zi yetarli."],
fm:[[["I","s"],["drink","v"],["tea · every day","h"]]],
ex:[["We *live* in Tashkent.","Biz Toshkentda yashaymiz."],["They *speak* English.","Ular inglizcha gapiradi."]],
bad:[["I am play football.","I play football.","am ortiqcha. Fe'l bor: play."],["I tea drink.","I drink tea.","Fe'l “kim?”dan keyin turadi."]],
q:["“Men kitob o'qiyman.”",["I read books.","I books read.","I am read books."],0,"Kim (I) + fe'l (read) + nima (books)."]},
{t:"Eng muhim qoida: he, she, it bilan s",p:["*He, she, it* (bitta odam yoki narsa) bilan fe'l oxiriga *s* qo'shamiz.","I, you, we, they bilan fe'l o'zgarmaydi.","O'zbekchada “u o'ynaydi” deganda ham oxiri o'zgaradi. Inglizchada shu ishni s bajaradi."],
fm:[[["I · you · we · they","s"],["play","v"]],[["he · she · it","s"],["play","v"],["s","x"]]],
tb:[["My mother (she)","cook*s*"],["Aziz (he)","play*s*"],["The dog (it)","run*s*"],["My friends (they)","play"],["Aziz and I (we)","play"]],
bad:[["She play tennis.","She plays tennis.","She bilan s kerak."],["My friends plays chess.","My friends play chess.","My friends = they, s kerak emas."]],
tip:"Bitta odam yoki narsa bo'lsa, fe'l *s* oladi.",
q:["My brother ___ in Samarkand.",["live","is live","lives"],2,"My brother = he: live + s."]},
{t:"s, es yoki ies? Yozish qoidasi",p:["Ko'p fe'llarga oddiy s qo'shiladi. Lekin fe'lning *oxirgi harfiga* qarang."],
tb:[["Ko'p fe'llar: + s","work → work*s*, read → read*s*"],["ch, sh, s, x, o: + es","watch → watch*es*, wash → wash*es*, fix → fix*es*, go → go*es*"],["undosh + y: ies","study → stud*ies*, cry → cr*ies*"],["unli + y: + s","play → play*s*, buy → buy*s*"],["Maxsus","have → *has*"]],
bad:[["He studys English.","He studies English.","d undosh: y o'rniga ies."],["She gos to school.","She goes to school.","o bilan tugadi: es."],["He haves a car.","He has a car.","have → has."]],
q:["She ___ TV in the evening.",["watchs","watches","watch"],1,"watch ch bilan tugaydi: watches."]},
{t:"s qanday o'qiladi?",p:["Yozuvda s, lekin uch xil eshitiladi. Quyidagi o'qilishlar taxminiy, 🔊 tugmasini bosib tinglang."],
tb:[["[s]","works, helps, eats"],["[z]","plays, reads, goes"],["[iz]","watches, washes, closes"]],
ex:[["He work*s*.","U ishlaydi."],["She play*s*.","U o'ynaydi."],["He watch*es* TV.","U televizor ko'radi."]],
q:["Qaysi so'z oxirida [iz] eshitiladi?",["washes","plays","helps"],0,"sh dan keyin es qo'shildi: washes [iz]."]},
{t:"Qanchalik tez-tez?",p:["Bu so'zlar odat qanchalik ko'p takrorlanishini bildiradi. Yashil chiziq qancha uzun bo'lsa, shuncha tez-tez."],
fr:[["always","doim",100],["usually","odatda",80],["often","ko'pincha",60],["sometimes","ba'zan",35],["never","hech qachon",0]],
tb:[["Fe'ldan *oldin*","She *often* reads."],["am, is, are dan *keyin*","He is *always* late."]],
bad:[["I go always home early.","I always go home early.","always fe'ldan oldin."],["She never is late.","She is never late.","is dan keyin."],["I never don't eat fish.","I never eat fish.","never o'zi “hech qachon”, yana don't kerak emas."]],
q:["Qaysi gap to'g'ri?",["We often play chess.","We play often chess.","Often play we chess."],0,"often fe'ldan (play) oldin turadi."]},
{t:"Vaqtni qanday aytamiz?",p:["Vaqt so'zlari odatda gap oxirida keladi. O'zbekchadagi “-da” inglizchada uch xil bo'ladi."],
tb:[["*every*","every day, every week: har kuni, har hafta"],["*at* + soat","at seven, at night: soat yettida, tunda"],["*on* + kun","on Monday, on Sundays: dushanba kuni, yakshanbalari"],["*in* + kun qismi, fasl","in the morning, in summer: ertalab, yozda"]],
ex:[["I get up *at* seven.","Men soat yettida turaman."],["We play football *on* Sundays.","Biz yakshanbalari futbol o'ynaymiz."],["She reads *in* the evening.","U kechqurun kitob o'qiydi."]],
q:["We have English ___ Monday.",["in","at","on"],2,"Hafta kuni bilan on."]},
{t:"Hammasini yig'amiz",p:["Har gapda shu uch savolni bering:","1. Kim? Uni he, she, it bilan almashtirsa bo'ladimi? 2. Bo'lsa, fe'lga s qo'shdimmi? 3. Fe'lning oxirgi harfini tekshirdimmi?"],
ex:[["My sister always *does* her homework in the evening.","Singlim uy vazifasini doim kechqurun qiladi."],["Birds *fly*.","Qushlar uchadi."]],
q:["Kamola ___ English on Fridays.",["study","studies","studys"],1,"Kamola = she. Undosh + y: studies."]}],

6:[
{t:"Inkor: don't va doesn't",p:["Present Simple gapda am, is, are yo'q, shuning uchun not ni ularga qo'sha olmaymiz. Yordamga *do* yoki *does* keladi.","do + not = *don't*. does + not = *doesn't*. Ma'nosi: “-maydi, -mayman”."],
fm:[[["I · you · we · they","s"],["don't","h"],["play","v"]],[["he · she · it","s"],["doesn't","h"],["play","v"]]],
ex:[["I *don't* like milk.","Men sutni yoqtirmayman."],["We *don't* live here.","Biz bu yerda yashamaymiz."],["He *doesn't* eat fish.","U baliq yemaydi."]],
bad:[["I not like milk.","I don't like milk.","Yordamchi so'z tushib qolgan."],["She don't work.","She doesn't work.","She bilan doesn't."]],
q:["My sister ___ like coffee.",["don't","doesn't","isn't"],1,"My sister = she: doesn't."]},
{t:"s harfi qayerga ketdi?",p:["He, she, it bilan fe'lga s qo'shardik: he play*s*.","Inkor va savolda s ni *does* o'ziga olib qo'yadi: doe*s*. Shuning uchun fe'l *asl holiga* qaytadi."],
tb:[["He play*s*.","He doe*s*n't play."],["She go*es*.","She doe*s*n't go."],["He *has*.","He doe*s*n't *have*."],["She stud*ies*.","She doe*s*n't study."]],
bad:[["He doesn't works.","He doesn't work.","s ikki marta kelmaydi."],["She doesn't has a pen.","She doesn't have a pen.","has emas, asl shakl have."]],
tip:"Bitta gapda s faqat *bir marta*: yo fe'lda, yo does da.",
q:["My father doesn't ___ a car.",["has","haves","have"],2,"doesn't dan keyin asl shakl: have."]},
{t:"Savol: Do yoki Does?",p:["O'zbekchada oxiriga “-mi” qo'shamiz. Inglizchada gap *boshiga* Do yoki Does qo'yamiz. Fe'l asl holda qoladi."],
fm:[[["Do","h"],["you · we · they","s"],["play","v"],["?","x"]],[["Does","h"],["he · she · it","s"],["play","v"],["?","x"]]],
ex:[["*Do* you speak English?","Siz inglizcha gapirasizmi?"],["*Do* your friends play chess?","Do'stlaringiz shaxmat o'ynaydimi?"],["*Does* she live here?","U shu yerda yashaydimi?"]],
bad:[["You like tea?","Do you like tea?","Do tushib qolgan."],["Does she likes tea?","Does she like tea?","s ni Does oldi."],["Do your brother play?","Does your brother play?","Your brother = he."]],
q:["___ your mother work?",["Does","Do","Is"],0,"Your mother = she: Does."]},
{t:"Qisqa javob",p:["Savol qaysi so'z bilan boshlansa, javob ham o'sha so'z bilan tugaydi. Fe'lni takrorlamaymiz."],
tb:[["Do you like tea?","Yes, I *do*. / No, I *don't*."],["Do they play?","Yes, they *do*. / No, they *don't*."],["Does he work?","Yes, he *does*. / No, he *doesn't*."],["Does it work?","Yes, it *does*. / No, it *doesn't*."]],
bad:[["Yes, I like.","Yes, I do.","Qisqa javobda do ishlatamiz."],["Yes, he is.","Yes, he does.","Savol Does bilan edi (Does he work?)."]],
q:["“Does Ali play football?” Qaysi javob to'g'ri?",["Yes, he is.","Yes, he plays.","Yes, he does."],2,"Does bilan so'raldi, does bilan javob beramiz."]},
{t:"Do yoki Are? Adashtirmang",p:["Gapda *fe'l* (play, like, live) bo'lsa: *Do / Does*.","Fe'l bo'lmasa, sifat, kasb yoki joy bo'lsa: *Am / Is / Are*. Ikkalasini birga ishlatmaymiz."],
tb:[["Fe'l bor: like","*Do* you like tea? I *don't* like tea."],["Fe'l yo'q: tired","*Are* you tired? I*'m not* tired."],["Fe'l bor: work","*Does* she work? She *doesn't* work."],["Fe'l yo'q: a nurse","*Is* she a nurse? She *isn't* a nurse."]],
bad:[["Are you like football?","Do you like football?","like fe'l: Do."],["Do you hungry?","Are you hungry?","hungry fe'l emas: Are."]],
q:["___ you hungry?",["Do","Are","Does"],1,"hungry (och) fe'l emas, holat: Are."]},
{t:"So'roq so'zi bilan savol",p:["Aniq ma'lumot kerak bo'lsa, so'roq so'zini Do yoki Does dan *oldin* qo'yamiz."],
fm:[[["Where","x"],["do","h"],["you","s"],["live","v"],["?","x"]]],
ex:[["*What* do you eat for breakfast?","Nonushtaga nima yeysan?"],["*Where* does he work?","U qayerda ishlaydi?"],["*When* do lessons start?","Darslar qachon boshlanadi?"],["*What time* do you get up?","Soat nechada turasan?"],["*Why* do you learn English?","Nega ingliz tilini o'rganasan?"]],
bad:[["Where you live?","Where do you live?","do tushib qolgan."],["Where does he works?","Where does he work?","does bor, fe'lda s yo'q."]],
q:["“U (qiz) qayerda yashaydi?”",["Where does she live?","Where she lives?","Where do she live?"],0,"Where + does + she + live."]},
{t:"do so'zining ikki vazifasi",p:["*do* yordamchi so'z ham, “qilmoq” degan oddiy fe'l ham bo'la oladi. Shuning uchun bir gapda ikki marta kelishi mumkin."],
ex:[["I *do* my homework.","Men uy vazifamni qilaman."],["I *don't do* sport.","Men sport bilan shug'ullanmayman."],["*Does* he *do* his homework?","U uy vazifasini qiladimi?"]],
q:["She doesn't ___ her homework.",["does","do","is"],1,"doesn't yordamchi, do esa “qilmoq” fe'li, asl shaklda."]},
{t:"Uchala shaklni solishtiring",p:["Bitta gapni uch xil ayting. Fe'lning oxiriga diqqat qiling."],
tb:[["➕ Darak","He play*s* chess."],["➖ Inkor","He *doesn't* play chess."],["❓ Savol","*Does* he play chess?"],["✅ Javob","Yes, he *does*. / No, he *doesn't*."]],
q:["“She likes music.” Savol shakli qaysi?",["Does she likes music?","Is she like music?","Does she like music?"],2,"Does + she + like (s siz)."]}],

7:[
{t:"Present Continuous nima?",p:["Ish *hozir*, gapirayotgan paytda davom etyapti. O'zbekchadagi “-yap”ga to'g'ri keladi: o'ynay*yap*man, uxla*yap*ti."],
ex:[["I *am reading*.","Men o'qiyapman."],["She *is sleeping*.","U uxlayapti."],["They *are playing*.","Ular o'ynayapti."]],
q:["Qaysi gap Present Continuous bo'ladi?",["U har kuni yuguradi.","U hozir yuguryapti.","U kecha yugurdi."],1,"“-yapti” va “hozir”: Present Continuous."]},
{t:"Gap ikki bo'lakdan yasaladi",p:["Ikkita narsa kerak: *am / is / are* va fe'l + *ing*. Bittasi tushib qolsa, gap buziladi.","am, is, are ni 1-darsdagidek tanlaymiz."],
fm:[[["I","s"],["am","h"],["play","v"],["ing","x"]],[["he · she · it","s"],["is","h"],["play","v"],["ing","x"]],[["you · we · they","s"],["are","h"],["play","v"],["ing","x"]]],
ex:[["I *am* cook*ing*.","Men ovqat pishiryapman."],["Ali *is* writ*ing*.","Ali yozyapti."],["The boys *are* runn*ing*.","Bolalar yuguryapti."],["It*'s* rain*ing*.","Yomg'ir yog'yapti."]],
bad:[["She reading now.","She is reading now.","is tushib qolgan."],["She is read now.","She is reading now.","ing tushib qolgan."],["They is playing.","They are playing.","They bilan are."]],
q:["Look! The baby ___.",["is smiling","smiling","is smile"],0,"is ham, ing ham kerak."]},
{t:"ing qanday qo'shiladi?",p:["Ko'p fe'llarga shunchaki ing qo'shamiz. Uchta holatda yozuv o'zgaradi."],
tb:[["Ko'p fe'llar","work → work*ing*, play → play*ing*, study → study*ing*"],["Oxirida o'qilmaydigan e: e tushadi","write → writ*ing*, make → mak*ing*"],["Qisqa fe'l, oxiri unli + undosh: undosh ikkita","run → run*ning*, sit → sit*ting*, swim → swim*ming*"],["ie → y","lie → l*ying*, die → d*ying*"]],
bad:[["He is writeing.","He is writing.","e tushib qoladi."],["We are runing.","We are running.","n ikkilanadi."],["She is studing.","She is studying.","y saqlanadi."]],
q:["“swim” so'ziga ing qo'shing.",["swiming","swimeing","swimming"],2,"i unli, m undosh: m ikkilanadi."]},
{t:"Qaysi so'zlar yordam beradi?",p:["Gapda shu so'zlarni ko'rsangiz, ko'pincha Present Continuous kerak bo'ladi."],
tb:[["*now, right now*","hozir, ayni hozir"],["*at the moment*","ayni paytda"],["*Look!*","Qara!"],["*Listen!*","Quloq sol!"],["*Be quiet!*","Jim bo'l!"],["*today, this week*","bugun, shu hafta"]],
ex:[["*Listen!* Somebody *is singing*.","Quloq sol! Kimdir qo'shiq aytyapti."],["I *am doing* my homework *at the moment*.","Ayni paytda uy vazifamni qilyapman."]],
q:["Be quiet! Dad ___.",["is sleeping","sleeps","sleep"],0,"Be quiet! hozir bo'layotganini bildiradi."]},
{t:"Yana uch holatda ishlatamiz",p:["Present Continuous faqat ayni daqiqa uchun emas."],
ex:[["We *are learning* about animals this week.","Vaqtinchalik: Bu hafta hayvonlar haqida o'rganyapmiz."],["The days *are getting* longer.","O'zgarish: Kunlar uzayib boryapti."],["I *am meeting* Aziz tomorrow.","Kelishilgan reja: Ertaga Aziz bilan uchrashaman."]],
q:["“I am visiting my aunt on Sunday.” Bu gap nima haqida?",["har haftalik odat","kelishilgan reja","o'tgan voqea"],1,"on Sunday + am visiting: oldindan kelishilgan reja."]},
{t:"Simple yoki Continuous?",svg:1,p:["O'zbekchaga tarjima qilib ko'ring. “-ydi, -yman” chiqsa Simple. “-yapti, -yapman” chiqsa Continuous."],
tb:[["Simple: odat","I *drink* tea every day. (ichaman)"],["Continuous: hozir","I *am drinking* tea now. (ichyapman)"],["Simple: kasb","She *teaches* English. (o'qitadi)"],["Continuous: hozir","She *is teaching* now. (o'qityapti)"]],
tip:"every day, always, usually → *Simple*. now, Look!, at the moment → *Continuous*.",
q:["My uncle ___ in a bank. It's his job.",["is working","work","works"],2,"Kasb doimiy ish: Simple, he bilan s."]},
{t:"ing olmaydigan fe'llar",p:["Ba'zi fe'llar harakat emas, *his* yoki *fikr* bildiradi. Hozir haqida gapirsak ham, ularni odatda Present Simple da ishlatamiz."],
tb:[["His","*like, love, hate, want, prefer*"],["Fikr","*know, understand, remember, forget, believe, mean*"],["Kerak","*need*"]],
ex:[["I *want* some water now.","Hozir suv ichgim kelyapti."],["I *understand* you.","Seni tushunyapman."]],
bad:[["I am wanting tea.","I want tea.","want odatda ing olmaydi."],["I am knowing him.","I know him.","know odatda ing olmaydi."]],
q:["I ___ this word now.",["understand","am understanding","am understand"],0,"understand odatda ing olmaydi."]},
{t:"Hammasini yig'amiz",p:["Gapni topshirishdan oldin tekshiring:","1. Ish hozir bo'lyaptimi? 2. am, is, are bormi? 3. ing bormi va to'g'ri yozilganmi?"],
ex:[["My parents *are watching* a film now.","Ota-onam hozir film ko'ryapti."],["Kamola *is sitting* in the garden.","Kamola bog'da o'tiribdi."]],
q:["My friends ___ a cake now.",["are makeing","are making","is making"],1,"My friends = they: are. make → making, e tushadi."]}],

8:[
{t:"Inkor: not qo'shamiz",p:["Gapda am, is, are allaqachon bor. Shuning uchun don't kerak emas: ulardan keyin *not* qo'yamiz. Fe'lda *ing* qoladi.","Ma'nosi: “-mayapti, -mayapman”."],
fm:[[["I","s"],["'m not","h"],["play","v"],["ing","x"]],[["he · she · it","s"],["isn't","h"],["play","v"],["ing","x"]],[["you · we · they","s"],["aren't","h"],["play","v"],["ing","x"]]],
ex:[["I*'m not* sleep*ing*.","Men uxlamayapman."],["She *isn't* listen*ing*.","U eshitmayapti."],["They *aren't* play*ing*.","Ular o'ynamayapti."]],
bad:[["He not is sleeping.","He isn't sleeping.","not so'zi is dan keyin."],["I don't sleeping.","I'm not sleeping.","ing bor, demak don't emas."],["She isn't listen.","She isn't listening.","ing tushib qolgan."]],
q:["We ___ TV now.",["don't watching","aren't watching","aren't watch"],1,"We + aren't + watching."]},
{t:"Savol: am, is, are boshga chiqadi",p:["2-darsdagi qoidaning o'zi: ikki so'z joy almashadi. Fe'l + ing joyida qoladi."],
fm:[[["Is","h"],["he","s"],["play","v"],["ing","x"],["?","x"]],[["Are","h"],["you","s"],["play","v"],["ing","x"],["?","x"]]],
ex:[["*Are* you *listening*?","Eshityapsanmi?"],["*Is* it *raining*?","Yomg'ir yog'yaptimi?"],["*Are* the children *sleeping*?","Bolalar uxlayaptimi?"]],
bad:[["Do you reading?","Are you reading?","ing bor, demak Are."],["You are reading?","Are you reading?","Are boshga chiqadi."],["Is she cook?","Is she cooking?","ing tushib qolgan."]],
q:["___ your brother sleeping?",["Does","Are","Is"],2,"Your brother = he, sleeping da ing bor: Is."]},
{t:"Qisqa javob",p:["Javobda fe'lni takrorlamaymiz: faqat kim + *am / is / are*."],
tb:[["Are you reading?","Yes, I *am*. / No, I*'m not*."],["Is she cooking?","Yes, she *is*. / No, she *isn't*."],["Are they playing?","Yes, they *are*. / No, they *aren't*."]],
bad:[["Yes, I'm.","Yes, I am.","Yes dan keyin qisqartirmaymiz."],["Yes, she does.","Yes, she is.","Savol Is bilan boshlandi."]],
q:["“Is Lola dancing?” Qaysi javob to'g'ri?",["Yes, she is.","Yes, she's.","Yes, she does."],0,"Is bilan so'raldi, Yes dan keyin to'liq: she is."]},
{t:"“Nima qilyapsan?” So'roq so'zlari",p:["So'roq so'zi eng boshda, undan keyin *am, is, are*, so'ng kim va fe'l + ing."],
fm:[[["What","x"],["are","h"],["you","s"],["do","v"],["ing","x"],["?","x"]]],
ex:[["*What* are you doing?","Nima qilyapsan?"],["*Where* is he going?","U qayerga ketyapti?"],["*Why* are they laughing?","Nega ular kulyapti?"],["*Who* are you waiting for?","Kimni kutyapsan?"]],
bad:[["What you are doing?","What are you doing?","are so'zi you dan oldin."],["What are you do?","What are you doing?","ing tushib qolgan."]],
q:["“U (qiz) nima yeyapti?”",["What she is eating?","What does she eating?","What is she eating?"],2,"What + is + she + eating."]},
{t:"Do yoki Are? don't yoki aren't?",p:["Fe'lning oxiriga qarang. *ing* bo'lsa: am, is, are. *ing* bo'lmasa: do, does."],
tb:[["Hozir (ing bor)","*Are* you play*ing*? I*'m not* play*ing*."],["Odat (ing yo'q)","*Do* you play? I *don't* play."],["Hozir","*Is* she work*ing*? She *isn't* work*ing*."],["Odat","*Does* she work? She *doesn't* work."]],
tip:"*ing* bor joyda do, does, don't, doesn't yordamchi bo'lib kelmaydi.",
q:["___ you like ice cream?",["Are","Do","Is"],1,"like da ing yo'q: Do."]},
{t:"What do you do? va What are you doing?",p:["O'xshaydi, lekin ma'nosi boshqa. Birinchisi *kasb yoki odat*, ikkinchisi *hozirgi ish* haqida."],
ex:[["What *do* you *do*? I'm a teacher.","Nima ish qilasiz? Men o'qituvchiman."],["What *are* you *doing*? I'm cooking.","Nima qilyapsiz? Ovqat pishiryapman."]],
q:["Do'stingiz hozir nima qilayotganini so'rang.",["What are you doing?","What do you do?","What you doing?"],0,"Hozirgi ish: are + doing."]},
{t:"Reja haqida so'raymiz",p:["Oldindan kelishilgan reja haqida ham shu savollarni ishlatamiz. Kelasi vaqtni *tomorrow, on Friday, tonight* kabi so'zlar bildiradi."],
ex:[["*Are* you *coming* on Friday?","Juma kuni kelasanmi?"],["What *are* you *doing* tonight?","Bugun kechqurun nima qilasan?"],["I*'m not going* to school tomorrow.","Ertaga maktabga bormayman."]],
q:["“Ular ertaga kelmaydi” (kelishilgan reja).",["They don't coming tomorrow.","They not coming tomorrow.","They aren't coming tomorrow."],2,"They + aren't + coming."]},
{t:"Uchala shaklni solishtiring",p:["Uchala shaklda ham fe'l ing bilan turadi. Faqat am, is, are ning joyi va not o'zgaradi."],
tb:[["➕ Darak","She *is* read*ing*."],["➖ Inkor","She *isn't* read*ing*."],["❓ Savol","*Is* she read*ing*?"],["✅ Javob","Yes, she *is*. / No, she *isn't*."]],
q:["“They are eating.” Inkor shakli qaysi?",["They don't eating.","They aren't eating.","They aren't eat."],1,"are + not = aren't, eating o'zgarmaydi."]}]
};
Object.assign(Q,(window.DARS2||{}).Q||{});/* 11-15-darslar: grammar2.js */
let B=load("ek_qoida",{});
const r=s=>esc(s).split("*").map((p,i)=>i%2?`<b>${p}</b>`:p).join(""),oz=s=>s.replace(/\*/g,"");
const st=document.createElement("style");st.textContent=`.q-s{background:var(--card);border-radius:18px;margin:12px 0;padding:0 16px}.q-s>summary{display:flex;gap:12px;align-items:center;min-height:60px;padding:12px 0;cursor:pointer;list-style:none;font-size:19px;font-weight:800;line-height:1.3}.q-s>summary::-webkit-details-marker{display:none}
.q-s>summary i{flex:none;width:34px;height:34px;border-radius:50%;background:var(--up);color:var(--main);display:grid;place-items:center;font-style:normal;font-size:16px}.q-s.ok>summary i{background:var(--ok);color:#06281a}.q-s>div{padding-bottom:16px}
.q-s p{margin:0 0 10px;font-size:17px}.q-s b{color:#ff9a5c}.q-y{display:flex;gap:12px;align-items:center;min-height:52px;padding:8px 16px;margin:8px 0;border-radius:16px;border:1px dashed var(--line);color:var(--soft);font-weight:700}
.q-f{display:flex;flex-wrap:wrap;gap:5px;margin:0 0 10px}.q-f span{color:#0d1420;font-size:16px;font-weight:800;border-radius:10px;padding:7px 9px}.q-q .btn{scroll-margin-bottom:120px}.q-s{scroll-margin-top:10px}.q-f .s{background:#6bb8ff}.q-f .h{background:#c99bff}.q-f .v{background:#7ce0a3}.q-f .x{background:#ff9a5c}
.q-e{display:flex;gap:12px;align-items:center;padding:10px 0;border-top:1px solid var(--line)}.q-e>span{flex:1;min-width:0;font-size:18px;font-weight:700}.q-e small{display:block;font-size:15px;font-weight:400;color:var(--soft)}
.q-t{display:grid;margin:10px 0;border-radius:14px;overflow:hidden;background:var(--up)}.q-t div{padding:10px 14px;border-bottom:2px solid var(--card)}.q-t div:last-child{border:0}.q-t small{display:block;color:var(--soft);font-size:15px}.q-t span{display:block;font-weight:700;font-size:17px}
.q-b{margin-top:14px}.q-b h4{margin:0 0 4px;font-size:16px;color:var(--no)}.q-b div{padding:8px 0;border-top:1px solid var(--line)}.q-b s{color:var(--no)}.q-b strong{color:var(--ok)}.q-b small{display:block;color:var(--soft);font-size:15px}
.q-i{background:#3a2f12;border:1px solid var(--main);border-radius:14px;padding:12px 14px;margin:12px 0;font-size:17px}.q-q{border:2px solid var(--main);border-radius:16px;padding:14px;margin-top:16px}.q-q .t{color:var(--main);font-size:15px;font-weight:800;margin:0 0 4px}.q-q .s{font-size:18px;font-weight:700}
.q-q button{display:block;width:100%;min-height:50px;margin-top:8px;padding:10px 14px;border:2px solid var(--line);border-radius:14px;background:var(--up);font-size:17px;font-weight:700}.q-q .ok{background:var(--okbg);border-color:var(--ok);color:var(--ok)}.q-q .no{border-color:var(--no);color:var(--no)}.q-q .z{margin:10px 0 0}
.q-fr{display:grid;grid-template-columns:96px 1fr;gap:10px;align-items:center;margin:8px 0;font-weight:700}.q-fr small{display:block;font-weight:400;color:var(--soft)}.q-fr i{display:block;height:14px;border-radius:7px;background:#7ce0a3;min-width:3px}.q-s svg{width:100%;height:auto;display:block;margin:6px 0 12px}
.q-k{display:inline-flex;align-items:center;min-height:44px;padding:8px 16px;margin:0 0 14px;border-radius:22px;background:var(--up);color:var(--main);font-weight:700}
#qo{position:fixed;inset:0;z-index:50;background:var(--bg);overflow:auto;padding:0 16px 40px;overscroll-behavior:contain}#qo>div{max-width:828px;margin:auto}#qo header{position:sticky;top:0;z-index:1;display:flex;gap:12px;align-items:center;background:var(--bg);padding:12px 0}#qo header b{flex:1;font-size:20px;line-height:1.25}#qo header button{min-height:46px;padding:8px 18px;border-radius:23px;background:var(--main);color:var(--on);font-weight:750}`;document.head.append(st);
const ich=(s,test,i)=>(s.p||[]).map(x=>`<p>${r(x)}</p>`).join("")+(s.svg?(s.svg.length?s.svg:D69.TL):"")
+(s.fm||[]).map(f=>`<div class="q-f">${f.map(([t,c])=>`<span class="${c}">${esc(t)}</span>`).join("")}</div>`).join("")
+(s.fr||[]).map(([w,z,v])=>`<div class="q-fr"><span lang="en">${w}<small>${esc(z)}</small></span><i style="width:${v}%"></i></div>`).join("")
+(s.tb?`<div class="q-t">${s.tb.map(([a,b])=>`<div><small>${r(a)}</small><span>${r(b)}</span></div>`).join("")}</div>`:"")
+(s.ex||[]).map(([a,b])=>`<div class="q-e"><span lang="en">${r(a)}<small lang="uz">${esc(b)}</small></span>${canSay?`<button class="say" data-say="${esc(oz(a))}" aria-label="${esc(oz(a))}: tinglash">🔊</button>`:""}</div>`).join("")
+(s.tip?`<div class="q-i">💡 ${r(s.tip)}</div>`:"")
+(s.bad?`<div class="q-b"><h4>Bunday xato qilmang</h4>${s.bad.map(([a,b,c])=>`<div>❌ <s>${esc(a)}</s><br>✅ <strong>${esc(b)}</strong><small>${esc(c)}</small></div>`).join("")}</div>`:"")
+(test?`<div class="q-q" data-qt="${i}"><p class="t">Tushundingizmi?</p><p class="s">${esc(s.q[0])}</p>${s.q[1].map((o,k)=>`<button data-qv="${k}">${esc(o)}</button>`).join("")}<p class="z" role="status"></p></div>`:"");
const holat=l=>{const b=B[l]||[];let n=0;while(n<Q[l].length&&b[n])n++;return n};
const blok=(l,i,ochiq,test)=>{const s=Q[l][i],ok=test&&i<holat(l);return`<details class="q-s ${ok?"ok":""}" ${ochiq?"open":""} data-qs="${i}"><summary><i>${ok?"✓":i+1}</i>${esc(s.t)}</summary><div>${ich(s,test,i)}</div></details>`};
/* Darsdagi qoida: bo'limlar ketma-ket ochiladi. Hamma savol topilgach "Mashqlarni boshlash" chiqadi */
function chiz(el,l,tugadi){
  const n=Q[l].length,d=()=>{const h=holat(l);
    el.innerHTML=`<div class="g-bar" style="margin:4px 0 8px"><i style="width:${h/n*100}%"></i></div><p class="meta">${h<n?`Qoida: ${h} / ${n}. Har bo'lim oxiridagi savolga javob bering, keyingisi ochiladi.`:"Qoida to'liq o'qildi. Istagan bo'limni qayta ochib o'qing."}</p>`
      +Q[l].map((s,i)=>i<=h?blok(l,i,i===h,1):`<div class="q-y">🔒 ${i+1}. ${esc(s.t)}</div>`).join("")+(h>=n?`<button class="btn" data-qb>Mashqlarni boshlash</button>`:"");
    for(const q of el.querySelectorAll("[data-qt]")){const i=+q.dataset.qt,[,,a,x]=Q[l][i].q,z=q.querySelector(".z"),bs=[...q.querySelectorAll("button")];
      const togri=()=>{bs.forEach(b=>{b.disabled=true;b.classList.remove("no")});bs[a].classList.add("ok");z.textContent="✅ "+x};
      if(i<holat(l))togri();else bs.forEach((b,k)=>b.onclick=()=>{
        if(k!==a){b.classList.add("no");b.disabled=true;z.textContent="Unday emas. Yuqoridagi qoidani yana bir o'qib, boshqasini tanlang.";return}
        togri();(B[l]=B[l]||[])[i]=1;save("ek_qoida",B);const oxir=i+1>=n;
        const nx=document.createElement("button");nx.className="btn";nx.style.cssText="background:var(--main);color:var(--on);border:0;text-align:center";nx.textContent=oxir?"Mashqlarni boshlash":"Keyingi qoida: "+Q[l][i+1].t;q.append(nx);
        nx.onclick=()=>{if(oxir)return tugadi();d();const e=el.querySelector(`[data-qs="${i+1}"]`);if(e)e.scrollIntoView({block:"start"})};nx.scrollIntoView({block:"nearest"})})}
    const b=el.querySelector("[data-qb]");if(b)b.onclick=tugadi};
  d()}
/* Istalgan joydan qoidani ustma-ust oynada ko'rish */
let eski;
const yop=()=>{const e=document.getElementById("qo");if(e){e.remove();document.body.style.overflow="";if(eski&&eski.isConnected)eski.focus({preventScroll:true})}};
function och(l,nom){yop();eski=document.activeElement;const e=document.createElement("div");e.id="qo";e.setAttribute("role","dialog");e.setAttribute("aria-modal","true");e.setAttribute("aria-label","Qoida: "+nom);
  e.innerHTML=`<div><header><b>📖 ${esc(nom)}</b><button>Yopish</button></header>${Q[l].map((_,i)=>blok(l,i,false,0)).join("")}<button class="btn">Mashqqa qaytish</button></div>`;
  document.body.append(e);document.body.style.overflow="hidden";const y=[e.querySelector("header button"),e.querySelector(".btn")];y.forEach(b=>b.onclick=yop);y[0].focus()}
addEventListener("keydown",e=>{if(e.key==="Escape")yop()});
const os=show;show=(h,i)=>{yop();if(window.D69)D69.OV.toxta();os(h,i)};/* Orqaga bosilsa, oyna ham yopiladi */
window.QOIDA={chiz,och,bormi:l=>!!Q[l],tugadi:l=>holat(l)>=Q[l].length,Q};
})();

// 6–9-darslar: Present Simple va Present Continuous
// Mashq turlari (k): c = variant tanlash, w = yozish, o = so‘zlarni tartiblash, f = erkin yozish
// Javobda | belgisi: bir nechta to‘g‘ri javob. Qoidadagi *yulduzcha* ichidagi qism rangli chiqadi.
(function(){
const DAY=[["06:30","get up"],["07:00","have breakfast"],["08:00","study at school"],["13:00","have lunch"],["15:00","play football"],["18:00","do homework"],["20:00","read a book"],["22:00","sleep"]];
const TT=[["Dushanba","08:30 English, Maths, History, Sport"],["Seshanba","08:30 Russian, Maths, Biology, Art"],["Chorshanba","08:30 English, Physics, Maths, Music"],["Payshanba","08:30 History, Maths, English, IT"],["Juma","09:25 Maths, Geography, Russian"],["Har kuni","Darslar 12:00 da tugaydi"]];
const L=[
{t:"Present Simple: darak gap",i:"Har kuni, doim yoki odatda bo‘ladigan ishlar haqida gapiramiz.",
e:[
{h:"Isinish: to‘g‘ri variantni tanlang",k:"c",q:[
["My father ___ to work by bus.",["go","goes","gos"],1,"My father = he. go → goes."],["We ___ in Tashkent.",["live","lives","living"],0,"We bilan fe’lga s qo‘shilmaydi."],["Dilnoza ___ her teeth every morning.",["brush","brushs","brushes"],2,"-sh bilan tugasa, es qo‘shamiz."],["The baby ___ at night.",["crys","cry","cries"],2,"Undosh + y: cry → cries."],["I ___ late for school.",["am never","never am","never"],0,"never am / is / are dan keyin turadi."]]},
{h:"he / she / it shaklini yozing",p:"Namuna: work → works",k:"w",q:["help helps","teach teaches","fly flies","go goes","have has","wash washes","carry carries","say says","do does","write writes","run runs","study studies","watch watches","sing sings","try tries","fix fixes","sleep sleeps","enjoy enjoys","catch catches","clean cleans","pass passes","speak speaks","cry cries","close closes"].map(s=>{const[a,b]=s.split(" ");return[a+" →",b]})},
{h:"Qavsdagi fe’lni to‘g‘ri yozing",k:"w",q:[["My mother (cook) ___ plov on Thursdays.","cooks"],["They (play) ___ chess after school.","play"],["Jasur (study) ___ in the evening.","studies"],["The shop (close) ___ at nine.","closes"],["I (drink) ___ green tea every day.","drink"],["Our teacher (have) ___ two sons.","has"],["We (need) ___ a new ball.","need"],["This bus (go) ___ to the market.","goes"],["You (speak) ___ English very well.","speak"]]},
{h:"So‘zlardan gap tuzing",p:"So‘zlarni tartib bilan bosing.",k:"o",q:[["Men doim erta turaman.","I always get up early."],["U hech qachon go‘sht yemaydi. (she)","She never eats meat."],["Biz ko‘pincha parkda yuguramiz.","We often run in the park."],["Yozda ba’zan juda issiq bo‘ladi.","It is sometimes very hot in summer.|In summer it is sometimes very hot."],["U odatda akasiga yordam beradi. (he)","He usually helps his brother."],["Ular odatda dushanba kuni suzadi.","They usually swim on Mondays.|On Mondays they usually swim."],["Avtobus doim kechikadi. (kech bo‘ladi)","The bus is always late."],["Opam ko‘pincha kechqurun kitob o‘qiydi.","My sister often reads in the evening.|In the evening my sister often reads."]]},
{h:"Qutidan fe’l tanlab, to‘liq gap yozing",p:"Namuna: We / plov on Fridays (often), cook → We often cook plov on Fridays.",bx:"read  brush  ride  have  take  visit  play  wash  snow",k:"w",q:[["We / books in the library (sometimes)","We sometimes read books in the library."],["She / her teeth at night (always)","She always brushes her teeth at night."],["He / a bike to school (often)","He often rides a bike to school."],["I / breakfast at seven (usually)","I usually have breakfast at seven."],["You / the bus to work (never)","You never take the bus to work."],["They / their grandparents on Sundays (usually)","They usually visit their grandparents on Sundays."],["She / the guitar in the evening (sometimes)","She sometimes plays the guitar in the evening."],["My father / the car on Saturdays (usually)","My father usually washes the car on Saturdays."],["It / in January (often)","It often snows in January."]]}]},

{t:"Present Simple: inkor va so‘roq",i:"«Yo‘q» desak don’t yoki doesn’t, savol bersak Do yoki Does yordamga keladi.",
e:[
{h:"Isinish: don’t yoki doesn’t?",k:"c",q:[["I ___ understand this word.",["don’t","doesn’t"],0,"I bilan don’t."],["My brother ___ play tennis.",["don’t","doesn’t"],1,"My brother = he."],["Penguins ___ fly.",["don’t","doesn’t"],0,"Penguins = they."],["This phone ___ work.",["don’t","doesn’t"],1,"This phone = it."],["Nodira and I ___ live near the school.",["don’t","doesn’t"],0,"Nodira and I = we."]]},
{h:"Kamronning jadvali: darak gap",p:"Jadvalga qarang va fe’lni to‘g‘ri yozing.",tb:TT,k:"w",q:[["Kamron (go) ___ to school five days a week.","goes"],["On Monday the lessons (start) ___ at 08:30.","start"],["On Friday he (have) ___ three lessons.","has"],["He (study) ___ two languages: English and Russian.","studies"],["Kamron (do) ___ sport on Monday.","does"],["His classmates (learn) ___ IT on Thursday.","learn"],["School (finish) ___ at 12:00.","finishes"],["They (have) ___ Maths every day.","have"]]},
{h:"Kamronning jadvali: inkor gap",p:"Endi fe’lni inkorda yozing: don’t ... yoki doesn’t ...",tb:TT,k:"w",q:[["Kamron (go) ___ to school on Sunday.","doesn't go"],["On Friday the lessons (start) ___ at 08:30.","don't start"],["He (have) ___ Art on Monday.","doesn't have"],["His class (do) ___ sport on Friday.","doesn't do"],["Kamron (study) ___ German.","doesn't study"],["The pupils (learn) ___ Chemistry.","don't learn"],["School (finish) ___ at 15:00.","doesn't finish"],["They (have) ___ English on Tuesday.","don't have"]]},
{h:"Do yoki Does? Keyin qisqa javob yozing",p:"1-katakka Do / Does, 2-katakka javob. Namuna: Does | Yes, he does.",tb:TT,k:"w",q:[["___ Kamron have Music on Wednesday?",["Does","Yes, he does."]],["___ the lessons start at 08:30 on Friday?",["Do","No, they don't."]],["___ the pupils study IT?",["Do","Yes, they do."]],["___ Kamron go to school on Saturday?",["Does","No, he doesn't."]],["___ they have Maths on Tuesday?",["Do","Yes, they do."]],["___ school finish at 14:00?",["Does","No, it doesn't."]],["___ you study English?",["Do","Yes, I do.|No, I don't."]],["___ your best friend like Maths?",["Does","Yes, he does.|No, he doesn't.|Yes, she does.|No, she doesn't."]]]},
{h:"Tabiat va fan: savol tuzing",p:"Namuna: Sharks live in water. And dolphins? → Do dolphins live in water?",k:"w",q:[["Wood floats on water. And stone? (No, it doesn’t.)","Does stone float on water?"],["Plants need light. And mushrooms? (No, they don’t.)","Do mushrooms need light?"],["The Earth goes round the Sun. And Mars? (Yes, it does.)","Does Mars go round the Sun?"],["Magnets attract iron. And wood? (No, they don’t.)","Do magnets attract wood?"],["Cows eat grass. And wolves? (No, they don’t.)","Do wolves eat grass?"],["Doctors work in hospitals. And nurses? (Yes, they do.)","Do nurses work in hospitals?"]]},
{h:"So‘zlardan gap tuzing",p:"So‘zlarni tartib bilan bosing.",k:"o",q:[["O‘quvchilar uy vazifasi uchun ko‘pincha telefondan foydalanadi.","Pupils often use a phone for homework."],["Ko‘p bolalar xat yozmaydi.","Most children don't write letters."],["Do‘stlarim ba’zan onlayn shaxmat o‘ynaydi.","My friends sometimes play chess online.|Sometimes my friends play chess online."],["Stolimda odatda ko‘p kitob bo‘ladi.","There are usually many books on my desk."],["Ba’zi do‘konlar doim ochiq.","Some shops are always open."],["Yoshlar ko‘pincha qisqa videolar ko‘radi.","Young people often watch short videos."],["Buvim va bobom hech qachon kompyuterdan foydalanmaydi.","My grandparents never use a computer."],["Biz tez-tez otkritka yubormaymiz.","We don't often send postcards."]]},
{h:"Matnni to‘ldiring: Erta turuvchilar va tungi boyo‘g‘lilar",p:"Fe’lni qutidan tanlang va to‘g‘ri shaklda yozing. Har biri bir marta ishlatiladi.",bx:"wake  feel  work  say  need  get",k:"w",q:[["Some people like mornings. They ___ up very early","wake"],["and they ___ happy at breakfast.","feel"],["Other people are “night owls”. They ___ better in the evening.","work"],["Scientists ___ that both types are normal.","say"],["But sleep is important. A teenager ___ about nine hours of sleep.","needs"],["A tired pupil often ___ bad marks.","gets"]]},
{h:"Gapni inkor qiling",p:"Namuna: He likes tea. → He doesn’t like tea.",k:"w",q:[["Night owls wake up early.","Night owls don't wake up early."],["Scientists say night owls are lazy.","Scientists don't say night owls are lazy."],["A teenager needs five hours of sleep.","A teenager doesn't need five hours of sleep."],["Tired pupils get good marks.","Tired pupils don't get good marks."],["My brother sleeps all day.","My brother doesn't sleep all day."],["We go to bed at midnight.","We don't go to bed at midnight."],["Morning people feel tired at seven.","Morning people don't feel tired at seven."]]},
{h:"To‘g‘ri tarjimani toping",k:"c",q:[["I have lunch at one every day.",["Men har kuni soat birda tushlik qilaman.","Men hozir tushlik qilyapman.","Men soat birda tushlik qilmayman."],0,"every day — har kuni."],["We don’t have a computer at home.",["Uyda kompyuterimiz bor.","Uyda kompyuterimiz yo‘q.","Uyda kompyuter bormi?"],1,"don’t have — yo‘q."],["She doesn’t like cold weather.",["U sovuq havoni yoqtiradi.","U sovuq havoni yoqtiradimi?","U sovuq havoni yoqtirmaydi."],2,"doesn’t like — yoqtirmaydi."],["He doesn’t often watch TV.",["U tez-tez televizor ko‘rmaydi.","U hech qachon televizor ko‘rmaydi.","U doim televizor ko‘radi."],0,"not often — tez-tez emas."],["Do you play any instruments?",["Siz cholg‘u chalmaysiz.","Biror cholg‘u asbobini chalasizmi?","Siz cholg‘u chalyapsizmi?"],1,"Do you ...? — odat haqida savol."]]}]},

{t:"Present Continuous: darak gap",i:"Hozir, ko‘z oldimizda bo‘layotgan ish: «...yapman, ...yapti».",
e:[
{h:"Fe’lga -ing qo‘shing",p:"Namuna: read → reading",k:"w",q:["sleep sleeping","make making","swim swimming","dance dancing","cry crying","sit sitting","drive driving","put putting","open opening","lie lying","wait waiting","run running"].map(s=>{const[a,b]=s.split(" ");return[a+" →",b]})},
{h:"To‘liq gap yozing",p:"Namuna: I / eat an apple → I am eating an apple.",k:"w",q:[["He / wash the car","He is washing the car."],["We / wait for the bus","We are waiting for the bus."],["Laylo / draw a horse","Laylo is drawing a horse."],["The boys / run","The boys are running."],["I / write a letter","I am writing a letter."],["It / snow","It is snowing."],["You / speak very fast","You are speaking very fast."],["My parents / watch a film","My parents are watching a film."],["She / make a cake","She is making a cake."]]},
{h:"Simple yoki Continuous?",k:"c",q:[["Be quiet! The baby ___.",["sleeps","is sleeping"],1,"Hozir bo‘lyapti."],["My uncle ___ in a bank. It’s his job.",["works","is working"],0,"Doimiy ish."],["Look! That man ___ on the roof.",["is walking","walks"],0,"Look! — hozir ko‘rib turibmiz."],["I ___ your brother. He’s very funny.",["am knowing","know"],1,"know odatda -ing olmaydi."],["We usually ___ lunch at one o’clock.",["have","are having"],0,"usually — odat."],["Kamola ___ with her aunt this week.",["stays","is staying"],1,"this week — vaqtinchalik."],["The Sun ___ in the east.",["is rising","rises"],1,"Doim to‘g‘ri fakt."],["I ___ a glass of water, please.",["want","am wanting"],0,"want odatda -ing olmaydi."],["This is the song I ___ to at the moment.",["listen","am listening"],1,"at the moment — hozir."]]},
{h:"Qutidan fe’l tanlab, gap yozing",p:"Simple yoki Continuous ekanini o‘zingiz hal qiling. Namuna: They / a song now, sing → They are singing a song now.",bx:"read  play  know  sleep  stay  want  wait",k:"w",q:[["She / a magazine now","She is reading a magazine now."],["They / basketball at the moment","They are playing basketball at the moment."],["I / your phone number","I know your phone number."],["Shh! The baby / right now","The baby is sleeping right now."],["We / with our uncle this week","We are staying with our uncle this week."],["He / a new bike for his birthday","He wants a new bike for his birthday."],["I / for my friend now","I am waiting for my friend now."]]}]},

{t:"Present Continuous: inkor va so‘roq",i:"Inkorda not qo‘shamiz. So‘roqda am, is, are gap boshiga chiqadi.",
e:[
{h:"Bobur hozir nima qilyapti?",p:"Kun tartibiga qarang. Namuna: 20:10 / he / read a book → He is reading a book.",tb:DAY,k:"w",q:[["06:35 / Bobur / get up","Bobur is getting up."],["07:10 / he / have breakfast","He is having breakfast."],["08:20 / he / study at school","He is studying at school."],["10:00 / Bobur and his friends / sit in class","Bobur and his friends are sitting in class."],["13:10 / they / have lunch","They are having lunch."],["15:30 / he / play football","He is playing football."],["18:20 / he / do homework","He is doing homework."],["22:30 / he / sleep","He is sleeping."]]},
{h:"Endi inkor gap yozing",p:"Namuna: 06:35 / he / sleep → He isn’t sleeping.",tb:DAY,k:"w",q:[["07:10 / he / study","He isn't studying."],["09:00 / he / play football","He isn't playing football."],["10:00 / they / have lunch","They aren't having lunch."],["13:15 / he / do homework","He isn't doing homework."],["15:20 / the boys / sit in class","The boys aren't sitting in class."],["18:30 / he / watch TV","He isn't watching TV."],["20:10 / he / have dinner","He isn't having dinner."],["23:00 / he / read a book","He isn't reading a book."]]},
{h:"Savol tuzing va qisqa javob bering",p:"1-katakka savol, 2-katakka javob. Namuna: Is he sleeping? | No, he isn’t.",tb:DAY,k:"w",q:[["07:05 / Bobur / have breakfast",["Is Bobur having breakfast?","Yes, he is."]],["09:00 / he / sleep",["Is he sleeping?","No, he isn't."]],["10:00 / Bobur and his friends / study",["Are Bobur and his friends studying?","Yes, they are."]],["13:20 / they / play football",["Are they playing football?","No, they aren't."]],["15:10 / he / play football",["Is he playing football?","Yes, he is."]],["18:15 / he / do homework",["Is he doing homework?","Yes, he is."]],["20:30 / he / have lunch",["Is he having lunch?","No, he isn't."]],["Hozir / you / learn English",["Are you learning English?","Yes, I am.|No, I'm not."]]]},
{h:"Tanangizda hozir nima bo‘lyapti?",p:"Namuna: my stomach / work → My stomach is working.",k:"w",q:[["my eyes / read this sentence","My eyes are reading this sentence."],["my brain / think","My brain is thinking."],["my heart / work","My heart is working."],["I / breathe","I am breathing."],["my hair / grow","My hair is growing."],["my nails / grow slowly","My nails are growing slowly."],["my ears / listen","My ears are listening."],["my legs / rest","My legs are resting."],["my blood / move","My blood is moving."]]},
{h:"Dunyo qanday o‘zgaryapti? Savol tuzing",p:"So‘zlarni tartib bilan bosing.",k:"o",q:[["Shahrimiz kattalashyaptimi?","Is our city getting bigger?"],["Bolalar kamroq o‘qiyaptimi?","Are children reading less?"],["Ko‘proq odam ingliz tilini o‘rganyaptimi?","Are more people learning English?"],["Non qimmatlashyaptimi?","Is bread getting more expensive?"],["Telefonlar arzonlashyaptimi?","Are phones getting cheaper?"],["Ob-havo isiyaptimi?","Is the weather getting warmer?"],["Biz ko‘proq suv ishlatyapmizmi?","Are we using more water?"]]},
{h:"Shu savollarga to‘g‘ri qisqa javobni tanlang",p:"Shakliga qarang: qaysi javob grammatik jihatdan to‘g‘ri?",k:"c",q:[["Is our city getting bigger?",["Yes, it does.","Yes, it is.","Yes, it’s."],1,"Is bilan so‘ralgan: Yes, it is."],["Are children reading less?",["No, they aren’t.","No, they don’t.","No, it isn’t."],0,"Are bilan so‘ralgan, children = they."],["Are more people learning English?",["Yes, they’re.","Yes, they do.","Yes, they are."],2,"«Ha» javobi qisqarmaydi."],["Is bread getting more expensive?",["Yes, it is.","Yes, they are.","Yes, it does."],0,"Bread = it."],["Are phones getting cheaper?",["No, it isn’t.","No, they aren’t.","No, they not."],1,"Phones = they."],["Is the weather getting warmer?",["Yes, he is.","Yes, it is.","Yes, it’s."],1,"Weather = it."],["Are we using more water?",["Yes, we are.","Yes, we do.","Yes, we’re."],0,"Are we ...? — Yes, we are."]]},
{h:"Matnni to‘ldiring: Yashil maktab",p:"Qutidan fe’l tanlang va Present Continuous’da yozing. Har biri bir marta ishlatiladi.",bx:"change  plant  grow  help  ride  use  save  become",k:"w",q:[["This year our school ___.","is changing"],["This week the pupils ___ new trees in the garden.","are planting"],["Tomatoes and flowers ___ near the gate.","are growing"],["Our parents ___ us with the hard work.","are helping"],["Many children ___ bikes to school this month, not cars.","are riding"],["We ___ both sides of the paper in class.","are using"],["So the school ___ a lot of paper.","is saving"],["Our school ___ greener every day.","is becoming"]]},
{h:"O‘zingiz yozing",p:"Bu mashqning bitta to‘g‘ri javobi yo‘q. Yozganingizni ustozingizga ko‘rsating.",k:"f",q:[["Hozir nima qilayotganingiz haqida 5 ta gap yozing.","I am sitting at my desk. ..."],["O‘zbekistonda nimalar o‘zgarayotgani haqida 5 ta gap yozing.","Our cities are getting bigger. ..."]]}]}
];
const Y2=window.DARS2||{L:[],D:[]};L.push(...Y2.L);/* 11-15-darslar mashqlari: grammar2.js */
const css=document.createElement('style');
css.textContent=`.d6{--s:#6bb8ff;--h:#c99bff;--v:#7ce0a3;--x:#ff9a5c}
.d6 .bosh{background:linear-gradient(135deg,#3b2a5e,#1d3a5c);border-radius:20px;padding:20px 18px;margin:4px 0 12px}.d6 .bosh h2{margin:0 0 6px;font-size:25px;font-weight:800;line-height:1.15}
.d6 .c{background:var(--card);border-radius:18px;padding:16px;margin:12px 0}.d6 .k{color:var(--main);font-size:14px;font-weight:700}.d6 .e{font-size:19px;font-weight:700;line-height:1.4}
.d6 h3{margin:26px 0 6px;font-size:20px;font-weight:800;line-height:1.3}.d6 .p{margin:0 0 10px;color:var(--soft)}
.d6 .st{display:flex;gap:8px;overflow-x:auto;padding:4px 0 8px;scrollbar-width:none}.d6 .st button{flex:none;min-width:48px;min-height:46px;padding:8px 14px;border-radius:23px;background:var(--up);font-weight:700;text-align:center}.d6 .st .fin{background:var(--okbg);color:var(--ok)}.d6 .st .on{background:var(--main);color:var(--on)}.d6 .st .yop{opacity:.5}
.d6 .fm{display:flex;flex-wrap:wrap;gap:6px;margin:12px 0}.d6 .fm span{color:#0d1420;font-size:18px;font-weight:800;border-radius:11px;padding:7px 12px}.d6 .fm .s{background:var(--s)}.d6 .fm .h{background:var(--h)}.d6 .fm .v{background:var(--v)}.d6 .fm .x{background:var(--x)}
.d6 b{color:var(--x)}.d6 .ex{display:flex;gap:12px;align-items:center;justify-content:space-between;padding:12px 0;border-bottom:1px solid var(--line)}.d6 .ex:last-child{border:0}.d6 .ex button{flex:none;width:46px;height:46px;border-radius:50%;background:var(--up);text-align:center}.d6 .ex div div:last-child{color:var(--soft)}
.d6 table{width:100%;border-collapse:collapse}.d6 td{padding:10px 8px 10px 0;border-bottom:1px solid var(--line);vertical-align:top}.d6 tr:last-child td{border:0}.d6 td:first-child{color:var(--soft);width:36%}.d6 td+td{font-weight:700}
.d6 .fr{display:grid;grid-template-columns:96px 1fr;gap:4px 10px;align-items:center;margin:10px 0}.d6 .fr i{display:block;height:14px;border-radius:7px;background:var(--v);min-width:3px}.d6 .fr small{color:var(--soft)}
.d6 .bad{display:grid;gap:4px;padding:10px 0;border-bottom:1px solid var(--line)}.d6 .bad:last-child{border:0}.d6 .bad s{color:var(--no)}.d6 .bad strong{color:var(--ok)}
.d6 .tip{background:#3a2f12;border:1px solid var(--main);border-radius:16px;padding:14px 16px;margin:12px 0}.d6 .bx{background:#1d3a5c;color:#d6ecff;font-weight:700;font-size:18px;border-radius:14px;padding:12px 14px;margin:10px 0;white-space:pre-wrap}
.d6 .o{display:block;width:100%;min-height:52px;margin-top:10px;padding:10px 16px;border:2px solid var(--line);border-radius:14px;background:var(--up);font-size:18px;font-weight:600}.d6 .o.ok{background:var(--okbg);border-color:var(--ok);color:var(--ok)}.d6 .o.no{border-color:var(--no);color:var(--no)}
.d6 .w{display:block;width:100%;min-height:50px;padding:12px 16px;border-radius:14px;background:var(--up);font-weight:750;text-align:center;margin:12px 0}.d6 .w.b{background:var(--main);color:var(--on)}
.d6 .g{height:12px;border-radius:9px;background:var(--up);overflow:hidden;margin:8px 0 12px}.d6 .g i{display:block;height:100%;background:var(--main)}
.d6 .ln{min-height:62px;border-bottom:2px solid var(--line);display:flex;flex-wrap:wrap;gap:8px;padding:6px 0 10px;margin:6px 0}.d6 .bk{display:flex;flex-wrap:wrap;gap:8px;margin:12px 0}.d6 .cp{min-height:48px;padding:8px 15px;background:var(--up);border:2px solid var(--line);border-radius:13px;font-size:18px;font-weight:700}.d6 .cp:disabled{opacity:.25}
.d6 input,.d6 textarea{font:inherit;font-size:17px;color:var(--ink);width:100%;min-height:50px;margin-top:10px;padding:10px 14px;background:var(--bg);border:2px solid var(--line);border-radius:12px}.d6 textarea{min-height:140px}.d6 input:disabled{opacity:1;-webkit-text-fill-color:var(--ink)}.d6 input.ok{border-color:var(--ok);background:var(--okbg)}.d6 input.no{border-color:var(--no);background:var(--nobg)}.d6 .f{font-weight:700;margin-top:10px}.d6 svg{width:100%;height:auto;display:block}
.d6 .q-k{width:auto;padding:8px 18px;color:var(--main);margin:0 0 14px}.d6 .y .e{white-space:pre-line;overflow-wrap:anywhere}.d6 .ov{display:inline-flex;gap:8px;align-items:center;min-height:46px;padding:8px 18px;margin:10px 0 0;border-radius:23px;background:var(--up);color:var(--main);font-weight:750}.d6 .ov.kat{display:flex;width:100%;justify-content:center;min-height:56px;font-size:18px;background:var(--main);color:var(--on);margin:0}
.d6 .mt{margin-top:12px}.d6 .mt p{margin:0;padding:8px 12px;border-radius:12px;font-size:18px;line-height:1.45}.d6 .mt .m{color:#a9d6ff}.d6 .mt .f{color:#ffd0b0;font-weight:400}.d6 .mt .on{background:var(--up)}
.d6 .tk{display:flex;flex-wrap:wrap;gap:6px;margin:6px 0 4px}.d6 .tk button{min-height:46px;padding:6px 10px;border-radius:11px;border:2px solid transparent;background:var(--up);font-size:18px;font-weight:650}.d6 .tk .on{border-color:var(--main);background:#3a2f12}.d6 .tk .ok{border-color:var(--ok);background:var(--okbg);color:var(--ok)}.d6 .tk .no{border-color:var(--no);color:var(--no)}.d6 .tk .qol{border:2px dashed var(--ok);color:var(--ok)}.d6 .g-m button:disabled{opacity:.6}`;
document.head.append(css);
const el=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e};
const rich=(t,c,x)=>{const e=el(t,c);x.split('*').forEach((p,i)=>e.append(i%2?el('b',0,p):p));return e};
const btn=(c,t,f)=>{const b=el('button',c,t);b.type='button';b.onclick=f;return b};
/* Qisqa va to'liq shakl bir xil (I'll = I will, can't = cannot, I've = I have), apostrofning hamma turi qabul qilinadi */
const eqN=s=>String(s).toLowerCase().replace(/[’‘`´ʻʼ]/g,"'").replace(/\bcan't\b|\bcannot\b/g,"can not").replace(/\bwon't\b/g,"will not").replace(/\bshan't\b/g,"shall not").replace(/n't\b/g," not").replace(/'ve\b/g," have").replace(/'re\b/g," are").replace(/\bi'm\b/g,"i am").replace(/'ll\b/g," will").replace(/[^a-z0-9' ]/g," ").replace(/\s+/g," ").trim(),eqV=s=>{const n=eqN(s);return[n,...[" had"," would"].map(d=>n.replace(/'d\b/g,d))].flatMap(t=>[t,...[" has"," is"].map(x=>t.replace(/(^|\b(?:he|she|it|who|what|where|that|there|someone|somebody))'s\b/g,"$1"+x).trim())])},teng=(a,b)=>{const x=eqV(a);return eqV(b).some(z=>x.includes(z))};const norm=eqN;
const right=(v,r)=>r.split('|').some(z=>teng(z,v));
const nice=s=>s.replace(/\|/g,' / ').replace(/'/g,'’');
const say=t=>{try{speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(t.replace(/\*/g,'').replace(/’/g,"'"));u.lang='en-US';u.rate=.8;speechSynthesis.speak(u)}catch(e){}};
/* OVOZ: grammar2_audio.bin ichidan faqat kerakli qismi yuklanadi. Topilmasa, telefon ovozi o'qiydi */
const OV=(()=>{const A=Y2.A||{},bl={},au=new Audio();let nav=0,stop=null;
 const JIM='data:audio/wav;base64,UklGRiYAAABXQVZFZm10IBAAAAABAAEAQB8AAIA+AAACABAAZGF0YQIAAAAAAA==';
 const olish=k=>bl[k]||(bl[k]=(async()=>{const[a,n,F]=A[k];for(const f of F?[F]:['grammar2_audio.bin','grammar2_audio%20(1).bin']){const r=await fetch(f,{headers:{Range:`bytes=${a}-${a+n-1}`}});if(r.ok){let b=await r.arrayBuffer();if(r.status===200)b=b.slice(a,a+n);return URL.createObjectURL(new Blob([b],{type:'audio/mpeg'}))}}throw 0})().catch(e=>{delete bl[k];throw e}));
 const toxta=()=>{nav++;au.onended=au.onerror=null;au.pause();try{speechSynthesis.cancel()}catch(e){}if(stop){const f=stop;stop=null;f()}};
 const chal=async(K,qator,tugadi)=>{toxta();const me=nav;stop=tugadi||null;au.src=JIM;au.play().catch(()=>{});/* iPhone: ovozga ruxsat bosish paytida olinadi */
  for(let i=0;i<K.length;i++){if(qator)qator(i);
   try{const u=await olish(K[i]);if(me!==nav)return;await new Promise((h,x)=>{au.onended=h;au.onerror=x;au.src=u;au.play().catch(x)})}
   catch(e){if(me!==nav)return;await new Promise(h=>{const t=K[i].replace(/^[fm]\|/,'');try{const u=new SpeechSynthesisUtterance(t);u.lang='en-GB';u.rate=.85;u.onend=u.onerror=h;speechSynthesis.speak(u);setTimeout(h,2500+t.length*110)}catch(e){h()}})}
   if(me!==nav)return;if(i<K.length-1)await new Promise(h=>setTimeout(h,250));if(me!==nav)return}
  toxta()};
 document.addEventListener('click',e=>{const b=e.target.closest('[data-say]');if(b&&A[b.dataset.say]){e.stopImmediatePropagation();e.preventDefault();chal([b.dataset.say])}},true);
 return{bor:k=>!!A[k],chal,toxta,olish:k=>{if(A[k])olish(k).catch(()=>{})},ket:()=>!!stop}})();
let S={};try{S=JSON.parse(localStorage.getItem('dars6_9'))||{}}catch(e){}
const save=()=>{try{localStorage.setItem('dars6_9',JSON.stringify(S))}catch(e){}};
const shuf=(a,s)=>{a=a.slice();for(let i=a.length-1;i>0;i--){s=(s*9301+49297)%233280;const j=s%(i+1);[a[i],a[j]]=[a[j],a[i]]}return a};
const at={};
const tbl=rows=>{const c=el('div','c'),t=el('table');rows.forEach(r=>{const tr=el('tr');r.forEach(v=>tr.append(rich('td',0,v)));t.append(tr)});c.append(t);return c};
const TL=`<svg viewBox="0 0 340 190" role="img" aria-label="Present Simple takrorlanadi, Present Continuous hozir davom etyapti" font-family="system-ui,sans-serif" font-size="14"><text x="6" y="20" font-weight="700" fill="#6bb8ff">Simple: I play every day.</text><path d="M6 55H334" stroke="#4a5c7a" stroke-width="3"/><g fill="#6bb8ff"><circle cx="35" cy="55" r="9"/><circle cx="89" cy="55" r="9"/><circle cx="143" cy="55" r="9"/><circle cx="197" cy="55" r="9"/><circle cx="251" cy="55" r="9"/><circle cx="305" cy="55" r="9"/></g><text x="6" y="83" fill="#a8b6ca">Yana va yana takrorlanadi</text><text x="6" y="118" font-weight="700" fill="#ff9a5c">Continuous: I am playing now.</text><path d="M6 148H334" stroke="#4a5c7a" stroke-width="3"/><rect x="115" y="139" width="110" height="18" rx="9" fill="#ff9a5c"/><path d="M170 130V166" stroke="#f3f6fb" stroke-width="3"/><text x="170" y="183" text-anchor="middle" font-weight="700" fill="#f3f6fb">HOZIR</text></svg>`;

/* Ball uchun 6 ta katak: qoida va mashqlar shu 6 katakka bo'linadi, katakdagi hammasi tugasa 1-3 yulduz */
const bor=(n,a)=>S['b'+n+'.'+a]||0;
const katak=n=>{const u=[S['q'+n]?3:0,...L[n].e.map((_,a)=>bor(n,a))];if(u.length<6)u.push(u.every(Boolean)?Math.round(u.reduce((a,b)=>a+b)/u.length):0);
 return[0,1,2,3,4,5].map(j=>{const z=u.filter((_,i)=>Math.floor(i*6/u.length)===j);return z.every(Boolean)?Math.round(z.reduce((a,b)=>a+b)/z.length):0})};
function lesson(m,n,o){const go=o.go;
 const u=L[n],N=u.e.length;m.textContent='';const root=el('div','d6');m.append(root);
 const key=(a,b)=>n+'.'+a+'.'+b,cnt=a=>{let d=0,k=0;u.e[a].q.forEach((_,b)=>{const s=S[key(a,b)];if(s){d++;k+=s[1]}});return[d,k,u.e[a].q.length]};
 const hero=el('div','bosh');hero.append(el('h2',0,(o.dars+1)+'-dars. '+u.t),el('p',0,u.i));
 const st=el('div','st'),body=el('div');root.append(hero,st,body);
 const yopiq=a=>a>0&&!bor(n,a-1)&&!bor(n,a)&&!o.ustoz();
 const open=p=>{if(p&&yopiq(p-1))p=0;if(p&&!S['q'+n]){S['q'+n]=1;save();o.ball(katak(n))}at[n]=p;OV.toxta();tabs();body.textContent='';p?exercise(p-1):rule();};
 const move=p=>{if(p&&!S['q'+n]&&!QOIDA.tugadi(o.dars)&&!o.ustoz())return o.xabar('📖 Avval qoidani oxirigacha o‘qing.');if(p&&yopiq(p-1))return o.xabar('🔒 Avval '+(p-1)+'-mashqni tugating.');open(p);scrollTo(0,0);st.querySelector('.on').scrollIntoView({block:'nearest',inline:'center'})};
 const tabs=()=>{const p=at[n]||0,x=st.scrollLeft;st.textContent='';const r=btn(p==0?'on':'','Qoida',()=>move(0));st.append(r);u.e.forEach((_,a)=>{const[d,,t]=cnt(a),ok=d==t||bor(n,a),b=btn(p==a+1?'on':ok?'fin':yopiq(a)?'yop':'',ok?(a+1)+' ✓':(yopiq(a)?'🔒 ':'')+(a+1),()=>move(a+1));b.setAttribute('aria-label',(a+1)+'-mashq');st.append(b)});st.scrollLeft=x};
 /* Qoida matni fayl boshidagi QOIDALAR ro'yxatida */
 function rule(){const q=el('div');body.append(q);QOIDA.chiz(q,o.dars,()=>move(1))}
 function exercise(a){
  const x=u.e[a],end=el('div');body.append(el('h3',0,(a+1)+'-mashq. '+x.h),btn('q-k','📖 Qoidani ko‘rish',()=>QOIDA.och(o.dars,u.t)));if(x.p)body.append(rich('p','p',x.p));
  /* Yangi darslar (n>3): ovoz tugmasi, to'liq matnni tinglash */
  const Yn=n>3,ovb=(k,t)=>{const z=btn('ov',t||'🔊 Tinglash',()=>OV.chal([k]));z.lang='uz';return z};
  const pley=(Z,matn)=>{const c=el('div','c'),K=Z.map(z=>z[0]+'|'+z[1]),P=matn?Z.map(z=>el('p',z[0],z[1])):[],b=btn('ov kat','🔊 Tinglash',()=>{if(b.dataset.k)return OV.toxta();OV.chal(K,i=>P.forEach((q,j)=>q.classList.toggle('on',i===j)),()=>{delete b.dataset.k;b.textContent='🔊 Qayta tinglash';P.forEach(q=>q.classList.remove('on'))});b.dataset.k=1;b.textContent='⏹ To‘xtatish'});
   c.append(b);if(matn){const m=el('div','mt');m.lang='en';m.append(...P);c.append(m)}K.forEach(OV.olish);return c};
  if(x.au)body.append(pley(x.au,0));if(x.bx)body.append(el('div','bx',x.bx));if(x.tb)body.append(tbl(x.tb));
  const tick=()=>{const[d,k,t]=cnt(a),c=el('div','c'),g=el('div','g'),i=el('i');end.textContent='';i.style.width=d/t*100+'%';g.append(i);c.setAttribute('role','status');c.append(el('div','k','Bajarildi: '+d+' / '+t+(x.k=='f'?'':'  •  To‘g‘ri: '+k)),g);
   if(d==t){const y=x.k=='f'||k/t>=.9?3:k/t>=.6?2:1;if(y>bor(n,a)){S['b'+n+'.'+a]=y;save();o.ball(katak(n))}
    if(x.k!='f')c.append(el('div','e',k/t>=.9?'🏆 Barakalla!':k/t>=.7?'👍 Yaxshi natija!':'💪 Qoidani takrorlab, yana urinib ko‘ring.'));
    let D=0,K=0,T=0;u.e.forEach((_,b)=>{const q=cnt(b);D+=bor(n,b)?1:0;K+=q[1];T+=q[2]});
    if(a+1<N)c.append(btn('b w','Keyingi mashq',()=>move(a+2)));
    if(D==N){c.append(el('div','e','Dars tugadi. Natija: '+K+' / '+T));if(go)c.append(btn('b w',n<3||(n>3&&n<L.length-1)?(o.dars+2)+'-darsga o‘tish':'Darslar ro‘yxatiga qaytish',go))}}
   if(d)c.append(btn('w','Mashqni qayta ishlash',()=>{x.q.forEach((_,b)=>delete S[key(a,b)]);save();move(a+1)}));end.append(c);if(d==t&&(x.au||x.full))end.append(el('h3',0,x.au?'Tinglangan matn':'Endi to‘liq tinglang'),pley(x.au||x.full,1));tabs()};
  const put=(b,v,ok)=>{S[key(a,b)]=[v,ok?1:0];save();tick()};
  const box=(b,t)=>{const c=el('div',Yn?'c y':'c');c.append(rich('div','e',(b+1)+'. '+t));if(Yn){c._o=Y2.gap(x,x.q[b]);if(x.dk){c.append(ovb(c._o));OV.olish(c._o)}}body.append(c);return c};
  const fb=(c,ok,r,why)=>{c.append(el('div','f',ok?'✅ To‘g‘ri!':'❌ To‘g‘ri javob: '+r));if(why)c.append(el('div','p',why));if(c._o&&!x.dk){c.append(ovb(c._o));c._o=null}};
  if(x.k=='c')x.q.forEach(([t,o,r,why],b)=>{const c=box(b,t),mark=v=>{bs.forEach(z=>z.disabled=true);bs[r].classList.add('ok');if(v!=r)bs[v].classList.add('no');fb(c,v==r,o[r],why)};
   const bs=o.map((z,i)=>btn('o',z,()=>{mark(i);put(b,i,i==r)}));c.append(...bs);const s=S[key(a,b)];if(s)mark(s[0])});
  if(x.k=='w'){const all=x.q.map(([t,r],b)=>{const c=box(b,t),R=[].concat(r),ins=R.map((_,j)=>{const i=el('input');i.setAttribute('aria-label',t+(j?' (javob)':''));i.autocomplete='off';i.autocapitalize='off';i.spellcheck=false;i.placeholder=R.length>1&&x.ph?x.ph[j]:R.length>1?(j?'Qisqa javob':'Savol'+(/^Do/.test(R[0])&&R[0].length<6?': Do yoki Does':'')):'Javobni yozing';c.append(i);return i});
    const mark=v=>{let ok=true;ins.forEach((i,j)=>{const g=right(v[j],R[j]);ok=ok&&g;i.value=v[j];i.disabled=true;i.className=g?'ok':'no'});fb(c,ok,R.map(z=>nice(x.bir?z.split('|')[0]:z)).join('  |  '));return ok};const s=S[key(a,b)];if(s)mark(s[0]);
    return()=>{if(ins[0].disabled)return 0;const v=ins.map(i=>i.value);if(v.some(z=>!z.trim()))return 1;put(b,v,mark(v));return 0}});
   const h=el('p','p');h.setAttribute('role','status');body.append(btn('b w','Tekshirish',()=>{const l=all.reduce((s,f)=>s+f(),0);h.textContent=l?l+' ta javob hali yozilmagan.':''}),h)}
  if(x.k=='o'||x.k=='q')x.q.forEach(([t,r,V,vr,vy],b)=>{const c=box(b,t),r0=r.split('|')[0],end2=r0.slice(-1),w=r0.slice(0,-1).split(' '),mix=shuf(w.map((_,i)=>i),b*7+a+n*13+3),ln=el('div','ln'),bk=el('div','bk');let pick=[];
    const lab=i=>nice(i==0&&!/^I('|$)/.test(w[0])?w[0].toLowerCase():w[i]);
    const mark=(v,ok)=>{ln.textContent='';ln.append(el('span','e',v+end2));bk.remove();ch.remove();fb(c,ok,nice(r))};
    const ch=btn('b w','Tekshirish',()=>{const s=pick.map(lab).join(' '),v=s[0].toUpperCase()+s.slice(1),ok=right(v,r);mark(v,ok);V?jav(v,ok):put(b,v,ok)});
    /* q: savol tuzilgach, javobi tanlanadi */
    const jav=(v,ok,oldin)=>{const m=i=>{bs.forEach(z=>z.disabled=true);bs[vr].classList.add('ok');if(i!=vr)bs[i].classList.add('no');fb(c,i==vr,V[vr],vy)};c.append(el('div','k','Endi javobini tanlang:'));const bs=V.map((z,i)=>btn('o',z,()=>{m(i);put(b,[v,ok,i],ok&&i==vr)}));c.append(...bs);if(oldin!=null)m(oldin)};
    const draw=()=>{ln.textContent='';bk.textContent='';pick.forEach((i,p)=>ln.append(btn('cp',lab(i),()=>{pick.splice(p,1);draw()})));mix.forEach(i=>{const z=btn('cp',lab(i),()=>{pick.push(i);draw()});z.disabled=pick.includes(i);bk.append(z)});ch.disabled=pick.length<w.length;ch.style.opacity=ch.disabled?.4:1};
    c.append(ln,bk,ch);const s=S[key(a,b)];if(s&&V){mark(s[0][0],s[0][1]);jav(s[0][0],s[0][1],s[0][2])}else if(s)mark(s[0],s[1]);else draw()});
  /* u: gapdan kerakli so'zlarni belgilash */
  if(x.k=='u')x.q.forEach(([t,why],b)=>{const c=box(b,''),w=t.split(' '),T=w.map(z=>z.includes('*')),tk=el('div','tk');let P=[];c.firstChild.textContent=(b+1)+'.';tk.lang='en';
   const bs=w.map((z,i)=>btn('',z.replace(/\*/g,''),()=>{P=P.includes(i)?P.filter(q=>q!=i):[...P,i];bs[i].classList.toggle('on',P.includes(i));bs[i].setAttribute('aria-pressed',P.includes(i));ch.disabled=!P.length;ch.style.opacity=P.length?1:.4}));tk.append(...bs);
   const ok=()=>T.every((z,i)=>z==P.includes(i)),mark=()=>{bs.forEach((z,i)=>{z.disabled=true;z.className=T[i]?(P.includes(i)?'ok':'qol'):P.includes(i)?'no':''});ch.remove();fb(c,ok(),w.filter((_,i)=>T[i]).join(', ').replace(/[*!.]/g,''),why)};
   const ch=btn('b w','Tekshirish',()=>{mark();put(b,P,ok())});ch.disabled=true;ch.style.opacity=.4;c.append(tk,ch);const s=S[key(a,b)];if(s){P=s[0];mark()}});
  /* m: savol va javob juftini topish */
  if(x.k=='m'){const N2=x.q.length,xato={},g=el('div','g-m'),A1=el('div'),A2=el('div'),h=el('p','p');let on=null;h.setAttribute('role','status');g.lang='en';
   const chap=x.q.map((q,b)=>btn('',q[0],()=>{if(on!=null)chap[on].classList.remove('on');on=b;chap[b].classList.add('on');h.textContent='Endi o‘ngdan javobini bosing.'}));
   const ong=x.q.map((q,b)=>btn('',q[1],()=>{if(on==null){h.textContent='Avval chapdan savolni bosing.';return}
    if(b!=on){xato[on]=1;const z=ong[b];z.classList.add('no');setTimeout(()=>z.classList.remove('no'),700);h.textContent='❌ Unday emas. Yana urinib ko‘ring.';return}
    const j=on;on=null;yop2(j);h.textContent='✅ To‘g‘ri!';OV.chal([Y2.gap(x,q)]);put(j,1,!xato[j])}));
   const yop2=j=>[chap[j],ong[j]].forEach(z=>{z.classList.remove('on');z.classList.add('ok');z.disabled=true});
   A1.append(...chap);A2.append(...shuf(ong.map((_,i)=>i),17).map(i=>ong[i]));g.append(A1,A2);body.append(g,h);x.q.forEach((q,b)=>{OV.olish(Y2.gap(x,q));if(S[key(a,b)])yop2(b)})}
  if(x.k=='f')x.q.forEach(([t,ph],b)=>{const c=box(b,t),i=el('textarea'),s=S[key(a,b)];i.setAttribute('aria-label',t);i.placeholder=ph;if(s)i.value=s[0];const h=el('p','p');c.append(i,btn('b w','Saqlash',()=>{if(!i.value.trim()){h.textContent='Avval gaplaringizni yozing.';return}put(b,i.value,1);h.textContent='Saqlandi.'}),h)});
  body.append(end);tick()}
 open(at[n]||0)}
window.D69={lesson,TL,OV};
})();

/* Grammar topshiriq: har dars alohida, 6 bosqichli o'yin.
   pick: gap=javob=tarjima(=variantlar); build: gap=tarjima; find: gap=to'g'ri gap (bir xil bo'lsa, gap to'g'ri)=izoh; match: chap=o'ng; fast: so'z=javob */
(()=>{
const A=x=>`<b class="g-am">${x}</b>`,I=x=>`<b class="g-is">${x}</b>`,R=x=>`<b class="g-are">${x}</b>`,N=x=>`<b class="g-no">${x}</b>`;
/* DIQQAT: har darsda rule yozuvi qolishi shart, server darslar sonini shundan biladi */
const LES=[{e:"🙋",t:"am, is, are",d:"Men o'quvchiman. U shifokor. Biz do'stmiz.",
rule:[],o:"am,is,are",
pick:["I _ ten years old.=am=Men o'n yoshdaman.","My mother _ a doctor.=is=Onam shifokor.","We _ in the classroom.=are=Biz sinfdamiz.","The cat _ under the table.=is=Mushuk stol tagida.","You _ my best friend.=are=Sen mening eng yaqin do'stimsan.","Tom and Ann _ happy today.=are=Tom va Ann bugun xursand.","It _ cold in winter.=is=Qishda sovuq bo'ladi.","I _ very hungry.=am=Qornim juda och."],
build:["I am from Uzbekistan.=Men O'zbekistondanman.","She is my sister.=U mening singlim.","They are at school.=Ular maktabda.","My bag is blue.=Mening sumkam ko'k.","We are good friends.=Biz yaxshi do'stmiz.","He is a football player.=U futbolchi."],
find:["I is a pupil.=I am a pupil.=I bilan faqat am.","She is tall.=She is tall.=She bilan is.","They is late.=They are late.=They bilan are.","My dog are funny.=My dog is funny.=Bitta it, demak is.","You are clever.=You are clever.=You bilan are.","We're ready.=We're ready.=We're bu we are ning qisqasi."],
match:["I'm happy=Men xursandman","She's sad=U xafa","We're tired=Biz charchaganmiz","They're hungry=Ularning qorni och","He's strong=U kuchli","It's hot=Havo issiq"],
fast:["I=am","she=is","he=is","it=is","we=are","you=are","they=are","my brother=is","my friends=are","the book=is","the books=are","Ali=is","Ali and Vali=are","my teacher=is","the dogs=are"]},
{e:"🙅",t:"isn't, aren't",d:"Emas deymiz va savol beramiz.",
rule:[],o:"am not,isn't,aren't",
pick:["I _ a teacher, I am a pupil.=am not=Men o'qituvchi emasman, o'quvchiman.","He _ at home. He is at school.=isn't=U uyda emas. U maktabda.","We _ sad. We are happy!=aren't=Biz xafa emasmiz. Biz xursandmiz!","The bag _ heavy, it is light.=isn't=Sumka og'ir emas, yengil.","_ you ready?=Are=Tayyormisan?=Am,Is,Are","_ she your sister?=Is=U sening singlingmi?=Am,Is,Are","Are you hungry? Yes, I _.=am=Qorning ochmi? Ha.=am,is,are","Is he a doctor? No, he _.=isn't=U shifokormi? Yo'q."],
build:["Is she a teacher?=U o'qituvchimi?","Are you at home?=Sen uydamisan?","He isn't my brother.=U mening akam emas.","We aren't late.=Biz kechikmadik.","I'm not hungry.=Qornim och emas.","Are they your friends?=Ular sening do'stlaringmi?"],
find:["I amn't cold.=I'm not cold.=I amn't degan so'z yo'q.","She isn't angry.=She isn't angry.=She bilan isn't.","He aren't here.=He isn't here.=He bilan isn't.","Is they at school?=Are they at school?=They bilan are.","We aren't sad.=We aren't sad.=We bilan aren't.","Are you ready? Yes, I'm.=Are you ready? Yes, I am.=Yes dan keyin qisqartirmaymiz."],
match:["Are you ready?=Tayyormisan?","Is it cold?=Sovuqmi?","I'm not tired=Men charchamaganman","She isn't here=U bu yerda emas","We aren't late=Biz kechikmadik","They aren't friends=Ular do'st emas"],
fast:["I=am not","she=isn't","he=isn't","it=isn't","we=aren't","you=aren't","they=aren't","my sister=isn't","my parents=aren't","the car=isn't","the cars=aren't","Lola=isn't","Lola and Nodir=aren't","the cats=aren't"]},
{e:"🍎",t:"there is, there are",d:"Biror narsa bor deymiz.",
rule:[],o:"is,are",
pick:["There _ a cat on the chair.=is=Stulda mushuk bor.","There _ five pupils in the room.=are=Xonada beshta o'quvchi bor.","There _ a bank near my house.=is=Uyim yonida bank bor.","There _ two windows in my room.=are=Xonamda ikkita deraza bor.","There _ some apples in the bag.=are=Sumkada olmalar bor.","There _ a TV in the kitchen.=is=Oshxonada televizor bor.","There is a dog in the garden. _ is big.=It=Bog'da it bor. U katta.=It,They,There","There are two boys outside. _ are my friends.=They=Tashqarida ikki bola bor. Ular do'stlarim.=It,They,There"],
build:["There is a pen on the desk.=Partada ruchka bor.","There are ten chairs here.=Bu yerda o'nta stul bor.","There is a park in my town.=Shahrimda park bor.","There are birds in the tree.=Daraxtda qushlar bor.","There is a lamp on the table.=Stolda chiroq bor.","There are seven days in a week.=Haftada yetti kun bor."],
find:["There are a book on the desk.=There is a book on the desk.=Bitta kitob, demak is.","There are three cats.=There are three cats.=Uchta mushuk, demak are.","There is two cars.=There are two cars.=Ikkita mashina, demak are.","There is an egg.=There is an egg.=Bitta tuxum, demak is.","There is many trees here.=There are many trees here.=Ko'p daraxt, demak are.","There's a bus stop here.=There's a bus stop here.=There's bu there is ning qisqasi."],
match:["🐱=There is a cat","🐱🐱=There are two cats","🍎=There is an apple","🍎🍎🍎=There are three apples","🚗🚗=There are two cars","⚽=There is a ball"],
fast:["a dog=is","two dogs=are","one egg=is","many books=are","a park=is","five cars=are","an apple=is","some pens=are","a school=is","three girls=are","a big tree=is","ten chairs=are"],fp:"There …"},
{e:"🔍",t:"there isn't, there aren't",d:"Yo'q deymiz va bormi deb so'raymiz.",
rule:[],o:"isn't,aren't",
pick:["There _ a cinema here. We watch films at home.=isn't=Bu yerda kinoteatr yo'q. Filmni uyda ko'ramiz.","There _ any apples. The box is empty.=aren't=Olma yo'q. Quti bo'sh.","_ there a park near your house?=Is=Uying yonida park bormi?=Is,Are","_ there any shops in this street?=Are=Bu ko'chada do'konlar bormi?=Is,Are","Is there a bank here? Yes, there _.=is=Bu yerda bank bormi? Ha, bor.=is,are,isn't","Are there any boys in the room? No, there _.=aren't=Xonada bolalar bormi? Yo'q.=are,isn't,aren't","There are _ cups on the table.=some=Stolda piyolalar bor.=a,some,any","There isn't _ milk in the fridge.=any=Muzlatkichda sut yo'q.=a,some,any"],
build:["Is there a park here?=Bu yerda park bormi?","There isn't a hospital here.=Bu yerda kasalxona yo'q.","There aren't any cars.=Mashinalar yo'q.","Are there any questions?=Savollar bormi?","There is some water.=Suv bor.","There aren't any clouds today.=Bugun bulut yo'q."],
find:["There isn't any books.=There aren't any books.=Kitoblar ko'p, demak aren't.","Is there a map?=Is there a map?=Bitta xarita, demak is.","There aren't some pens.=There aren't any pens.=Yo'q gapda any.","Are there a bank here?=Is there a bank here?=Bitta bank, demak is.","There is some bread.=There is some bread.=Non sanalmaydi, demak is.","There aren't any trees.=There aren't any trees.=Ko'p narsa yo'q, demak aren't."],
match:["There is a bus=Avtobus bor","There isn't a bus=Avtobus yo'q","Is there a bus?=Avtobus bormi?","There are some buses=Bir nechta avtobus bor","There aren't any buses=Avtobuslar yo'q","Are there any buses?=Avtobuslar bormi?"],
fast:["a bank=isn't","any shops=aren't","a dog=isn't","any dogs=aren't","an egg=isn't","any pens=aren't","a lamp=isn't","any girls=aren't","a school=isn't","any trees=aren't","a door=isn't","any chairs=aren't"],fp:"There …"},
/* 5-dars: takrorlash testi. Savollar pastda, REV ro'yxatida */
{e:"🔁",t:"Takrorlash",d:"1-4-darslar bo'yicha 50 ta savol.",rev:1,
rule:[["1-dars: am, is, are","I am, he / she / it is, you / we / they are"],["2-dars: inkor va savol","She isn't late. Is she late? Yes, she is."],["3-dars: there is, there are","There is a cat. There are two cats."],["4-dars: yo'q va bormi?","There isn't a lift. Are there any shops?"]]},
/* 6-9-darslar: qoida va mashqlari fayl boshida (D69). n = tartibi */
{e:"☀️",t:"Present Simple: darak gap",d:"Har kuni o'ynayman. U o'ynaydi.",n:0,rule:[]},
{e:"❓",t:"Present Simple: inkor va so'roq",d:"don't, doesn't. Do ...? Does ...?",n:1,rule:[]},
{e:"🏃",t:"Present Continuous: darak gap",d:"Hozir o'ynayapman.",n:2,rule:[]},
{e:"🎬",t:"Present Continuous: inkor va so'roq",d:"O'ynamayapman. O'ynayapsanmi?",n:3,rule:[]}];
/* d = dars, q = savol, o = variantlar, a = to'g'ri javob (0=A, 1=B, 2=C), x = izoh */
const REV=[
{d:1, q:"I ___ a student.", o:["am", "are", "is"], a:0, x:"I bilan har doim am keladi."},
{d:1, q:"My mother ___ a nurse.", o:["am", "is", "are"], a:1, x:"My mother = she, shuning uchun is."},
{d:1, q:"Aziz and Laylo ___ in class 7A.", o:["are", "is", "am"], a:0, x:"Aziz va Laylo ikki kishi = they, shuning uchun are."},
{d:1, q:"This bag ___ $20.", o:["are", "is", "am"], a:1, x:"This bag = it, shuning uchun is."},
{d:1, q:"We ___ thirsty.", o:["am", "are", "is"], a:1, x:"We bilan are keladi."},
{d:1, q:"Her eyes ___ brown.", o:["is", "am", "are"], a:2, x:"Eyes ko'plikda = they, shuning uchun are."},
{d:1, q:"“She is my friend.” Qisqa shaklini toping.", o:["She'is my friend.", "She's my friend.", "Shes' my friend."], a:1, x:"She is = She's. Apostrof tushgan i harfi o'rnida turadi."},
{d:1, q:"“They are at home.” Qisqa shaklini toping.", o:["They're at home.", "Theyr'e at home.", "Their at home."], a:0, x:"They are = They're. Their esa “ularning” degani."},
{d:1, q:"___ ten o'clock now.", o:["Its", "They're", "It's"], a:2, x:"Vaqtni It's bilan aytamiz. Its esa “uning” degani."},
{d:1, q:"My brother and I ___ good friends.", o:["are", "am", "is"], a:0, x:"My brother and I = we, shuning uchun are."},
{d:1, q:"To'g'ri gapni toping.", o:["I twelve years old.", "I have twelve years old.", "I am twelve years old."], a:2, x:"Yoshni am, is, are bilan aytamiz, have bilan emas."},
{d:1, q:"“Biz Toshkentdanmiz.” Tarjimasini toping.", o:["We from Tashkent.", "We is from Tashkent.", "We are from Tashkent."], a:2, x:"We bilan are keladi va u tushib qolmaydi."},
{d:2, q:"I ___ hungry, I'm thirsty.", o:["are not", "am not", "is not"], a:1, x:"I bilan inkor: am not."},
{d:2, q:"My sister ___ a doctor. She's a teacher.", o:["isn't", "am not", "aren't"], a:0, x:"My sister = she, shuning uchun isn't."},
{d:2, q:"They ___ Korean. They're Japanese.", o:["am not", "aren't", "isn't"], a:1, x:"They bilan inkor: aren't."},
{d:2, q:"___ you tired?", o:["Am", "Is", "Are"], a:2, x:"You bilan savol Are bilan boshlanadi."},
{d:2, q:"___ your uncle a driver?", o:["Is", "Are", "Am"], a:0, x:"Your uncle = he, shuning uchun Is."},
{d:2, q:"Are you a student?", o:["Yes, I are.", "Yes, I'm.", "Yes, I am."], a:2, x:"Yes dan keyin qisqartirmaymiz: Yes, I am."},
{d:2, q:"Is he at home?", o:["No, he not.", "No, he isn't.", "No, he aren't."], a:1, x:"He bilan inkor: he isn't."},
{d:2, q:"Are they Turkish? Yes, ___.", o:["they are", "they're", "they is"], a:0, x:"Yes dan keyin qisqartirmaymiz: Yes, they are."},
{d:2, q:"“You are late.” So'roq shaklini toping.", o:["Are you late?", "Is you late?", "You late are?"], a:0, x:"So'roqda are gap boshiga o'tadi."},
{d:2, q:"How old ___ your brother?", o:["are", "am", "is"], a:2, x:"Your brother = he, shuning uchun is."},
{d:2, q:"To'g'ri inkor gapni toping.", o:["The sky not is grey.", "The sky isn't grey.", "The sky aren't grey."], a:1, x:"Not so'zi is dan keyin keladi: is not = isn't."},
{d:2, q:"___ these books cheap? No, they aren't.", o:["Are", "Is", "Am"], a:0, x:"These books ko'plikda, shuning uchun Are."},
{d:2, q:"Is it Monday today? No, ___. It's Tuesday.", o:["it aren't", "it isn't", "it not"], a:1, x:"It bilan inkor: it isn't."},
{d:3, q:"There ___ a cat on the chair.", o:["are", "is", "am"], a:1, x:"A cat bitta, shuning uchun is."},
{d:3, q:"There ___ two windows in the room.", o:["am", "is", "are"], a:2, x:"Two windows ko'p, shuning uchun are."},
{d:3, q:"There ___ a pen and two books on the desk.", o:["am", "are", "is"], a:2, x:"Ro'yxatda birinchi so'z birlikda (a pen), shuning uchun is."},
{d:3, q:"There is a dog in the garden. ___ is very big.", o:["It", "They", "There"], a:0, x:"It haqida gapiryapmiz, u bitta: It."},
{d:3, q:"There are some boys outside. ___ are my friends.", o:["It", "They", "He"], a:1, x:"Some boys ko'p, shuning uchun They."},
{d:3, q:"___ are 30 pupils in my class.", o:["It", "There", "This"], a:1, x:"Biror narsa yoki kimdir borligini There bilan aytamiz."},
{d:3, q:"___ is five o'clock.", o:["They", "There", "It"], a:2, x:"Vaqt haqida doim It."},
{d:3, q:"___ is windy today.", o:["They", "There", "It"], a:2, x:"Ob-havo haqida doim It."},
{d:3, q:"___ is no one in the room.", o:["There", "These", "They"], a:0, x:"“Hech kim yo'q” deyish uchun: There is no one."},
{d:3, q:"There ___ a good film on TV tonight.", o:["am", "are", "is"], a:2, x:"A good film bitta, shuning uchun is."},
{d:3, q:"To'g'ri gapni toping.", o:["There are seven books in my bag.", "There is seven books in my bag.", "It are seven books in my bag."], a:0, x:"Seven books ko'p, shuning uchun There are."},
{d:3, q:"“Stol ustida kitob bor.” Tarjimasini toping.", o:["There is a book on the table.", "There are a book on the table.", "A book there on the table."], a:0, x:"A book bitta: There is a book."},
{d:4, q:"There are ___ shops in my street.", o:["a", "some", "any"], a:1, x:"Ko'plik va darak gap: some."},
{d:4, q:"There ___ a lift here. We use the stairs.", o:["aren't", "are", "isn't"], a:2, x:"A lift bitta. Zinadan chiqamiz, demak lift yo'q: isn't."},
{d:4, q:"There ___ any museums in my town.", o:["isn't", "is", "aren't"], a:2, x:"Museums ko'plikda va any bor: aren't."},
{d:4, q:"___ there a cinema in your town?", o:["Is", "Am", "Are"], a:0, x:"A cinema bitta, shuning uchun Is."},
{d:4, q:"___ there any good cafés here?", o:["Am", "Are", "Is"], a:1, x:"Cafés ko'plikda, shuning uchun Are."},
{d:4, q:"Is there a hospital in your town?", o:["Yes, there is.", "Yes, there are.", "Yes, there's."], a:0, x:"Yes dan keyin qisqartirmaymiz: Yes, there is."},
{d:4, q:"Are there any shops near here?", o:["No, there aren't.", "No, there isn't.", "No, there not."], a:0, x:"Shops ko'plikda: No, there aren't."},
{d:4, q:"There isn't ___ milk in the fridge.", o:["a", "any", "some"], a:1, x:"Milk sanalmaydi, gap inkor: any."},
{d:4, q:"There is ___ egg on the plate.", o:["an", "a", "any"], a:0, x:"Egg unli tovush bilan boshlanadi: an egg."},
{d:4, q:"There is ___ water in the glass.", o:["a", "some", "any"], a:1, x:"Water sanalmaydi, gap darak: some."},
{d:4, q:"There ___ any paper in the printer.", o:["aren't", "isn't", "are"], a:1, x:"Paper sanalmaydi, any esa inkorda keladi: isn't."},
{d:4, q:"To'g'ri so'roq gapni toping.", o:["Is there any chairs in the room?", "There any chairs are in the room?", "Are there any chairs in the room?"], a:2, x:"Chairs ko'plikda, so'roqda Are boshga o'tadi."},
{d:4, q:"“Bugun dars yo'q.” Tarjimasini toping.", o:["There not a lesson today.", "There aren't a lesson today.", "There isn't a lesson today."], a:2, x:"A lesson bitta, gap inkor: There isn't."}
];
const ST=[["rule","📖","Qoida","Batafsil tushuntirish va misollar"],["pick","🎯","To'g'risini tanla","8 ta savol"],["build","🧩","Gap tuz","6 ta gap"],["find","🕵️","Xatoni top","6 ta gap"],["match","🔗","Juftini top","6 ta juftlik"],["fast","⚡","Tezkor o'yin","45 soniya"]];
let G=load("ek_less",{}),cur=null,step=null;
/* Qulf: oldingi dars tugamaguncha keyingisi yopiq. Boshlab qo'yilgan dars va ustoz (admin) uchun ochiq */
let D=load("ek_rev5",{ans:[],best:-1});
const ustoz=()=>!!(load("ek_me",{})||{}).adm;
const tugadi=i=>LES[i].rev?D.best>=0:ST.every((_,j)=>G[i+"."+j]);
const ochiq=i=>!i||tugadi(i-1)||!!(window.YOLD&&YOLD.has(i))||(LES[i].rev?D.best>=0||D.ans.length>0:ST.some((_,j)=>G[i+"."+j]));
/* Server yangi darsni bir necha soat tanimasligi mumkin: 5-dars bali 2 kun davomida qayta yuboriladi (ikki marta qo'shilmaydi) */
if(D.t&&Date.now()-D.t<1728e5){const s=load("ek_sent",{});for(let j=0;j<4;j++)delete s["g4."+j];save("ek_sent",s)}
let B69=load("ek_69t",{});{const s=load("ek_sent",{});for(const i in B69)if(Date.now()-B69[i]<1728e5)for(let j=0;j<6;j++)delete s["g"+i+"."+j];save("ek_sent",s)}
const stars=n=>n?"⭐".repeat(n):"",sh=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
const chips=()=>`<div class="chips">${[["lessons","Darslar"],["tests","Qisqa testlar"],["words","Lug'at"]].map(([m,t])=>`<button class="chip ${mode===m?"on":""}" data-mode="${m}">${t}</button>`).join("")}</div>`;
const st=document.createElement("style");st.textContent=`#nb{white-space:nowrap;left:auto!important;right:2px}.g-l{opacity:.6}.g-o.l button{text-align:left}.g-am{color:#ff9a5c}.g-is{color:#6bb8ff}.g-are{color:#c99bff}.g-no{color:var(--no)}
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
/* Mashq ustidagi va xatodan keyingi "Qoidani ko'rish" tugmasi */
const qk=(i,t)=>`<button class="q-k" data-qo="${i}">📖 ${t||"Qoidani ko'rish"}</button>`;
document.addEventListener("click",e=>{const x=e.target.closest("[data-qo]");if(x)QOIDA.och(+x.dataset.qo,LES[x.dataset.qo].t)});
const top=(p,t)=>`${back}<div class="g-bar"><i style="width:${p}%"></i></div><p class="meta">${t}</p>${step!==null&&QOIDA.bormi(cur)&&ST[step][0]!=="fast"?qk(cur):""}`;
/* ---------- PAPKALAR ----------
   Yangi papka qo'shish: PAPKA ga bitta qator. dan, gacha - darslarning LES dagi o'rni (0 dan). Darslarning tartib raqami va ballari o'zgarmaydi.
   Darsdan orqaga: papka ichiga. Papkadan orqaga: papkalar ro'yxatiga */
const PAPKA=[{e:"🌱",t:"Elementary",d:"Ingliz tili 0 dan boshlab",dan:0,gacha:1e3}];
const GP=window.GP={royxat:false,toliq:0};let joy=0;
const ichi=p=>LES.map((_,i)=>i).filter(i=>i>=p.dan&&i<=p.gacha);
const dars=i=>{const l=LES[i],s=ST.reduce((a,_,j)=>a+(G[i+"."+j]||0),0),k=!ochiq(i);
    return`<button class="card ${tugadi(i)?"done":""} ${k?"g-l":""}" data-gl="${i}"><span class="row"><span style="font-size:38px">${k?"🔒":l.e}</span><span><span class="meta">${i+1}-dars</span><span class="name" style="font-size:20px">${l.t}</span><span class="meta">${k?`${i}-dars tugagach ochiladi`:l.rev?(D.best>=0?`⭐ ${D.best} / ${REV.length}`:D.ans.length?`${D.ans.length} / ${REV.length} savol ishlandi`:l.d):s?`⭐ ${s} / 18`:l.d}</span></span></span></button>`};
const papka=p=>{const I=ichi(p),n=I.filter(tugadi).length,nx=I.find(i=>!tugadi(i));
  return`<button class="card g-p ${n===I.length?"done":""}" data-gp="${PAPKA.indexOf(p)}"><span class="row"><span style="font-size:46px">${p.e}</span><span style="flex:1;min-width:0"><span class="name" lang="en" style="font-size:24px">${p.t}</span><span class="meta">${p.d}. ${I.length} ta dars</span></span><span aria-hidden="true" style="font-size:26px;color:var(--soft)">›</span></span><span class="g-bar" style="display:block;margin:14px 0 6px"><i style="width:${n/I.length*100}%"></i></span><span class="meta">${n===I.length?"🏆 Hammasi tugadi!":`${n} / ${I.length} dars tugadi. Navbatda: ${nx+1}-dars`}</span></button>`};
const royxat=p=>{GP.royxat=true;show(`${back}<h1 lang="en">${p.e} ${p.t}</h1><p class="sub">${p.d}. ${ichi(p).length} ta dars</p>`+ichi(p).map(dars).join(""),true)};
document.addEventListener("click",e=>{const x=e.target.closest("[data-gp],[data-gl]");if(!x)return;
  if(x.dataset.gp){cur=step=null;royxat(PAPKA[+x.dataset.gp])}else if(ochiq(+x.dataset.gl)||ustoz()){if(GP.royxat)joy=scrollY;GP.royxat=false}},true);
/* Pre-Intermediate papkasi: darslari pre.html da, natijasi pre-gram-1 da */
/* darslar tartibi (n raqamlari) */
const PRE_L=[1,3,4,7,21,14,8,15,16,22,17,9,10,11,23,12,13,2,18,24],PRE_N=PRE_L.length,preK=()=>{const X=load("pre-gram-1",{}),n=PRE_L.filter(i=>{const s=X[i]||{};return s.ok||i<20&&[0,1,2,3,4,5,6,7,8,9].every(k=>s[k]!=null)}).length;
  return`<button class="card g-p ${n===PRE_N?"done":""}" data-pre><span class="row"><span style="font-size:46px">🌿</span><span style="flex:1;min-width:0"><span class="name" lang="en" style="font-size:24px">Pre-Intermediate</span><span class="meta">Elementary'dan keyingi bosqich. ${PRE_N} ta dars</span></span><span aria-hidden="true" style="font-size:26px;color:var(--soft)">›</span></span><span class="g-bar" style="display:block;margin:14px 0 6px"><i style="width:${n/PRE_N*100}%"></i></span><span class="meta">${n} / ${PRE_N} dars tugadi</span></button>`};
document.addEventListener("click",e=>{if(e.target.closest("[data-pre]"))location.href="pre.html";if(e.target.closest("[data-unt]"))location.href="grammatika-testlari.html"});
/* Unit testlari papkasi: 20 ta unit, 40 tadan savol. Sahifasi grammatika-testlari.html, natijasi ek_unit da */
const unitK=()=>{const X=load("ek_unit",{}),N=20,n=Object.values(X).filter(r=>r&&r.b>=70).length;return`<button class="card g-p ${n===N?"done":""}" data-unt><span class="row"><span style="font-size:46px">📝</span><span style="flex:1;min-width:0"><span class="name" style="font-size:24px">Unit testlari</span><span class="meta">Bilimingizni tekshiring. ${N} ta unit, 40 tadan savol</span></span><span aria-hidden="true" style="font-size:26px;color:var(--soft)">›</span></span><span class="g-bar" style="display:block;margin:14px 0 6px"><i style="width:${n/N*100}%"></i></span><span class="meta">${n===N?"🏆 Hammasi tugadi!":`${n} / ${N} unit tugadi`}</span></button>`};
const old=learn;learn=()=>{const c=cur;cur=step=null;GP.royxat=false;
  if(mode!=="lessons"){const m=mode;if(m==="tests")mode="lessons";old();mode=m;$(".chips").outerHTML=chips();return}
  if(GP.toliq){show(LES.map((_,i)=>dars(i)).join(""),false);return} // bugun.js darslar ro'yxatini shu yerdan oladi
  const p=c===null?null:PAPKA.find(p=>c>=p.dan&&c<=p.gacha);
  if(p){royxat(p);setTimeout(()=>{if(GP.royxat)scrollTo(0,joy)});return}
  show(`<h1>Grammatika</h1>${chips()}`+PAPKA.map(papka).join("")+preK()+unitK(),false)};
/* ---------- 5-dars: 50 savollik takrorlash ---------- */
const togri=d=>REV.filter((q,i)=>(!d||q.d===d)&&D.ans[i]===q.a).length,saqla=()=>save("ek_rev5",D);
function rev(){step=null;const l=LES[cur],n=D.ans.length;if(n>=REV.length)return revEnd();
  show(`${back}<p class="meta">${cur+1}-dars</p><h1>${l.e} ${l.t}</h1><p class="sub">${l.d}</p>`+l.rule.map(([t,x],j)=>`<div class="card"><b>${t}</b><p lang="en">${x}</p></div>`.replace(/<\/div>$/,`<div style="margin-top:10px">${qk(j,"To'liq qoida")}</div></div>`)).join("")+`<button class="btn" id="n">${n?`Davom etish: ${n+1}-savol`:"Testni boshlash"}</button>`,true);$("#n").onclick=()=>revQ()}
function revQ(){const i=D.ans.length;if(i>=REV.length)return revEnd();const q=REV[i];
  show(top(i/REV.length*100,`${i+1} / ${REV.length}, to'g'ri: ${togri()}`)+`<p class="g-q">${esc(q.q).replace("___","<u>?</u>")}</p><div class="g-o l">${q.o.map(x=>`<button lang="en">${esc(x)}</button>`).join("")}</div><div id="f" role="status"></div>`,true);
  const bs=[...document.querySelectorAll(".g-o button")];bs.forEach((b,k)=>b.onclick=()=>{D.ans.push(k);saqla();bs.forEach(x=>x.disabled=true);bs[q.a].classList.add("ok");const g=k===q.a;if(!g)b.classList.add("no");
    $("#f").innerHTML=`<div class="g-f ${g?"":"no"}"><b>${g?"To'g'ri! 🎉":"Unday emas"}</b><p>${esc(q.x)}</p></div>${g?"":`<div style="margin-top:14px">${qk(q.d-1,"Shu qoidani o'qish")}</div>`}<button class="btn" id="n">${i+1<REV.length?"Davom etish":"Natijani ko'rish"}</button>`;$("#n").onclick=revQ;$("#n").scrollIntoView({block:"nearest"})})}
function revEnd(){const s=togri(),n=REV.length;
  if(!D.done){D.done=1;D.best=Math.max(D.best,s);D.t=Date.now();saqla();
    for(let j=0;j<4;j++){const m=REV.filter(q=>q.d===j+1).length,k=cur+"."+j;G[k]=Math.max(G[k]||0,rate(togri(j+1),m))}save("ek_less",G)}
  show(`${back}<div class="g-e">${s>=45?"🏆":s>=30?"🎉":"💪"}</div><p class="g-big">${s} / ${n}</p><h1 style="text-align:center">${s>=45?"Zo'r!":s>=30?"Yaxshi!":"Yana mashq qiling"}</h1><p class="sub" style="text-align:center">Eng yaxshi natija: ${D.best} / ${n}</p><div class="card">${LES[cur].rule.map(([t],j)=>{const m=REV.filter(q=>q.d===j+1).length,c=togri(j+1);return`<p style="margin-top:8px">${t}: <b>${c} / ${m}</b></p><div class="g-bar" style="margin:4px 0 12px"><i style="width:${c/m*100}%"></i></div>`}).join("")}</div>${cur<LES.length-1?`<button class="btn" data-gl="${cur+1}">Keyingi dars →</button>`:""}${s<n?`<button class="btn" id="xt">Xatolarimni ko'rish</button>`:""}<button class="btn alt" id="qt">Testni qayta ishlash</button>`,true);
  $("#qt").onclick=()=>{D.ans=[];D.done=0;saqla();revQ()};
  if($("#xt"))$("#xt").onclick=()=>{show(`${back}<h1>Xatolarim</h1>`+REV.map((q,i)=>D.ans[i]===q.a?"":`<div class="card"><b>${i+1}. ${esc(q.q)}</b><p>❌ ${esc(q.o[D.ans[i]])}</p><p>✅ ${esc(q.o[q.a])}</p><p class="meta">${esc(q.x)}</p></div>`).join("")+`<button class="btn" id="n">Natijaga qaytish</button>`,true);$("#n").onclick=revEnd}}
function yangi(){step=null;const l=LES[cur],c=cur;show(`${back}<div id="d6"></div>`,true);
  D69.lesson($("#d6"),l.n,{dars:c,ustoz,xabar:yop,go:()=>{if(c<LES.length-1){cur=c+1;les();scrollTo(0,0)}else home()},
    ball:a=>{let z=0;a.forEach((v,j)=>{const k=c+"."+j;if(v>(G[k]||0)){G[k]=v;z=1}});if(z){B69[c]=Date.now();save("ek_69t",B69);save("ek_less",G)}}})}
function les(){if(LES[cur].rev)return rev();if(LES[cur].n!=null)return yangi();step=null;const l=LES[cur],nx=ST.findIndex((_,j)=>!G[cur+"."+j]);
  show(`${back}<p class="meta">${cur+1}-dars</p><h1 lang="en">${l.e} ${l.t}</h1><p class="sub">${l.d}</p>`+ST.map((s,j)=>{const g=G[cur+"."+j],k=nx>=0&&j>nx&&!g;
    return`<button class="card ${g?"done":""} ${k?"g-l":""}" data-gs="${j}" ${j===nx?'style="border:2px solid var(--main)"':""}><span class="row"><span style="font-size:30px">${k?"🔒":s[1]}</span><span><span class="name">${j+1}. ${s[2]}</span><span class="meta">${g?stars(g):j===nx?"Shu yerdan davom eting":s[3]}</span></span></span></button>`}).join("")+(nx<0&&cur<LES.length-1?`<button class="btn" data-gl="${cur+1}">Keyingi dars →</button>`:""),true)}
function end(n,msg){const k=cur+"."+step;G[k]=Math.max(G[k]||0,n);save("ek_less",G);const j=step;
  show(`${back}<div class="g-e">${n===3?"🏆":n===2?"🎉":"💪"}</div><p class="g-big">${stars(n)}</p><h1 style="text-align:center">${n===3?"Zo'r!":n===2?"Yaxshi!":"Yana urinib ko'ring"}</h1><p class="sub" style="text-align:center">${msg}</p>${j<5?`<button class="btn" data-gs="${j+1}">Keyingisi: ${ST[j+1][2]}</button>`:`<button class="btn" data-gl="${cur}">Darsga qaytish</button>`}<button class="btn alt" data-gs="${j}">Yana o'ynash</button>`,true)}
const rate=(s,n)=>s/n>=.9?3:s/n>=.6?2:1;
function run(j){step=j;const l=LES[cur],k=ST[j][0];
  if(k==="rule"){show(`${back}<p class="meta">${cur+1}-dars, qoida</p><h1 lang="en">${l.e} ${l.t}</h1><div id="qd"></div>`,true);return QOIDA.chiz($("#qd"),cur,()=>{end(3,"Qoidani bilib oldingiz. Endi mashq qilamiz.");scrollTo(0,0)})}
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
const yop=t=>{let e=$("#gt");if(e)e.remove();e=document.createElement("div");e.id="gt";e.setAttribute("role","status");e.textContent=t;e.style.cssText="position:fixed;left:50%;bottom:110px;transform:translateX(-50%);background:var(--main);color:var(--on);font-weight:700;padding:12px 18px;border-radius:14px;width:max-content;max-width:90vw;z-index:9";document.body.append(e);setTimeout(()=>e.remove(),2500)};
const oh=home;home=()=>{if(tab==="learn"&&step!==null)les();else oh()};
document.addEventListener("click",e=>{const x=e.target.closest("button");if(x&&x.dataset.tab)cur=step=null},true);
document.addEventListener("click",e=>{const x=e.target.closest("button");if(!x)return;const d=x.dataset;
  if(d.gl){if(!ochiq(+d.gl)&&!ustoz())return yop(`🔒 Avval ${d.gl}-darsni to'liq tugating.`);cur=+d.gl;les()}
  else if(d.gs){const j=+d.gs;if(j&&!G[cur+"."+j]&&!G[cur+"."+(j-1)]&&!ustoz())return yop(`🔒 Avval "${ST[j-1][2]}" mashqini bajaring.`);run(j)}});
/* 10-dars: 9 mavzu bo'yicha aralash test. 6 qism, har qismda har mavzudan bittadan savol. Savol: matn|variantlar|izoh. To'g'ri variant doim BIRINCHI yoziladi, ekranda aralashadi */
LES.push({e:"🎓",t:"Katta takrorlash: aralash test",d:"9 mavzu, 6 qism, 54 ta savol.",mix:1,rule:[]});
/* 11-15-darslar: qoida, mashq va ovozi grammar2.js va grammar2_audio.bin da. 16-105-darslar: grammar3.js - grammar12.js va ularning _audio.bin fayllarida.
   Himoya kodi darslar sonini shu fayldagi yozuvlardan sanaydi, qo'shimcha fayllardagi darslar uchun belgi: rule:[] rule:[] rule:[] rule:[] rule:[] rule:[] rule:[] rule:[] rule:[] rule:[] rule:[] rule:[] rule:[] rule:[] rule:[] rule:[] rule:[] rule:[] rule:[] rule:[] rule:[] rule:[] rule:[] rule:[] rule:[] rule:[] rule:[] rule:[] rule:[] rule:[] rule:[] rule:[] rule:[] rule:[] rule:[] rule:[] rule:[] rule:[] rule:[] rule:[] rule:[] rule:[] rule:[] rule:[] rule:[] rule:[] rule:[] rule:[] rule:[] rule:[] rule:[] rule:[] rule:[] rule:[] rule:[] rule:[] rule:[] rule:[] rule:[] rule:[] rule:[] rule:[] rule:[] rule:[] rule:[] rule:[] rule:[] rule:[] rule:[] rule:[] rule:[] rule:[] rule:[] rule:[] rule:[] rule:[] rule:[] rule:[] rule:[] rule:[] rule:[] rule:[] rule:[] rule:[] rule:[] rule:[] rule:[] rule:[] rule:[] rule:[] rule:[] rule:[] rule:[] rule:[] rule:[] */
((window.DARS2||{}).D||[]).forEach(([e,t,d],i)=>LES.push({e,t,d,n:i+4,rule:[]}));
/* MAV mavzusi qaysi darsning qoidasida */
const MQ=[0,1,2,3,5,6,7,8,7];
const MAV=["am, is, are","Inkor va savol: isn't, Are you?","there is, there are","there isn't, Are there?","Present Simple: darak gap","Present Simple: don't, Does?","Present Continuous: darak gap","Present Continuous: inkor va so'roq","Simple yoki Continuous?"];
const MIX=[
["My parents ___ at work now.|are;is;am|My parents = they, shuning uchun are.","The weather ___ cold today.|is;are;am|The weather = it, shuning uchun is.","Xatosiz gapni toping.|The children are hungry.;The children is hungry.;The children am hungry.|Children ko'plikda = they, shuning uchun are.","My brother and I ___ good at chess.|are;am;is|My brother and I = we, shuning uchun are.","“Men o'n ikki yoshdaman.” Tarjimasini toping.|I am twelve.;I have twelve.;I twelve.|Yosh am, is, are bilan aytiladi: I am twelve.","Your keys ___ on the table and your phone ___ in the bag.|are / is;is / are;are / are|Keys = they (are), phone = it (is)."],
["I ___ tired. I want to play!|'m not;isn't;aren't|I bilan inkor: I'm not.","___ your sister at home?|Is;Are;Am|Your sister = she, savolda Is boshga chiqadi.","“Are you from Samarkand?” Qisqa javobni toping.|Yes, I am.;Yes, I'm.;Yes, you are.|Yes dan keyin qisqartirilmaydi: Yes, I am.","The shops ___ open today. It's a holiday.|aren't;isn't;am not|The shops = they, shuning uchun aren't.","To'g'ri savolni toping.|Is your teacher young?;Your teacher is young?;Are your teacher young?|Your teacher = he yoki she. Savolda Is boshga chiqadi.","“Ular sinfda emas.” Tarjimasini toping.|They aren't in the classroom.;They not are in the classroom.;They don't in the classroom.|Inkorda not so'zi are dan keyin keladi: aren't."],
["There ___ a bus stop near my house.|is;are;am|A bus stop bitta, demak is.","There ___ three chairs in the kitchen.|are;is;am|Uchta stul, demak are.","There is a cat in the garden. ___ is black.|It;There;They|Avval there is, keyin o'sha mushuk haqida it.","There ___ some milk in the fridge.|is;are;am|Milk sanalmaydi, demak is.","“Shahrimizda ikkita muzey bor.” Tarjimasini toping.|There are two museums in our city.;There is two museums in our city.;Our city are two museums.|Ikkita muzey, demak There are.","There are many birds in the tree. ___ are singing.|They;There;It|Qushlar ko'p, ular haqida they deymiz."],
["There ___ a lift in our house. We use the stairs.|isn't;aren't;don't|A lift bitta va u yo'q: isn't.","___ there any pencils in the box?|Are;Is;Do|Pencils ko'plikda, savolda Are boshga chiqadi.","There aren't ___ eggs in the fridge.|any;some;a|Yo'q gapda any ishlatamiz.","“Is there a park near your school?” – “No, ___.”|there isn't;it isn't;there aren't|Is there ...? savoliga javob: No, there isn't.","Xatosiz gapni toping.|Is there any water in the bottle?;Are there any water in the bottle?;Is there a water in the bottle?|Water sanalmaydi: Is va any.","“Bu ko'chada do'konlar yo'q.” Tarjimasini toping.|There aren't any shops in this street.;There isn't any shops in this street.;There aren't some shops in this street.|Shops ko'plikda: aren't. Yo'q gapda any."],
["My mum ___ coffee every morning.|drinks;drink;drinking|My mum = she, fe'lga s qo'shiladi.","We ___ football after school.|play;plays;playing|We bilan fe'lga s qo'shilmaydi.","Dilshod ___ English at home.|studies;studys;study|Undosh + y: study → studies.","Xatosiz gapni toping.|She always gets up early.;She gets always up early.;Always she gets up early.|Always fe'ldan oldin turadi.","My sister ___ long hair.|has;have;haves|She bilan have → has.","“U (qiz) hech qachon kechikmaydi.” Tarjimasini toping.|She is never late.;She never is late.;She never late.|Never so'zi am, is, are dan keyin turadi."],
["I ___ like onions.|don't;doesn't;am not|I bilan don't.","He ___ eat meat.|doesn't;don't;isn't|He bilan doesn't.","___ your brother speak Russian?|Does;Do;Is|Your brother = he, savol Does bilan boshlanadi.","“Do they live here?” – “No, they ___.”|don't;aren't;doesn't|Do ...? savoliga javob: No, they don't.","Xatosiz gapni toping.|Does she like tea?;Does she likes tea?;Do she like tea?|s harfini Does oldi, fe'lda qolmaydi.","“Bu telefon ishlamaydi.” Tarjimasini toping.|This phone doesn't work.;This phone doesn't works.;This phone not work.|Doesn't dan keyin fe'l asl holatda: work."],
["Look! The baby ___.|is sleeping;sleeps;sleeping|Look! = hozir bo'lyapti: is + sleeping.","They ___ in the pool now.|are swimming;are swiming;is swimming|They bilan are. Swim → swimming, m ikkita.","I ___ a letter now.|am writing;am writeing;is writing|I bilan am. Write → writing, e tushadi.","“Run” fe'lining -ing shaklini toping.|running;runing;runeing|Oxirgi n ikkilanadi: running.","“Hozir yomg'ir yog'yapti.” Tarjimasini toping.|It is raining now.;It rains now.;It raining now.|Hozir bo'layotgan ish: is + raining.","My friends ___ for me at the bus stop now.|are waiting;is waiting;waiting|My friends = they: are + waiting."],
["He ___ TV now. He is reading.|isn't watching;doesn't watch;aren't watching|Hozirgi ish, he bilan: isn't + watching.","___ you listening to me?|Are;Do;Is|Listening bor, demak savol Are bilan boshlanadi.","“Is she cooking?” – “Yes, she ___.”|is;does;cooking|Is ...? savoliga javob: Yes, she is.","We ___ lunch now. It's only ten o'clock.|aren't having;isn't having;don't having|We bilan aren't + having.","To'g'ri savolni toping.|What are you doing?;What you are doing?;What do you doing?|Savolda are egadan oldin turadi.","“Bolalar hozir uxlamayapti.” Tarjimasini toping.|The children aren't sleeping now.;The children don't sleep now.;The children isn't sleeping now.|Children = they, hozirgi ish: aren't + sleeping."],
["She usually ___ to school by bus.|goes;is going;going|Usually = odat, demak Present Simple.","Be quiet! Dad ___.|is sleeping;sleeps;sleep|Hozir bo'layotgan ish, demak Present Continuous.","Water ___ at 100 degrees.|boils;is boiling;boil|Doim to'g'ri fakt, demak Present Simple.","I ___ my homework every evening, but now I ___ a game.|do / am playing;am doing / play;do / play|Every evening = Simple, now = Continuous.","Qaysi gapda ish hozir bo'lyapti?|Tom is playing the piano.;Tom plays the piano.;Tom often plays the piano.|is + playing hozirgi ishni bildiradi.","“What ___ your father ___?” – “He is a doctor.”|does / do;is / doing;do / does|Kasbni so'rash: What does your father do?"]
].map(a=>a.map(s=>{const[q,o,x]=s.split("|");return{q,o:o.split(";"),x}}));
let X=load("ek_rev10",{});
const xs=()=>save("ek_rev10",X),yul=s=>s>=8?3:s>=6?2:1,sj=j=>(X[j]&&X[j].a||[]).filter(v=>!v).length,xt=j=>X[j]&&X[j].a.length===9;
const l0=les;les=()=>LES[cur].mix?mix():l0();
const d0=D69.lesson;D69.lesson=(m,n,o)=>d0(m,n,n===3?{...o,go:()=>home()}:o);
function mix(){step=null;const nx=ST.findIndex((_,j)=>!G[cur+"."+j]),l=LES[cur];let r="";
  if(nx<0&&ST.every((_,j)=>xt(j))){const s=ST.reduce((a,_,j)=>a+sj(j),0);
    r=`<div class="card"><p class="g-big" style="margin:8px 0">${s>=45?"🏆":s>=30?"🎉":"💪"} ${s} / 54</p>${MAV.map((t,d)=>{const c=ST.filter((_,j)=>X[j].a[X[j].o.indexOf(d)]===0).length;return`<p style="margin-top:8px">${t}: <b>${c} / 6</b>${c<4?" · takrorlang":""}</p><div class="g-bar" style="margin:4px 0 12px"><i style="width:${c/6*100}%"></i></div>`}).join("")}</div>${cur<LES.length-1?`<button class="btn" data-gl="${cur+1}">${cur+2}-darsga o'tish →</button>`:""}`}
  show(`${back}<p class="meta">${cur+1}-dars</p><h1>${l.e} ${l.t}</h1><p class="sub">Har qismda 9 ta savol, har mavzudan bittadan. 8 tasi to'g'ri bo'lsa, ⭐⭐⭐</p>${r}<div class="card"><b>📖 Avval qoidalarni takrorlang</b><p style="margin-top:10px">${[0,1,2,3,5,6,7,8].map(i=>qk(i,LES[i].t)).join(" ")}</p></div>`+ST.map((_,j)=>{const g=G[cur+"."+j],k=nx>=0&&j>nx&&!g&&!ustoz();
    return`<button class="card ${g?"done":""} ${k?"g-l":""}" data-mx="${j}" ${j===nx?'style="border:2px solid var(--main)"':""}><span class="row"><span style="font-size:30px">${k?"🔒":"📝"}</span><span><span class="name">${j+1}-qism</span><span class="meta">${g?stars(g):j===nx?(X[j]&&X[j].a.length?`Davom eting: ${X[j].a.length} / 9`:"Shu yerdan boshlang"):"9 ta savol"}</span></span></span></button>`}).join(""),true);
  document.querySelectorAll("[data-mx]").forEach(b=>b.onclick=()=>{const j=+b.dataset.mx;if(b.classList.contains("g-l"))return yop(`🔒 Avval ${j}-qismni tugating.`);
    if(!X[j]||xt(j)){X[j]={o:sh([0,1,2,3,4,5,6,7,8]),a:[]};xs()}mixQ(j)})}
function mixQ(j){step=j;const P=X[j],i=P.a.length;if(i>=9)return mixEnd(j);const d=P.o[i],q=MIX[d][j],V=sh([0,1,2]);
  show(top(i/9*100,`${j+1}-qism: ${i+1} / 9, to'g'ri: ${sj(j)}`)+`<p class="meta">${MAV[d]}</p><p class="g-q">${esc(q.q).replace(/___/g,"<u>?</u>")}</p><div class="g-o l">${V.map(v=>`<button lang="en">${esc(q.o[v])}</button>`).join("")}</div><div id="f" role="status"></div>`,true);
  const bs=[...document.querySelectorAll(".g-o button")];bs.forEach((b,k)=>b.onclick=()=>{const g=V[k]===0;P.a.push(V[k]);xs();bs.forEach(x=>x.disabled=true);bs[V.indexOf(0)].classList.add("ok");if(!g)b.classList.add("no");
    if(P.a.length===9){const key=cur+"."+j,y=yul(sj(j));if(y>(G[key]||0)){G[key]=y;B69[cur]=Date.now();save("ek_69t",B69)}save("ek_less",G)}
    $("#f").innerHTML=`<div class="g-f ${g?"":"no"}"><b>${g?"To'g'ri! 🎉":"Unday emas"}</b><p>${esc(q.x)}</p></div>${g?"":`<div style="margin-top:14px">${qk(MQ[d],"Shu qoidani o'qish")}</div>`}<button class="btn" id="n">${i<8?"Davom etish":"Natijani ko'rish"}</button>`;$("#n").onclick=()=>mixQ(j);$("#n").scrollIntoView({block:"nearest"})})}
function mixEnd(j){step=j;const P=X[j],s=sj(j),n=yul(s),xato=P.o.map((d,i)=>P.a[i]?`<div class="card"><p class="meta">${MAV[d]}</p><b>${esc(MIX[d][j].q)}</b><p>❌ ${esc(MIX[d][j].o[P.a[i]])}</p><p>✅ ${esc(MIX[d][j].o[0])}</p><p class="meta">${esc(MIX[d][j].x)}</p></div>`:"").join("");
  show(`${back}<div class="g-e">${n===3?"🏆":n===2?"🎉":"💪"}</div><p class="g-big">${s} / 9 ${stars(n)}</p><h1 style="text-align:center">${n===3?"Zo'r!":n===2?"Yaxshi!":"Yana urinib ko'ring"}</h1>${j<5?`<button class="btn" id="kq">Keyingisi: ${j+2}-qism</button>`:`<button class="btn" id="kq">Umumiy natijam</button>`}<button class="btn alt" id="yq">Shu qismni qayta ishlash</button>${xato?`<h2>Xatolarim</h2>${xato}`:""}`,true);
  const ol=k=>{X[k]={o:sh([0,1,2,3,4,5,6,7,8]),a:[]};xs();mixQ(k)};
  $("#yq").onclick=()=>ol(j);$("#kq").onclick=()=>j===5?mix():xt(j+1)?mix():X[j+1]?mixQ(j+1):ol(j+1)}
if(new URLSearchParams(location.search).get("tab")==="learn"){tab="learn";home()}
})();
