/* RO'YXATSIZ KIRISHNI TO'XTATADI. Har bir dars sahifasi boshida turadi.
   Ro'yxatdan o'tgan o'quvchiga hech narsa o'zgarmaydi. Telegramda, lekin ro'yxatsiz: ro'yxatga olib boradi. Oddiy brauzerda: kirish.html */
(()=>{try{
  const L=localStorage,S=sessionStorage;let m=null;try{m=JSON.parse(L.getItem("ek_me"))}catch(e){}
  if(m&&m.ism||S.getItem("ek_erkin"))return;
  const tg=/tgWebAppData=/.test(location.hash)||S.getItem("ek_u")||/tgWebAppData/.test(S.getItem("__telegram__initParams")||"");
  document.documentElement.style.display="none";location.replace(tg?"index.html"+(/tgWebAppData=/.test(location.hash)?location.hash:""):"kirish.html");
}catch(e){/* xotira yopiq bo'lsa, to'smaymiz */}})();
