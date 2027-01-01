/* Obere Menüleiste der Fach-Gateways: Palettenknopf (Farbwähler) und feste Plätze für Popcorn und Palette. Eine Datei für alle, liegt im Hauptordner.
   Aus gateway-color.js des IT English Gateway abgeleitet; gleicher Speicher (gwColor, gtSet1), daher gilt eine Farbe in allen Gateways. data-accent = eigene Farbe des Gateways ("Standard").
   In den großen Gateways läuft die Seite in einem Rahmen; lesson-themes.js (GWThemes) liegt dann im Fenster darüber. */
(function(){
"use strict";
if(window.GWColor) return;
var ACC=(document.currentScript&&document.currentScript.getAttribute("data-accent"))||"#00B2CA";
try{ if(window.parent!==window&&parent.document.getElementById("f")){ Object.defineProperty(window,"GWThemes",{configurable:true,get:function(){ return parent.GWThemes; }}); var fwd=function(){ try{ window.dispatchEvent(new Event("gt:change")); }catch(e){} }; parent.addEventListener("gt:change",fwd); window.addEventListener("pagehide",function(){ parent.removeEventListener("gt:change",fwd); }); } }catch(e){}
var KEY="gwColor",SET="gtSet1",R=document.documentElement,D="gateway";
var IDS="YYb6zdyHMw8FkhTxFJfbpL 1JGVg9jBjp8BBEVAnxe1ub 9bEhtrpBqLRrKeee9eVdfz Uu4c8RZk7quBxXrDeNjnW8 FiVpvLAAVMFx1dZCpcR9gq BZhck6PqPRXEBiGz74rZHp H8NatZ5BTiHAU3mwk8SjVW QEoNHiH9bU2H7NkDoy3TjH Y8srzT8qu4ak1VG5XDa9Pt 583ry4XUFrSfPpP2jvD4Eq SGSNdBXce9CyQE4Rio1XhN".split(" ");
var FAV=[["","Standard",ACC],["azure","Blau","#2E9BFF"],["ice-blue","Eisblau","#C5E9FF"],["turquoise","Türkis","#40D9C8"],["status-green","Grün","#57CE5F"],["lime","Limette","#A8E63C"],["sunshine","Gelb","#FFD83A"],["tangerine","Orange","#FF8A1F"],["fire-engine","Rot","#F14346"],["hot-pink","Pink","#FF4FA6"],["violet","Violett","#9A6BFA"],["silver","Silber","#C4CCD4"]];
var GW=/^#?(?:(.*?)-)?gcol-([a-z0-9-]+)-gdes-([a-z0-9-]+)-([a-z0-9]+)$/;
function get(k){ try{ return JSON.parse(localStorage.getItem(k)||"null"); }catch(e){ return null; } }
function put(k,v){ try{ localStorage.setItem(k,JSON.stringify(v)); }catch(e){} }
var cur=get(KEY); if(!cur||typeof cur.c!=="string"||typeof cur.d!=="string") cur=null;
/* Wahl in die Einstellungen von lesson-themes.js schreiben. all: auch für Break Time und Party */
function seed(all){ var o=get(SET),n=o||{id:D,co:"",cz:{id:D,co:""}}; if(!n.cz) n.cz={id:D,co:""}; if(!n.pg) n.pg={}; n.pg.id=cur.d; n.pg.co=cur.c; if(all||!o){ n.co=cur.c; n.cz.co=cur.c; } put(SET,n); return n; }
function live(n){ var e; try{ e=new StorageEvent("storage",{key:SET,newValue:JSON.stringify(n)}); }catch(x){ return; } window.dispatchEvent(e); }
/* Farbe aus der Adresse übernehmen und den Zusatz entfernen, bevor andere Skripte den Hash lesen */
function fromLink(){ var h=location.hash,m=h.match(GW); if(!m) return false;
  h=m[1]?"#"+m[1]:"";
  try{ history.replaceState(history.state,"",location.pathname+location.search+h); }catch(e){ try{ location.hash=h; }catch(x){} }
  var t=parseInt(m[4],36); if(cur&&!(t>cur.t)) return false; cur={c:m[2]==="0"?"":m[2],d:m[3]||D,t:t}; put(KEY,cur); return true; }
var fresh=fromLink();
if(!cur){ var o0=get(SET); if(o0&&o0.pg&&(o0.pg.co||o0.pg.id&&o0.pg.id!==D)){ cur={c:o0.pg.co||"",d:o0.pg.id||D,t:Date.now()}; put(KEY,cur); } }
if(cur) seed(fresh);
window.addEventListener("hashchange",function(){ if(fromLink()) live(seed(true)); },true);
/* erst zeigen, wenn die Farben da sind, damit die Seite nicht kurz in Cyan aufblitzt */
if(cur&&(cur.c||cur.d!==D)){ R.classList.add("gwc-w"); var t0=Date.now(),wait=setInterval(function(){ if(window.GWThemes||Date.now()-t0>2500){ clearInterval(wait); R.classList.remove("gwc-w"); } },16); }

function choose(c){ cur={c:c,d:c?(cur?cur.d:D):D,t:Date.now()}; put(KEY,cur); live(seed(true)); mark(); }
/* Auswahl in der Timer-Leiste oder in einem anderen Fenster */
window.addEventListener("gt:change",function(){ var o=get(SET),p=o&&o.pg; if(p){ var c=p.co||"",d=p.id||D; if(cur?c!==cur.c||d!==cur.d:c||d!==D){ var other=!cur||c!==cur.c; cur={c:c,d:d,t:Date.now()}; put(KEY,cur); if(other) live(seed(true)); } } mark(); });
/* Spielseiten (data-canvas am Skript): was Skripte in Cyan auf eine Zeichenfläche malen, bekommt die Gateway-Farbe; dunkle Blautöne ihren Farbton. Andere Farben bleiben */
if(document.currentScript&&document.currentScript.hasAttribute("data-canvas")&&window.CanvasRenderingContext2D) (function(){
  var memo={},A=null,seen="";
  function hsl(r,g,b){ r/=255; g/=255; b/=255; var x=Math.max(r,g,b),n=Math.min(r,g,b),d=x-n,l=(x+n)/2,h=0; if(d) h=x===r?((g-b)/d+6)%6:x===g?(b-r)/d+2:(r-g)/d+4; return [h*60,d?d/(1-Math.abs(2*l-1)):0,l]; }
  function lead(){ var T=window.GWThemes,k=T?T.cur().id:""; if(k!==seen){ seen=k; memo={}; A=T&&!T.cur().base?hsl.apply(0,T.cur().col[0]):null; } return A; }
  function map(v){ if(typeof v!=="string"||!lead()) return v; if(memo[v]!==undefined) return memo[v]; var m,c=null,o=v,a=1;
    if((m=v.match(/^#([0-9a-f]{3,8})$/i))){ m=m[1]; if(m.length<5) m=m.replace(/./g,"$&$&"); c=[0,2,4].map(function(i){ return parseInt(m.substr(i,2),16); }); if(m.length>6) a=parseInt(m.substr(6,2),16)/255; }
    else if(/^rgba?\(/i.test(v)&&(m=v.match(/[\d.]+/g))&&m.length>2){ c=[+m[0],+m[1],+m[2]]; if(m[3]!=null) a=+m[3]; }
    if(c){ var z=hsl(c[0],c[1],c[2]),dark=z[2]<.3; if(z[1]>.2&&z[0]>=(dark?170:178)&&z[0]<=(dark?225:200)){ var l=dark?z[2]:z[2]<.396?A[2]*z[2]/.396:A[2]+(1-A[2])*(z[2]-.396)/.604; o="hsla("+A[0].toFixed(1)+","+(100*z[1]*Math.min(1,A[1]*1.05)).toFixed(1)+"%,"+(100*l).toFixed(1)+"%,"+a+")"; } }
    return memo[v]=o; }
  ["fillStyle","strokeStyle","shadowColor"].forEach(function(k){ var P=CanvasRenderingContext2D.prototype,D0=Object.getOwnPropertyDescriptor(P,k); if(D0&&D0.set&&D0.configurable) Object.defineProperty(P,k,{configurable:true,enumerable:D0.enumerable,get:D0.get,set:function(v){ D0.set.call(this,map(v)); }}); });
  var G=window.CanvasGradient&&CanvasGradient.prototype,ac=G&&G.addColorStop; if(ac) G.addColorStop=function(p,v){ return ac.call(this,p,map(v)); };
  /* nach dem Laden einmal alles umfärben: lesson-themes.js läuft hier vor den Spielskripten. Vorgemalte Kulissen erneuern die Spiele selbst bei gt:change */
  document.addEventListener("DOMContentLoaded",function(){ if(cur&&(cur.c||cur.d!==D)) live(seed()); });
})();
/* Links zu anderen Gateway-Teilen bekommen die Farbe mit */
function link(e){ var a=e.target&&e.target.closest&&e.target.closest("a[href*='claude.ai/']"); if(!a) return; if(!cur&&document.getElementById("gwcol")) cur={c:"",d:D,t:Date.now()}; /* Startseite: auch "Standard" weitergeben */ if(!cur) return; var h=a.getAttribute("href"),m=h.match(/artifact\/([A-Za-z0-9]+)/); if(!m||IDS.indexOf(m[1])<0) return;
  var u=h.split("#")[0],n=h.slice(u.length+1),x=GW.exec(n); if(x) n=x[1]||""; a.setAttribute("href",u+"#"+(n?n+"-":"")+"gcol-"+(cur.c||"0")+"-gdes-"+cur.d+"-"+cur.t.toString(36)); }
["pointerdown","click","auxclick","contextmenu"].forEach(function(n){ document.addEventListener(n,link,true); });
document.addEventListener("keydown",function(e){ if(e.key==="Enter") link(e); },true);

var st=document.createElement("style"); st.dataset.nt="1"; st.textContent=
'html.gwc-w body{opacity:0!important}'+
/* Popcorn und Palette sitzen immer oben rechts, auch wenn das Menü bei langen Namen in die zweite Zeile rutscht */
'@media(min-width:721px){nav.site .wrap,nav.gnav .in{position:relative!important;flex-wrap:wrap!important;padding:4px calc(var(--gwp,24px) + 120px) 4px var(--gwp,24px)!important;min-height:70px!important;box-sizing:border-box}nav.site .wrap{--gwp:20px}nav.site .wrap>.gameTab,nav.gnav .in>.gameTab{position:absolute!important;top:0!important;margin:0!important;right:calc(var(--gwp,24px) + 60px)!important}nav.site .wrap>.gwcTab,nav.gnav .in>.gwcTab{right:var(--gwp,24px)!important}nav.site ul a.nl{padding:0 15px}nav.site .nlwrap a.nl{padding:0 0 0 15px}nav.gnav ul .nl,nav.gnav ul summary{padding-left:15px!important}}'+
'nav.gnav{border-bottom:2px solid transparent!important;background-image:linear-gradient(90deg,color-mix(in srgb,var(--gwb) 20%,transparent),color-mix(in srgb,var(--gwb) 90%,transparent) 30%,#F7A541 50%,color-mix(in srgb,var(--gwb) 90%,transparent) 70%,color-mix(in srgb,var(--gwb) 20%,transparent))!important;background-size:100% 2px!important;background-position:0 100%!important;background-repeat:no-repeat!important;background-origin:border-box!important;background-clip:border-box!important;--gwb:var(--th-a,'+ACC+')}'+
'@media(max-width:720px){nav .gameTab.gwcTab{right:calc(max(16px,env(safe-area-inset-right)) + 54px)!important}nav.gnav .brand,nav.site .brand{padding-right:118px!important;white-space:normal!important;line-height:1.25!important;flex:1 1 100%}}@media(max-width:420px){nav.gnav .brand,nav.site .brand{font-size:15px!important}}'+
/* Kursinfos-Knopf und Handy-Menue wie im IT English Gateway: umbrechen, Reiter verdecken keine Eintraege */
'nav.gnav li.kurs .nlwrap{background:#2f353d}nav.gnav li.kurs .nlwrap:hover{background:#3d444e}nav.gnav li.kurs .nlwrap:not(.on) :is(a.nl,.nl-caret){color:var(--lt-text)}'+
'@media(min-width:721px) and (max-width:1100px){:is(nav.site,nav.gnav) .gameTab{height:42px!important;border-radius:0 0 18px 18px!important}:is(nav.site,nav.gnav) .gameTab svg{margin-top:0!important}:is(nav.site,nav.gnav) ul{max-width:none}}'+
'@media(max-width:720px){nav.gnav .in{padding-top:4px!important;padding-bottom:6px!important;min-height:56px}nav.gnav ul{flex-wrap:wrap!important;overflow:visible!important;border-radius:16px!important}nav.gnav ul>li>.nl{border-radius:0!important}:is(nav.site,nav.gnav) .gameTab{height:42px!important;border-radius:0 0 18px 18px!important}:is(nav.site,nav.gnav) .gameTab svg{margin-top:0!important}}'+
'.gwcP{position:fixed;z-index:100002;width:min(430px,calc(100vw - 16px));overflow-y:auto;overscroll-behavior:contain;box-sizing:border-box;padding:14px;border:1px solid var(--th-a,'+ACC+');border-radius:16px;background:#0A0F14;color:#fff;color-scheme:dark;text-align:left;font:400 15px/1.4 Outfit,system-ui,sans-serif;letter-spacing:normal;text-transform:none;box-shadow:0 24px 60px #000b}.gwcP[hidden]{display:none}.gwcP *{box-sizing:border-box}'+
'.gwcP h2{margin:0 0 2px;font:600 18px/1.3 Outfit,system-ui,sans-serif;color:#fff;letter-spacing:normal;text-transform:none}.gwcP p{margin:0 0 12px;font-size:14px;color:#b9c9d4}.gwcG{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px}'+
'.gwcP button,.gwcP select{margin:0;min-height:44px;border:1px solid #33485a;border-radius:10px;background:#141f2a;color:#fff;font:500 15px/1.2 Outfit,system-ui,sans-serif;letter-spacing:normal;text-transform:none;cursor:pointer;box-shadow:none}.gwcP select{width:100%;padding:0 10px}'+
'.gwcC{display:flex;align-items:center;gap:9px;width:100%;padding:0 10px;text-align:left}.gwcC i{flex:none;width:20px;height:20px;border-radius:50%;background:var(--k)}.gwcC span{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.gwcP .gwcC:hover{border-color:var(--k)}.gwcP .gwcC[aria-pressed=true]{border-color:var(--k);box-shadow:inset 0 0 0 1px var(--k);font-weight:600}.gwcC[aria-pressed=true] i{box-shadow:0 0 0 2px #0A0F14,0 0 0 4px #fff}'+
'.gwcL{grid-template-columns:repeat(2,minmax(0,1fr))}.gwcM{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:8px;margin:14px 0 8px;padding-top:14px;border-top:1px solid #243443}.gwcM button{padding:0 16px}.gwcP :focus-visible{outline:3px solid #fff;outline-offset:2px}'+
'.gwsw .gwsw-menu a.gwsw-item.gwsw-now{--gn:var(--th-a,'+ACC+')!important}.gwsw .gwsw-now .gwsw-dot{background:var(--th-a,'+ACC+')!important}'+
/* Sieben Einträge in der Menüleiste (seit 1.1.2027 wie im IT English Gateway: Erstellen, Kursinfos, Lernweg, Sprache, Themenpool, Üben): schmalere Abstände, damit die Leiste neben Name und Reitern Platz hat */
'@media(min-width:721px){:is(nav.gnav,nav.site) ul>li>a.nl{padding:0 9px!important}:is(nav.gnav,nav.site) .nlwrap a.nl{padding:0 0 0 9px!important}:is(nav.gnav,nav.site) .nl-caret{width:22px!important;padding:0 5px 0 0!important}}'+
/* In den Gateways steht der Name zweizeilig (wie auf den Startseiten), damit die sieben Einträge daneben in eine Zeile passen */
'@media(min-width:721px){nav.site .brand{flex:0 1 auto!important;white-space:normal!important;line-height:1.15!important}nav.site .brand span{display:block}}'+
'@media(min-width:721px) and (max-width:899px){:is(nav.gnav,nav.site) ul>li>a.nl{padding:0 7px!important;font-size:14px!important}:is(nav.gnav,nav.site) .nlwrap a.nl{padding:0 0 0 7px!important;font-size:14px!important}}'+
'@media(max-width:380px){.gwcG{grid-template-columns:repeat(2,minmax(0,1fr))}}@media print{.gwcP,.gwcTab{display:none!important}}';
document.head.appendChild(st);
var IC='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3a9 9 0 1 0 0 18c1.6 0 2.2-1.1 1.7-2.3-.6-1.5.3-2.7 1.9-2.7H18a3 3 0 0 0 3-3.2C20.7 7.3 16.8 3 12 3z"/><circle cx="7.5" cy="11.5" r=".9"/><circle cx="10.5" cy="7.5" r=".9"/><circle cx="15" cy="8" r=".9"/></svg>';
var tab,box,from;
function now(){ return cur?cur.c:""; }
function name(){ var c=now(),f=FAV.filter(function(x){ return x[0]===c; })[0]; if(!c&&cur&&cur.d!==D) return "aus dem Design"; if(f) return f[1]; var T=window.GWThemes,x=T&&T.colors.filter(function(z){ return z.id===c; })[0]; return x?x.name:c; }
function chip(id,n,k){ return '<button type="button" class="gwcC" data-c="'+id+'" style="--k:'+k+'" aria-pressed="false" title="'+n+'"><i></i><span>'+n+'</span></button>'; }
function mark(){ var c=now(),own=!c&&cur&&cur.d!==D; if(box) [].forEach.call(box.querySelectorAll("[data-c]"),function(x){ x.setAttribute("aria-pressed",String(!own&&x.dataset.c===c)); }); if(tab){ tab.title="Gateway-Farbe: "+name(); tab.setAttribute("aria-label","Gateway-Farbe ändern. Jetzt: "+name()); } }
function group(){ var g=box.querySelector("select").value,T=window.GWThemes; box.querySelector(".gwcL").innerHTML=T&&g?T.colors.filter(function(x){ return x.set===g; }).map(function(x){ return chip(x.id,x.name,T.css(x.col[0])); }).join(""):""; mark(); }
function build(){
  box=document.createElement("section"); box.className="gwcP"; box.hidden=true; box.id="gwcPanel"; box.lang="de"; box.setAttribute("aria-label","Gateway-Farbe");
  box.innerHTML='<h2>Gateway-Farbe</h2><p>Gilt für alle Seiten und Tools, nur in deinem Browser.</p><div class="gwcG">'+FAV.map(function(f){ return chip(f[0],f[1],f[2]); }).join("")+'</div><div class="gwcM"><select aria-label="Mehr Farben: Gruppe wählen"></select><button type="button" data-z>Zufall</button></div><div class="gwcG gwcL"></div>';
  document.body.appendChild(box);
  box.addEventListener("click",function(e){ var b=e.target.closest("button"); if(!b) return; if(b.dataset.c!=null) choose(b.dataset.c); else { var T=window.GWThemes; if(!T) return; var L=T.colors.filter(function(x){ return x.id&&x.id!==now(); }),x=L[Math.random()*L.length|0]; choose(x.id); box.querySelector("select").value=x.set; group(); } });
  box.querySelector("select").addEventListener("change",group);
  ["keydown","keyup","keypress"].forEach(function(n){ box.addEventListener(n,function(e){ if(e.key==="Escape"&&n==="keydown") close(true); e.stopPropagation(); }); });
}
function open(b){ if(!box) build(); from=b; var s=box.querySelector("select"),T=window.GWThemes; if(T&&!s.options.length){ var G=[]; T.colors.forEach(function(x){ if(x.set&&G.indexOf(x.set)<0) G.push(x.set); }); s.innerHTML='<option value="">Alle '+(T.colors.length-1)+' Farben: Gruppe wählen</option>'+G.map(function(g){ g=g.replace(/&/g,"&amp;"); return "<option>"+g+"</option>"; }).join(""); }
  [].forEach.call(document.querySelectorAll("nav .submenu"),function(m){ m.hidden=true; }); [].forEach.call(document.querySelectorAll("nav [aria-expanded=true]"),function(x){ x.setAttribute("aria-expanded","false"); }); [].forEach.call(document.querySelectorAll("nav details[open]"),function(d){ d.open=false; });
  box.hidden=false; if(tab) tab.setAttribute("aria-expanded","true"); mark(); place(); }
function place(){ if(!box||box.hidden) return; var r=from.getBoundingClientRect(),W=R.clientWidth,H=window.innerHeight,top=Math.min(r.bottom+8,H-260); if(top<8) top=8; box.style.top=top+"px"; box.style.maxHeight=(H-top-12)+"px"; box.style.left=Math.max(8,Math.min(r.right-box.offsetWidth,W-box.offsetWidth-8))+"px"; }
function close(back){ if(!box||box.hidden) return; box.hidden=true; if(tab) tab.setAttribute("aria-expanded","false"); if(back&&from) from.focus(); }
function flip(e){ if(box&&!box.hidden) close(); else { open(e.currentTarget); if(!e.detail) box.querySelector("button").focus(); } }
function init(){
  var g=document.querySelector("nav .gameTab:not(.gwcTab)");
  if(g&&!tab){ tab=document.createElement("button"); tab.type="button"; tab.className="gameTab gwcTab"; tab.innerHTML=IC; tab.setAttribute("aria-expanded","false"); tab.setAttribute("aria-haspopup","true"); g.parentNode.insertBefore(tab,g.nextSibling); tab.addEventListener("click",flip); }
  mark();
}
document.addEventListener("pointerdown",function(e){ if(box&&!box.hidden&&!box.contains(e.target)&&!(e.target.closest&&e.target.closest(".gwcTab"))) close(); },true);
document.addEventListener("keydown",function(e){ if(e.key==="Escape") close(true); });
window.addEventListener("resize",place); window.addEventListener("hashchange",function(){ close(); });
if(document.readyState==="loading") document.addEventListener("DOMContentLoaded",init); else init();
window.GWColor={get:function(){ return cur; },set:choose,favourites:FAV};
})();

/* KOMPAKTE SEITENKÖPFE (Wunsch von Kip, 1.1.2027, wie im IT English Gateway, dort gwlook.js Abschnitt 8):
   Die Einleitung unter dem Titel (p.sub, p.disc) zeigt zwei Zeilen; „Mehr lesen“ öffnet den Rest. Am Text wird nichts gelöscht.
   Breite Bildschirme mit dem Monitor neben dem Text: sechs Zeilen, weil dort der Monitor die Höhe des Kopfes bestimmt. Handy: der Monitor über dem Titel ist kleiner.
   Gilt für alle Fach-Gateways, weil jede ihrer Seiten diese eine Datei lädt. Auf den Startseiten gibt es keine solchen Köpfe; dort tut der Teil nichts. */
(function(){
"use strict";
var D=document;
if(window.GWKopfKurz||!window.ResizeObserver) return; window.GWKopfKurz=1;
var st=D.createElement("style"); st.dataset.nt="1";
st.textContent=".gwl-hd .gwl-cl{display:-webkit-box!important;-webkit-box-orient:vertical;-webkit-line-clamp:2;line-clamp:2;overflow:hidden;padding-top:0!important;padding-bottom:0!important}.gwl-hd .gwl-cl[data-gp]{margin-top:var(--gwlt)!important;margin-bottom:var(--gwlb)!important}"
+".gwl-more{display:flex;width:max-content;align-items:center;min-height:30px;margin:2px 0 0;padding:0;border:0;border-radius:4px;background:none;box-shadow:none;color:var(--gwa,var(--accent,#00B2CA));font:600 14px/1.4 Outfit,'Segoe UI',system-ui,sans-serif;letter-spacing:0;text-transform:none;text-decoration:underline;text-underline-offset:3px;cursor:pointer}.gwl-more[hidden]{display:none}.gwl-more:hover{filter:brightness(1.2)}.gwl-more:focus-visible{outline:2px solid currentColor;outline-offset:3px}"
+".gwl-hd .gwl-xh{display:none!important}"
+"@media(min-width:1001px){.gwl-hd.gwl-has .gwl-cl{-webkit-line-clamp:6;line-clamp:6}}"
+"@media(max-width:720px){.gwl-tv{width:min(64%,250px)!important;margin:12px auto 8px!important}}"
+"@media print{.gwl-hd .gwl-xh{display:revert!important}.gwl-hd .gwl-cl{display:block!important;-webkit-line-clamp:none;line-clamp:none;overflow:visible}.gwl-more{display:none!important}}";
(D.head||D.documentElement).appendChild(st);
var RO=new ResizeObserver(function(l){ l.forEach(function(e){ fit(e.target); }); }), n=0;
function fit(p){ var b=p._gwlB; if(b&&p.classList.contains("gwl-cl")) b.hidden=!(p._gwlX.length||p.scrollHeight>p.clientHeight+2); }
function clamp(h){ try{
  var p=h.querySelector("p.sub,p.disc"); if(!p||p._gwlB||p.closest("dialog")) return;
  var b=D.createElement("button"); b.type="button"; b.className="gwl-more"; b.lang="de"; b.hidden=true; b.textContent="Mehr lesen"; b.setAttribute("aria-expanded","false");
  if(!p.id) p.id="gwlI"+(++n); b.setAttribute("aria-controls",p.id);
  var cs=getComputedStyle(p), pt=parseFloat(cs.paddingTop)||0, pb=parseFloat(cs.paddingBottom)||0;
  if(pt||pb){ p.style.setProperty("--gwlt",((parseFloat(cs.marginTop)||0)+pt)+"px"); p.style.setProperty("--gwlb",((parseFloat(cs.marginBottom)||0)+pb)+"px"); p.setAttribute("data-gp","1"); }
  /* weitere Einleitungsblöcke hinter dem ersten Absatz (zweiter Absatz, Kasten „Grundlage“, Hinweis zum Abhaken; vor allem auf der Themenpool-Seite) öffnen und schließen mit demselben Knopf */
  var X=[], s=p.nextElementSibling; for(;s;s=s.nextElementSibling) if(s.matches("p.sub,p.disc,.grundlage,p.hint")) X.push(s);
  p._gwlX=X; X.forEach(function(x){ x.classList.add("gwl-xh"); });
  p._gwlB=b; p.classList.add("gwl-cl"); p.parentNode.insertBefore(b,p.nextSibling);
  b.addEventListener("click",function(){ var open=p.classList.toggle("gwl-cl")===false; X.forEach(function(x){ x.classList.toggle("gwl-xh",!open); }); b.textContent=open?"Weniger":"Mehr lesen"; b.setAttribute("aria-expanded",open?"true":"false"); });
  RO.observe(p); fit(p);
}catch(e){} }
function all(){ var l=D.querySelectorAll(".gwl-hd"); for(var i=0;i<l.length;i++) clamp(l[i]); }
function go(){ all(); [300,1200,3000].forEach(function(t){ setTimeout(all,t); }); }
if(D.readyState==="loading") D.addEventListener("DOMContentLoaded",go); else go();
window.addEventListener("hashchange",function(){ setTimeout(all,60); setTimeout(all,600); });
})();
