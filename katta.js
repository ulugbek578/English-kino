/* Kompyuterda to'liq ekran. Telegram Desktop'da o'zi ochiladi, ⛶ tugmasi bilan yoqib-o'chiriladi, tanlov eslab qolinadi. Telefonda hech narsa o'zgarmaydi. */
(()=>{const st=document.createElement("style");
st.textContent="html.katta body{padding-top:calc(16px + var(--tg-content-safe-area-inset-top,0px) + var(--tg-safe-area-inset-top,0px))}@media(min-width:1000px){body{zoom:1.2}}@media(min-width:1500px){body{zoom:1.4}}#fsb{position:fixed;right:14px;bottom:92px;z-index:9;min-width:48px;height:48px;border:0;border-radius:24px;padding:0 14px;background:#223047;color:#f3f6fb;font:700 20px system-ui;cursor:pointer;box-shadow:0 3px 12px #0008}";
document.head.append(st);
const oqi=()=>{try{return localStorage.getItem("katta")}catch(e){return null}},yoz=v=>{try{localStorage.setItem("katta",v)}catch(e){}};
let n=0;const kut=setInterval(()=>{const w=window.Telegram&&Telegram.WebApp;if(++n>40)clearInterval(kut);if(!w||!w.initData)return;clearInterval(kut);
  if(!["tdesktop","macos"].includes(w.platform)||!w.isVersionAtLeast("8.0")||!w.requestFullscreen)return;
  const b=document.createElement("button");b.id="fsb";const chiz=()=>{document.documentElement.classList.toggle("katta",!!w.isFullscreen);b.textContent=w.isFullscreen?"✕":"⛶";b.title=w.isFullscreen?"Kichik oynaga qaytish":"To'liq ekran";b.setAttribute("aria-label",b.title)};
  b.onclick=()=>{if(w.isFullscreen){yoz("0");w.exitFullscreen()}else{yoz("1");w.requestFullscreen()}};
  document.body.append(b);w.onEvent("fullscreenChanged",chiz);chiz();if(!w.isFullscreen&&oqi()!=="0")try{w.requestFullscreen()}catch(e){}},250)})();

/* CEFR kursi sahifasida Writing 1.1, 1.2 va 2 bo'limlarini ulaydi */
if(/cefr\.html$/.test(location.pathname)){const s=document.createElement("script");s.src="writing12.js?v=3";document.head.append(s)}
