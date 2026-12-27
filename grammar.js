// 6–9-darslar: Present Simple va Present Continuous
// Mashq turlari (k): c = variant tanlash, w = yozish, o = so‘zlarni tartiblash, f = erkin yozish
// Javobda | belgisi: bir nechta to‘g‘ri javob. Qoidadagi *yulduzcha* ichidagi qism rangli chiqadi.
(function(){
const DAY=[["06:30","get up"],["07:00","have breakfast"],["08:00","study at school"],["13:00","have lunch"],["15:00","play football"],["18:00","do homework"],["20:00","read a book"],["22:00","sleep"]];
const TT=[["Dushanba","08:30 English, Maths, History, Sport"],["Seshanba","08:30 Russian, Maths, Biology, Art"],["Chorshanba","08:30 English, Physics, Maths, Music"],["Payshanba","08:30 History, Maths, English, IT"],["Juma","09:25 Maths, Geography, Russian"],["Har kuni","Darslar 12:00 da tugaydi"]];
const L=[
{t:"Present Simple: darak gap",i:"Har kuni, doim yoki odatda bo‘ladigan ishlar haqida gapiramiz.",
fm:[[["I · you · we · they","s"],["play","v"]],[["he · she · it","s"],["play","v"],["s","x"]]],
r:[["Odat","I *play* football every day.","Men har kuni futbol o‘ynayman."],["U haqida gapirsak, fe’lga s qo‘shamiz","She play*s* the piano.","U pianino chaladi."],["Doim to‘g‘ri fakt","The Sun rise*s* in the east.","Quyosh sharqdan chiqadi."]],
tb:["-s, -es yoki -ies?",[["Ko‘p fe’llar","work → work*s*, buy → buy*s*"],["-ch, -sh, -s, -x, -o","watch → watch*es*, go → go*es*"],["undosh + y","study → stud*ies*, fly → fl*ies*"],["Maxsus","have → *has*"]]],
fr:["Qanchalik tez-tez?",[["always","doim",100],["usually","odatda",80],["often","ko‘pincha",60],["sometimes","ba’zan",35],["never","hech qachon",0]],"Bu so‘zlar fe’ldan *oldin* turadi: She *often* reads. Lekin am, is, are dan *keyin* turadi: He is *always* late."],
bad:[["She play tennis.","She plays tennis."],["He studys English.","He studies English."],["I go always home early.","I always go home early."]],
e:[
{h:"Isinish: to‘g‘ri variantni tanlang",k:"c",q:[
["My father ___ to work by bus.",["go","goes","gos"],1,"My father = he. go → goes."],["We ___ in Tashkent.",["live","lives","living"],0,"We bilan fe’lga s qo‘shilmaydi."],["Dilnoza ___ her teeth every morning.",["brush","brushs","brushes"],2,"-sh bilan tugasa, es qo‘shamiz."],["The baby ___ at night.",["crys","cry","cries"],2,"Undosh + y: cry → cries."],["I ___ late for school.",["am never","never am","never"],0,"never am / is / are dan keyin turadi."]]},
{h:"he / she / it shaklini yozing",p:"Namuna: work → works",k:"w",q:["help helps","teach teaches","fly flies","go goes","have has","wash washes","carry carries","say says","do does","write writes","run runs","study studies","watch watches","sing sings","try tries","fix fixes","sleep sleeps","enjoy enjoys","catch catches","clean cleans","pass passes","speak speaks","cry cries","close closes"].map(s=>{const[a,b]=s.split(" ");return[a+" →",b]})},
{h:"Qavsdagi fe’lni to‘g‘ri yozing",k:"w",q:[["My mother (cook) ___ plov on Thursdays.","cooks"],["They (play) ___ chess after school.","play"],["Jasur (study) ___ in the evening.","studies"],["The shop (close) ___ at nine.","closes"],["I (drink) ___ green tea every day.","drink"],["Our teacher (have) ___ two sons.","has"],["We (need) ___ a new ball.","need"],["This bus (go) ___ to the market.","goes"],["You (speak) ___ English very well.","speak"]]},
{h:"So‘zlardan gap tuzing",p:"So‘zlarni tartib bilan bosing.",k:"o",q:[["Men doim erta turaman.","I always get up early."],["U hech qachon go‘sht yemaydi. (she)","She never eats meat."],["Biz ko‘pincha parkda yuguramiz.","We often run in the park."],["Yozda ba’zan juda issiq bo‘ladi.","It is sometimes very hot in summer.|In summer it is sometimes very hot."],["U odatda akasiga yordam beradi. (he)","He usually helps his brother."],["Ular odatda dushanba kuni suzadi.","They usually swim on Mondays.|On Mondays they usually swim."],["Avtobus doim kechikadi. (kech bo‘ladi)","The bus is always late."],["Opam ko‘pincha kechqurun kitob o‘qiydi.","My sister often reads in the evening.|In the evening my sister often reads."]]},
{h:"Qutidan fe’l tanlab, to‘liq gap yozing",p:"Namuna: We / plov on Fridays (often), cook → We often cook plov on Fridays.",bx:"read  brush  ride  have  take  visit  play  wash  snow",k:"w",q:[["We / books in the library (sometimes)","We sometimes read books in the library."],["She / her teeth at night (always)","She always brushes her teeth at night."],["He / a bike to school (often)","He often rides a bike to school."],["I / breakfast at seven (usually)","I usually have breakfast at seven."],["You / the bus to work (never)","You never take the bus to work."],["They / their grandparents on Sundays (usually)","They usually visit their grandparents on Sundays."],["She / the guitar in the evening (sometimes)","She sometimes plays the guitar in the evening."],["My father / the car on Saturdays (usually)","My father usually washes the car on Saturdays."],["It / in January (often)","It often snows in January."]]}]},

{t:"Present Simple: inkor va so‘roq",i:"«Yo‘q» desak don’t yoki doesn’t, savol bersak Do yoki Does yordamga keladi.",
fm:[[["I · you · we · they","s"],["don’t","h"],["play","v"]],[["he · she · it","s"],["doesn’t","h"],["play","v"]],[["Do","h"],["you · we · they","s"],["play","v"],["?","x"]],[["Does","h"],["he · she · it","s"],["play","v"],["?","x"]]],
r:[["Inkor","I *don’t* like milk.","Men sutni yoqtirmayman."],["Inkor","He *doesn’t* eat fish.","U baliq yemaydi."],["So‘roq","*Do* you speak English?","Siz inglizcha gapirasizmi?"],["So‘roq","*Does* she live here?","U shu yerda yashaydimi?"]],
tb:["Qisqa javoblar",[["Do you ...?","Yes, I *do*. / No, I *don’t*."],["Do they ...?","Yes, they *do*. / No, they *don’t*."],["Does he ...?","Yes, he *does*. / No, he *doesn’t*."],["Does it ...?","Yes, it *does*. / No, it *doesn’t*."]]],
bad:[["He doesn’t works.","He doesn’t work."],["Does she likes tea?","Does she like tea?"],["Do your brother play?","Does your brother play?"]],
tip:"Sirli qoida: s harfi bitta gapda bir marta keladi. Uni doe*s* olib qo‘ysa, fe’lda qolmaydi.",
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
fm:[[["I","s"],["am","h"],["play","v"],["ing","x"]],[["he · she · it","s"],["is","h"],["play","v"],["ing","x"]],[["you · we · they","s"],["are","h"],["play","v"],["ing","x"]]],
r:[["Hozir bo‘lyapti","She *is* cook*ing* dinner.","U kechki ovqat pishiryapti."],["Vaqtinchalik ish","We *are* learn*ing* about animals this week.","Bu hafta hayvonlar haqida o‘rganyapmiz."],["O‘zgarayotgan holat","The days *are* gett*ing* longer.","Kunlar uzayib boryapti."],["Kelishilgan reja","I *am* meet*ing* Aziz tomorrow.","Ertaga Aziz bilan uchrashaman."]],
tb:["-ing qanday qo‘shiladi?",[["Ko‘p fe’llar","work → work*ing*, buy → buy*ing*"],["Oxiri e: e tushadi","write → writ*ing*, make → mak*ing*"],["Bitta unli + bitta undosh","run → run*ning*, sit → sit*ting*"],["Maxsus","lie → l*ying*, die → d*ying*"]]],
tl:1,
tip:"Bu fe’llar odatda -ing olmaydi: *like, love, hate, want, need, know, understand, remember, forget, believe, mean, prefer*.",
bad:[["She reading now.","She is reading now."],["I am wanting tea.","I want tea."],["He is writeing.","He is writing."]],
e:[
{h:"Fe’lga -ing qo‘shing",p:"Namuna: read → reading",k:"w",q:["sleep sleeping","make making","swim swimming","dance dancing","cry crying","sit sitting","drive driving","put putting","open opening","lie lying","wait waiting","run running"].map(s=>{const[a,b]=s.split(" ");return[a+" →",b]})},
{h:"To‘liq gap yozing",p:"Namuna: I / eat an apple → I am eating an apple.",k:"w",q:[["He / wash the car","He is washing the car."],["We / wait for the bus","We are waiting for the bus."],["Laylo / draw a horse","Laylo is drawing a horse."],["The boys / run","The boys are running."],["I / write a letter","I am writing a letter."],["It / snow","It is snowing."],["You / speak very fast","You are speaking very fast."],["My parents / watch a film","My parents are watching a film."],["She / make a cake","She is making a cake."]]},
{h:"Simple yoki Continuous?",k:"c",q:[["Be quiet! The baby ___.",["sleeps","is sleeping"],1,"Hozir bo‘lyapti."],["My uncle ___ in a bank. It’s his job.",["works","is working"],0,"Doimiy ish."],["Look! That man ___ on the roof.",["is walking","walks"],0,"Look! — hozir ko‘rib turibmiz."],["I ___ your brother. He’s very funny.",["am knowing","know"],1,"know odatda -ing olmaydi."],["We usually ___ lunch at one o’clock.",["have","are having"],0,"usually — odat."],["Kamola ___ with her aunt this week.",["stays","is staying"],1,"this week — vaqtinchalik."],["The Sun ___ in the east.",["is rising","rises"],1,"Doim to‘g‘ri fakt."],["I ___ a glass of water, please.",["want","am wanting"],0,"want odatda -ing olmaydi."],["This is the song I ___ to at the moment.",["listen","am listening"],1,"at the moment — hozir."]]},
{h:"Qutidan fe’l tanlab, gap yozing",p:"Simple yoki Continuous ekanini o‘zingiz hal qiling. Namuna: They / a song now, sing → They are singing a song now.",bx:"read  play  know  sleep  stay  want  wait",k:"w",q:[["She / a magazine now","She is reading a magazine now."],["They / basketball at the moment","They are playing basketball at the moment."],["I / your phone number","I know your phone number."],["Shh! The baby / right now","The baby is sleeping right now."],["We / with our uncle this week","We are staying with our uncle this week."],["He / a new bike for his birthday","He wants a new bike for his birthday."],["I / for my friend now","I am waiting for my friend now."]]}]},

{t:"Present Continuous: inkor va so‘roq",i:"Inkorda not qo‘shamiz. So‘roqda am, is, are gap boshiga chiqadi.",
fm:[[["I","s"],["’m not","h"],["play","v"],["ing","x"]],[["he · she · it","s"],["isn’t","h"],["play","v"],["ing","x"]],[["you · we · they","s"],["aren’t","h"],["play","v"],["ing","x"]],[["Are","h"],["you","s"],["play","v"],["ing","x"],["?","x"]]],
r:[["Inkor","She *isn’t* listen*ing*.","U eshitmayapti."],["So‘roq","*Are* you watch*ing* TV?","Televizor ko‘ryapsizmi?"],["So‘roq so‘zi bilan","What *is* he do*ing*?","U nima qilyapti?"],["Reja haqida","*Are* you com*ing* on Friday?","Juma kuni kelasizmi?"]],
tb:["Qisqa javoblar",[["Are you ...?","Yes, I *am*. / No, I*’m not*."],["Is she ...?","Yes, she *is*. / No, she *isn’t*."],["Are they ...?","Yes, they *are*. / No, they *aren’t*."]]],
tip:"«Ha» javobi hech qachon qisqarmaydi: *Yes, she is.* Yes, she’s deb bo‘lmaydi.",
bad:[["Do you reading?","Are you reading?"],["He not is sleeping.","He isn’t sleeping."],["Yes, I’m.","Yes, I am."]],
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
.d6 input,.d6 textarea{font:inherit;font-size:17px;color:var(--ink);width:100%;min-height:50px;margin-top:10px;padding:10px 14px;background:var(--bg);border:2px solid var(--line);border-radius:12px}.d6 textarea{min-height:140px}.d6 input:disabled{opacity:1;-webkit-text-fill-color:var(--ink)}.d6 input.ok{border-color:var(--ok);background:var(--okbg)}.d6 input.no{border-color:var(--no);background:var(--nobg)}.d6 .f{font-weight:700;margin-top:10px}.d6 svg{width:100%;height:auto;display:block}`;
document.head.append(css);
const el=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e};
const rich=(t,c,x)=>{const e=el(t,c);x.split('*').forEach((p,i)=>e.append(i%2?el('b',0,p):p));return e};
const btn=(c,t,f)=>{const b=el('button',c,t);b.type='button';b.onclick=f;return b};
const norm=s=>s.toLowerCase().replace(/[’‘`ʼ´]/g,"'").replace(/n't\b/g,' not').replace(/'m\b/g,' am').replace(/'re\b/g,' are').replace(/'s\b/g,' is').replace(/[.?!,]/g,'').replace(/\s+/g,' ').trim();
const right=(v,r)=>r.split('|').some(z=>norm(z)==norm(v));
const nice=s=>s.replace(/\|/g,' / ').replace(/'/g,'’');
const say=t=>{try{speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(t.replace(/\*/g,'').replace(/’/g,"'"));u.lang='en-US';u.rate=.8;speechSynthesis.speak(u)}catch(e){}};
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
 const hero=el('div','bosh');hero.append(el('h2',0,(n+6)+'-dars. '+u.t),el('p',0,u.i));
 const st=el('div','st'),body=el('div');root.append(hero,st,body);
 const yopiq=a=>a>0&&!bor(n,a-1)&&!bor(n,a)&&!o.ustoz();
 const open=p=>{if(p&&yopiq(p-1))p=0;if(p&&!S['q'+n]){S['q'+n]=1;save();o.ball(katak(n))}at[n]=p;tabs();body.textContent='';p?exercise(p-1):rule();};
 const move=p=>{if(p&&yopiq(p-1))return o.xabar('🔒 Avval '+(p-1)+'-mashqni tugating.');open(p);scrollTo(0,0);st.querySelector('.on').scrollIntoView({block:'nearest',inline:'center'})};
 const tabs=()=>{const p=at[n]||0,x=st.scrollLeft;st.textContent='';const r=btn(p==0?'on':'','Qoida',()=>move(0));st.append(r);u.e.forEach((_,a)=>{const[d,,t]=cnt(a),ok=d==t||bor(n,a),b=btn(p==a+1?'on':ok?'fin':yopiq(a)?'yop':'',ok?(a+1)+' ✓':(yopiq(a)?'🔒 ':'')+(a+1),()=>move(a+1));b.setAttribute('aria-label',(a+1)+'-mashq');st.append(b)});st.scrollLeft=x};
 function rule(){
  const f=el('div','c');u.fm.forEach(r=>{const d=el('div','fm');r.forEach(([t,c])=>d.append(el('span',c,t)));f.append(d)});body.append(el('h3',0,'Formula'),f);
  if(u.tl){const c=el('div','c');c.innerHTML=TL;body.append(el('h3',0,'Farqi nimada?'),c)}
  const c=el('div','c');u.r.forEach(([k,en,uz])=>{const d=el('div','ex'),l=el('div');l.append(el('div','k',k),rich('div','e',en),el('div',0,uz));const b=btn('','🔊',()=>say(en));b.setAttribute('aria-label','Eshitish');d.append(l,b);c.append(d)});body.append(el('h3',0,'Misollar'),c);
  body.append(el('h3',0,u.tb[0]),tbl(u.tb[1]));
  if(u.fr){const c=el('div','c');u.fr[1].forEach(([w,z,v])=>{const d=el('div','fr'),l=el('div'),i=el('i');l.append(el('strong',0,w),el('br'),el('small',0,z));i.style.width=v+'%';d.append(l,i);c.append(d)});c.append(rich('p',0,u.fr[2]));body.append(el('h3',0,u.fr[0]),c)}
  if(u.tip)body.append(rich('div','tip',u.tip));
  const w=el('div','c');u.bad.forEach(([a,b])=>{const d=el('div','bad');const s=el('div');s.append('❌ ',el('s',0,a));const g=el('div');g.append('✅ ',el('strong',0,b));d.append(s,g);w.append(d)});body.append(el('h3',0,'Shu xatolardan saqlaning'),w,btn('b w','Mashqlarni boshlash',()=>move(1)))}
 function exercise(a){
  const x=u.e[a],end=el('div');body.append(el('h3',0,(a+1)+'-mashq. '+x.h));if(x.p)body.append(el('p','p',x.p));if(x.bx)body.append(el('div','bx',x.bx));if(x.tb)body.append(tbl(x.tb));
  const tick=()=>{const[d,k,t]=cnt(a),c=el('div','c'),g=el('div','g'),i=el('i');end.textContent='';i.style.width=d/t*100+'%';g.append(i);c.setAttribute('role','status');c.append(el('div','k','Bajarildi: '+d+' / '+t+(x.k=='f'?'':'  •  To‘g‘ri: '+k)),g);
   if(d==t){const y=x.k=='f'||k/t>=.9?3:k/t>=.6?2:1;if(y>bor(n,a)){S['b'+n+'.'+a]=y;save();o.ball(katak(n))}
    if(x.k!='f')c.append(el('div','e',k/t>=.9?'🏆 Barakalla!':k/t>=.7?'👍 Yaxshi natija!':'💪 Qoidani takrorlab, yana urinib ko‘ring.'));
    let D=0,K=0,T=0;u.e.forEach((_,b)=>{const q=cnt(b);D+=bor(n,b)?1:0;K+=q[1];T+=q[2]});
    if(a+1<N)c.append(btn('b w','Keyingi mashq',()=>move(a+2)));
    if(D==N){c.append(el('div','e','Dars tugadi. Natija: '+K+' / '+T));if(go)c.append(btn('b w',n<3?(n+7)+'-darsga o‘tish':'Darslar ro‘yxatiga qaytish',go))}}
   if(d)c.append(btn('w','Mashqni qayta ishlash',()=>{x.q.forEach((_,b)=>delete S[key(a,b)]);save();move(a+1)}));end.append(c);tabs()};
  const put=(b,v,ok)=>{S[key(a,b)]=[v,ok?1:0];save();tick()};
  const box=(b,t)=>{const c=el('div','c');c.append(el('div','e',(b+1)+'. '+t));body.append(c);return c};
  const fb=(c,ok,r,why)=>{c.append(el('div','f',ok?'✅ To‘g‘ri!':'❌ To‘g‘ri javob: '+r));if(why)c.append(el('div','p',why))};
  if(x.k=='c')x.q.forEach(([t,o,r,why],b)=>{const c=box(b,t),mark=v=>{bs.forEach(z=>z.disabled=true);bs[r].classList.add('ok');if(v!=r)bs[v].classList.add('no');fb(c,v==r,o[r],why)};
   const bs=o.map((z,i)=>btn('o',z,()=>{mark(i);put(b,i,i==r)}));c.append(...bs);const s=S[key(a,b)];if(s)mark(s[0])});
  if(x.k=='w'){const all=x.q.map(([t,r],b)=>{const c=box(b,t),R=[].concat(r),ins=R.map((_,j)=>{const i=el('input');i.setAttribute('aria-label',t+(j?' (javob)':''));i.autocomplete='off';i.autocapitalize='off';i.spellcheck=false;i.placeholder=R.length>1?(j?'Qisqa javob':'Savol'+(/^Do/.test(R[0])&&R[0].length<6?': Do yoki Does':'')):'Javobni yozing';c.append(i);return i});
    const mark=v=>{let ok=true;ins.forEach((i,j)=>{const g=right(v[j],R[j]);ok=ok&&g;i.value=v[j];i.disabled=true;i.className=g?'ok':'no'});fb(c,ok,R.map(nice).join('  |  '));return ok};const s=S[key(a,b)];if(s)mark(s[0]);
    return()=>{if(ins[0].disabled)return 0;const v=ins.map(i=>i.value);if(v.some(z=>!z.trim()))return 1;put(b,v,mark(v));return 0}});
   const h=el('p','p');h.setAttribute('role','status');body.append(btn('b w','Tekshirish',()=>{const l=all.reduce((s,f)=>s+f(),0);h.textContent=l?l+' ta javob hali yozilmagan.':''}),h)}
  if(x.k=='o')x.q.forEach(([t,r],b)=>{const c=box(b,t),r0=r.split('|')[0],end2=r0.slice(-1),w=r0.slice(0,-1).split(' '),mix=shuf(w.map((_,i)=>i),b*7+a+n*13+3),ln=el('div','ln'),bk=el('div','bk');let pick=[];
    const lab=i=>nice(i==0&&!/^I('|$)/.test(w[0])?w[0].toLowerCase():w[i]);
    const mark=(v,ok)=>{ln.textContent='';ln.append(el('span','e',v+end2));bk.remove();ch.remove();fb(c,ok,nice(r))};
    const ch=btn('b w','Tekshirish',()=>{const s=pick.map(lab).join(' '),v=s[0].toUpperCase()+s.slice(1),ok=right(v,r);mark(v,ok);put(b,v,ok)});
    const draw=()=>{ln.textContent='';bk.textContent='';pick.forEach((i,p)=>ln.append(btn('cp',lab(i),()=>{pick.splice(p,1);draw()})));mix.forEach(i=>{const z=btn('cp',lab(i),()=>{pick.push(i);draw()});z.disabled=pick.includes(i);bk.append(z)});ch.disabled=pick.length<w.length;ch.style.opacity=ch.disabled?.4:1};
    c.append(ln,bk,ch);const s=S[key(a,b)];if(s)mark(s[0],s[1]);else draw()});
  if(x.k=='f')x.q.forEach(([t,ph],b)=>{const c=box(b,t),i=el('textarea'),s=S[key(a,b)];i.setAttribute('aria-label',t);i.placeholder=ph;if(s)i.value=s[0];const h=el('p','p');c.append(i,btn('b w','Saqlash',()=>{if(!i.value.trim()){h.textContent='Avval gaplaringizni yozing.';return}put(b,i.value,1);h.textContent='Saqlandi.'}),h)});
  body.append(end);tick()}
 open(at[n]||0)}
window.D69={lesson};
})();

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
const ST=[["rule","📖","Qoida","3 ta qisqa ekran"],["pick","🎯","To'g'risini tanla","8 ta savol"],["build","🧩","Gap tuz","6 ta gap"],["find","🕵️","Xatoni top","6 ta gap"],["match","🔗","Juftini top","6 ta juftlik"],["fast","⚡","Tezkor o'yin","45 soniya"]];
let G=load("ek_less",{}),cur=null,step=null;
/* Qulf: oldingi dars tugamaguncha keyingisi yopiq. Boshlab qo'yilgan dars va ustoz (admin) uchun ochiq */
let D=load("ek_rev5",{ans:[],best:-1});
const ustoz=()=>!!(load("ek_me",{})||{}).adm;
const tugadi=i=>LES[i].rev?D.best>=0:ST.every((_,j)=>G[i+"."+j]);
const ochiq=i=>!i||tugadi(i-1)||(LES[i].rev?D.best>=0||D.ans.length>0:ST.some((_,j)=>G[i+"."+j]));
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
const top=(p,t)=>`${back}<div class="g-bar"><i style="width:${p}%"></i></div><p class="meta">${t}</p>`;
const old=learn;learn=()=>{cur=step=null;
  if(mode!=="lessons"){const m=mode;if(m==="tests")mode="lessons";old();mode=m;$(".chips").outerHTML=chips();return}
  show(`<h1>Grammar topshiriq</h1>${chips()}`+LES.map((l,i)=>{const s=ST.reduce((a,_,j)=>a+(G[i+"."+j]||0),0),k=!ochiq(i);
    return`<button class="card ${tugadi(i)?"done":""} ${k?"g-l":""}" data-gl="${i}"><span class="row"><span style="font-size:38px">${k?"🔒":l.e}</span><span><span class="meta">${i+1}-dars</span><span class="name" style="font-size:20px">${l.t}</span><span class="meta">${k?`${i}-dars tugagach ochiladi`:l.rev?(D.best>=0?`⭐ ${D.best} / ${REV.length}`:D.ans.length?`${D.ans.length} / ${REV.length} savol ishlandi`:l.d):s?`⭐ ${s} / 18`:l.d}</span></span></span></button>`}).join(""),false)};
/* ---------- 5-dars: 50 savollik takrorlash ---------- */
const togri=d=>REV.filter((q,i)=>(!d||q.d===d)&&D.ans[i]===q.a).length,saqla=()=>save("ek_rev5",D);
function rev(){step=null;const l=LES[cur],n=D.ans.length;if(n>=REV.length)return revEnd();
  show(`${back}<p class="meta">${cur+1}-dars</p><h1>${l.e} ${l.t}</h1><p class="sub">${l.d}</p>`+l.rule.map(([t,x])=>`<div class="card"><b>${t}</b><p lang="en">${x}</p></div>`).join("")+`<button class="btn" id="n">${n?`Davom etish: ${n+1}-savol`:"Testni boshlash"}</button>`,true);$("#n").onclick=()=>revQ()}
function revQ(){const i=D.ans.length;if(i>=REV.length)return revEnd();const q=REV[i];
  show(top(i/REV.length*100,`${i+1} / ${REV.length}, to'g'ri: ${togri()}`)+`<p class="g-q">${esc(q.q).replace("___","<u>?</u>")}</p><div class="g-o l">${q.o.map(x=>`<button lang="en">${esc(x)}</button>`).join("")}</div><div id="f" role="status"></div>`,true);
  const bs=[...document.querySelectorAll(".g-o button")];bs.forEach((b,k)=>b.onclick=()=>{D.ans.push(k);saqla();bs.forEach(x=>x.disabled=true);bs[q.a].classList.add("ok");const g=k===q.a;if(!g)b.classList.add("no");
    $("#f").innerHTML=`<div class="g-f ${g?"":"no"}"><b>${g?"To'g'ri! 🎉":"Unday emas"}</b><p>${esc(q.x)}</p></div><button class="btn" id="n">${i+1<REV.length?"Davom etish":"Natijani ko'rish"}</button>`;$("#n").onclick=revQ;$("#n").scrollIntoView({block:"nearest"})})}
function revEnd(){const s=togri(),n=REV.length;
  if(!D.done){D.done=1;D.best=Math.max(D.best,s);D.t=Date.now();saqla();
    for(let j=0;j<4;j++){const m=REV.filter(q=>q.d===j+1).length,k=cur+"."+j;G[k]=Math.max(G[k]||0,rate(togri(j+1),m))}save("ek_less",G)}
  show(`${back}<div class="g-e">${s>=45?"🏆":s>=30?"🎉":"💪"}</div><p class="g-big">${s} / ${n}</p><h1 style="text-align:center">${s>=45?"Zo'r!":s>=30?"Yaxshi!":"Yana mashq qiling"}</h1><p class="sub" style="text-align:center">Eng yaxshi natija: ${D.best} / ${n}</p><div class="card">${LES[cur].rule.map(([t],j)=>{const m=REV.filter(q=>q.d===j+1).length,c=togri(j+1);return`<p style="margin-top:8px">${t}: <b>${c} / ${m}</b></p><div class="g-bar" style="margin:4px 0 12px"><i style="width:${c/m*100}%"></i></div>`}).join("")}</div>${cur<LES.length-1?`<button class="btn" data-gl="${cur+1}">Keyingi dars →</button>`:""}${s<n?`<button class="btn" id="xt">Xatolarimni ko'rish</button>`:""}<button class="btn alt" id="qt">Testni qayta ishlash</button>`,true);
  $("#qt").onclick=()=>{D.ans=[];D.done=0;saqla();revQ()};
  if($("#xt"))$("#xt").onclick=()=>{show(`${back}<h1>Xatolarim</h1>`+REV.map((q,i)=>D.ans[i]===q.a?"":`<div class="card"><b>${i+1}. ${esc(q.q)}</b><p>❌ ${esc(q.o[D.ans[i]])}</p><p>✅ ${esc(q.o[q.a])}</p><p class="meta">${esc(q.x)}</p></div>`).join("")+`<button class="btn" id="n">Natijaga qaytish</button>`,true);$("#n").onclick=revEnd}}
function yangi(){step=null;const l=LES[cur],c=cur;show(`${back}<div id="d6"></div>`,true);
  D69.lesson($("#d6"),l.n,{ustoz,xabar:yop,go:()=>{if(c<LES.length-1){cur=c+1;les();scrollTo(0,0)}else home()},
    ball:a=>{let z=0;a.forEach((v,j)=>{const k=c+"."+j;if(v>(G[k]||0)){G[k]=v;z=1}});if(z){B69[c]=Date.now();save("ek_69t",B69);save("ek_less",G)}}})}
function les(){if(LES[cur].rev)return rev();if(LES[cur].n!=null)return yangi();step=null;const l=LES[cur],nx=ST.findIndex((_,j)=>!G[cur+"."+j]);
  show(`${back}<p class="meta">${cur+1}-dars</p><h1 lang="en">${l.e} ${l.t}</h1><p class="sub">${l.d}</p>`+ST.map((s,j)=>{const g=G[cur+"."+j],k=nx>=0&&j>nx&&!g;
    return`<button class="card ${g?"done":""} ${k?"g-l":""}" data-gs="${j}" ${j===nx?'style="border:2px solid var(--main)"':""}><span class="row"><span style="font-size:30px">${k?"🔒":s[1]}</span><span><span class="name">${j+1}. ${s[2]}</span><span class="meta">${g?stars(g):j===nx?"Shu yerdan davom eting":s[3]}</span></span></span></button>`}).join("")+(nx<0&&cur<LES.length-1?`<button class="btn" data-gl="${cur+1}">Keyingi dars →</button>`:""),true)}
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
const yop=t=>{let e=$("#gt");if(e)e.remove();e=document.createElement("div");e.id="gt";e.setAttribute("role","status");e.textContent=t;e.style.cssText="position:fixed;left:50%;bottom:110px;transform:translateX(-50%);background:var(--main);color:var(--on);font-weight:700;padding:12px 18px;border-radius:14px;width:max-content;max-width:90vw;z-index:9";document.body.append(e);setTimeout(()=>e.remove(),2500)};
const oh=home;home=()=>{if(tab==="learn"&&step!==null)les();else oh()};
document.addEventListener("click",e=>{const x=e.target.closest("button");if(x&&x.dataset.tab)cur=step=null},true);
document.addEventListener("click",e=>{const x=e.target.closest("button");if(!x)return;const d=x.dataset;
  if(d.gl){if(!ochiq(+d.gl)&&!ustoz())return yop(`🔒 Avval ${d.gl}-darsni to'liq tugating.`);cur=+d.gl;les()}
  else if(d.gs){const j=+d.gs;if(j&&!G[cur+"."+j]&&!G[cur+"."+(j-1)]&&!ustoz())return yop(`🔒 Avval "${ST[j-1][2]}" mashqini bajaring.`);run(j)}});
if(new URLSearchParams(location.search).get("tab")==="learn"){tab="learn";home()}
})();
