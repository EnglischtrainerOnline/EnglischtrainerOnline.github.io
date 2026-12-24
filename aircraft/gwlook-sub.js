/* Shared look of the subject Gateways (24 Dec 2026): the same look as the IT English Gateway (gwlook.js), for the single-page subject Gateways and their covers.
   Same file in every subject Gateway and cover. Load at the end of <head>:  <script src="gwlook-sub.js" data-part="gw|cover"></script>
   What it adds: 1. the picture on an old CRT monitor (scanlines, glass, amber power light, channel number)  2. page title with a blinking amber cursor
   3. neon line under the menu  4. dark header with a grid floor  5. amber square on section labels  6. slow dot pulse on the cover.
   Colours: --gwa follows the Gateway's own accent (--accent), --gwm is amber. Appearance only; without this file everything still works. */
(function(){
"use strict";
if(window.GWLookSub) return;
var D=document,me=D.currentScript,part=me&&me.getAttribute("data-part")||"gw";
function mix(p,b){ return "color-mix(in srgb,var(--gwa) "+p+"%,"+(b||"var(--gwb)")+")"; }
var still="@media(prefers-reduced-motion:no-preference)";
var css=":root{--gwa:var(--accent,#00B2CA);--gwb:var(--bg,#0A0F14);--gwm:#F7A541}"
+"@keyframes gwlCur{50%{opacity:0}}@keyframes gwlOn{0%{transform:scale(.96,.02);filter:brightness(3)}55%{transform:scale(1,.05);filter:brightness(2.4)}100%{transform:none;filter:none}}@keyframes gwlLed{50%{opacity:.62}}"
+".gwl-fl{position:absolute;z-index:-1;left:-30%;right:-30%;bottom:-2px;height:150px;pointer-events:none;background:linear-gradient(90deg,"+mix(62)+" 1.5px,transparent 1.5px) 50% 0/56px 100%,linear-gradient(0deg,"+mix(62)+" 1.5px,transparent 1.5px) 0 100%/100% 30px;transform:perspective(170px) rotateX(58deg);transform-origin:50% 100%;opacity:.5;-webkit-mask:linear-gradient(0deg,#000,transparent 88%);mask:linear-gradient(0deg,#000,transparent 88%)}"
+"@media print{.gwl-tv,.gwl-fl,.gwl-band{display:none!important}h1::after,h1 span::after{display:none!important}nav.site{background-image:none!important}}";
var cur="content:'\\00a0\\00a0';background:linear-gradient(var(--gwm),var(--gwm)) 70% 58%/.42em .7em no-repeat;text-shadow:none;letter-spacing:0";
if(part==="gw"){
 css+="nav.site{border-bottom:2px solid transparent!important;background-image:linear-gradient(90deg,"+mix(20)+","+mix(90)+" 30%,var(--gwm) 50%,"+mix(90)+" 70%,"+mix(20)+")!important;background-size:100% 2px!important;background-position:0 100%!important;background-repeat:no-repeat!important;background-origin:border-box!important;background-clip:border-box!important}"
 +"header.ph{position:relative;isolation:isolate;overflow:hidden;border-bottom:1px solid "+mix(42)+"}header.ph .wrap{position:relative}"
 +"header.ph h1{text-shadow:0 0 24px color-mix(in srgb,var(--gwa) 38%,transparent)}header.ph h1>span::after,header.ph h1:not(:has(>span))::after{"+cur+"}"
 +still+"{header.ph h1>span::after,header.ph h1:not(:has(>span))::after{animation:gwlCur 1.2s steps(1) infinite}}"
 +"h2.sec::before{content:'';display:inline-block;width:9px;height:9px;margin-right:10px;background:var(--gwm);border-radius:2px;box-shadow:0 0 8px color-mix(in srgb,var(--gwm) 55%,transparent)}"
 +".side .gwl-tv{position:relative;box-sizing:border-box;width:clamp(230px,30vw,380px);padding:11px 11px 25px;border-radius:24px 24px 20px 20px;background:linear-gradient(180deg,"+mix(20,"#141c20")+","+mix(8,"#0a1013")+" 60%,"+mix(5,"#06090b")+");box-shadow:inset 0 1px 0 "+mix(46,"#39474d")+",inset 0 0 0 1px "+mix(24,"#0c1417")+",0 14px 30px rgba(0,0,0,.45),0 0 44px color-mix(in srgb,var(--gwa) 16%,transparent)}"
 +".gwl-s{position:relative;display:block;overflow:hidden;aspect-ratio:568/300;border-radius:20px/17px;background:"+mix(6)+";box-shadow:0 0 0 2px #03070a,0 0 0 3px "+mix(30,"#0c1417")+"}"
 +".gwl-s>a{display:block;width:100%;height:100%}.side .gwl-s img{display:block;width:100%;height:100%;aspect-ratio:auto;border-radius:0;object-fit:contain;padding:6px 0;background:transparent;transition:none}.side a:hover .gwl-s img,.side .gwl-s a:hover img{transform:none}"
 +".gwl-s::before,.gwl-s::after{content:'';position:absolute;inset:0;border-radius:inherit;pointer-events:none}.gwl-s::before{z-index:1;background:var(--gwa);mix-blend-mode:soft-light;opacity:.42}"
 +".gwl-s::after{z-index:2;background:linear-gradient(160deg,rgba(255,255,255,.13),rgba(255,255,255,.03) 24%,transparent 25%),repeating-linear-gradient(180deg,rgba(0,0,0,.24) 0 1px,transparent 1px 3px),radial-gradient(120% 120% at 50% 50%,transparent 58%,rgba(0,0,0,.6));box-shadow:inset 0 0 26px rgba(0,0,0,.65)}"
 +".gwl-tv i{position:absolute;bottom:9px;font-style:normal;pointer-events:none}.gwl-led{right:24px;width:17px;height:7px;border-radius:2px;background:var(--gwm);box-shadow:0 0 10px var(--gwm)}.gwl-ch{left:24px;bottom:5px!important;font:500 11px/15px 'IBM Plex Mono',ui-monospace,monospace;color:"+mix(62,"#93A8B8")+"}"
 +still+"{.gwl-s{animation:gwlOn .5s cubic-bezier(.2,.8,.2,1)}.gwl-led{animation:gwlLed 4s ease-in-out infinite}}"
 +"@media(max-width:719px){.side .gwl-tv{width:min(46vw,200px);padding:8px 8px 20px;border-radius:18px 18px 14px 14px}.gwl-tv i{bottom:6px}.gwl-led{right:16px;width:12px;height:5px}.gwl-ch{left:16px;bottom:3px!important;font-size:9px}}";
} else {
 css+="body{isolation:isolate}body::after{content:'';position:absolute;inset:0;z-index:-1;background:radial-gradient(circle,color-mix(in srgb,var(--gwa) 62%,transparent) 1.3px,transparent 1.9px) 0 0/30px 30px;-webkit-mask-image:linear-gradient(to bottom,#000 0%,#000 60%,transparent 100%);mask-image:linear-gradient(to bottom,#000 0%,#000 60%,transparent 100%);pointer-events:none;opacity:.3}"
 +still+"{body::after{animation:gwlDot 6s ease-in-out infinite alternate}}@keyframes gwlDot{from{opacity:0}to{opacity:1}}"
 +"h1{text-shadow:0 0 24px color-mix(in srgb,var(--gwa) 38%,transparent)}h1 span::after{"+cur+"}"+still+"{h1 span::after{animation:gwlCur 1.2s steps(1) infinite}}"
 +".gwl-band{position:relative;isolation:isolate;overflow:hidden;height:96px;margin:20px calc(50% - 50vw) 0;border-bottom:1px solid "+mix(42)+"}.clouds{margin-top:40px!important}";
}
var st=D.createElement("style"); st.id="gwlSubCss"; st.dataset.nt="1"; st.textContent=css; D.head.appendChild(st);
var n=0;
function tv(side){ if(side.querySelector(".gwl-tv")) return; var b=D.createElement("div"),s=D.createElement("div"); b.className="gwl-tv"; s.className="gwl-s"; b.setAttribute("aria-hidden","false");
 while(side.firstChild) s.appendChild(side.firstChild); b.appendChild(s); n++; b.insertAdjacentHTML("beforeend",'<i class="gwl-ch" aria-hidden="true">CH '+(n<10?"0":"")+n+'</i><i class="gwl-led" aria-hidden="true"></i>'); side.appendChild(b); }
function start(){
 D.head.appendChild(st);
 if(part==="gw"){ [].forEach.call(D.querySelectorAll("header.ph"),function(h){ if(!h.querySelector(".gwl-fl")) h.insertAdjacentHTML("beforeend",'<div class="gwl-fl" aria-hidden="true"></div>'); var s=h.querySelector(".side"); if(s) tv(s); }); }
 else { var z=D.querySelector(".hero"); if(z&&!D.querySelector(".gwl-band")) z.insertAdjacentHTML("afterend",'<div class="gwl-band" aria-hidden="true"><div class="gwl-fl"></div></div>'); }
}
if(D.readyState==="loading") D.addEventListener("DOMContentLoaded",start); else start();
window.GWLookSub=true;
})();
