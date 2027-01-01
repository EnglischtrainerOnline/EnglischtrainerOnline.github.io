#!/usr/bin/env python3
"""Compact cover pages for the subject Gateways (Kip, 1 Jan 2027: the same compact layout as the IT English Startseite).
Rewrites <name>/index.html of every Gateway that has a cover:
  - one header row: the Gateways switcher becomes a round icon next to the name; the row below the menu (.bar) is no longer shown
  - shorter hero (smaller title and picture)
  - the word clouds become one row of chips with one cloud at a time (group names read from <name>/gateway/index.html)
  - website, Lebenslauf and LinkedIn move to the footer; the licence note is one line, the rest behind "Mehr lesen"
Run from the repository root:  python3 tools/kompakt_covers.py            (all covers; a cover that is already compact is skipped)
                               python3 tools/kompakt_covers.py business   (one cover)
A new cover made from the old template can simply be run through this script."""
import re, sys, json, gzip, base64, pathlib
ROOT = pathlib.Path(__file__).resolve().parent.parent

KCSS = r'''
<style data-kompakt>
/* KOMPAKT (Kip, 1 Jan 2027): the cover in two screens, like the IT English Startseite. Made by tools/kompakt_covers.py.
   The row .bar is still in the page (the Gateways switcher is built there) but is not shown; the script KOMPAKT moves the switcher next to the name. */
html.gwK main.page>.bar{display:none!important}
html.gwK .page{padding-top:8px}
/* the horizon band of the shared look would add about 100 px between hero and chips */
html.gwK .gwl-band{display:none!important}
/* name in two lines, so that the Gateways icon fits beside it and the menu stays in one row */
html.gwK nav.gnav .brand{flex:0 1 auto!important;white-space:normal!important;line-height:1.15!important}
html.gwK nav.gnav .brand span{display:block}
.gnav .kU{display:inline-flex;align-items:center;gap:6px;flex:none}
.gnav .kU .gwsw{margin:0;z-index:61}
.gnav .kU .gwsw summary{display:inline-flex;align-items:center;justify-content:center;width:38px;height:38px;min-height:0;padding:0;border:1px solid var(--lt-line,var(--line));border-radius:50%;background:var(--lt-surface,var(--surface));color:var(--lt-muted,var(--muted));cursor:pointer;transition:color .2s,border-color .2s}
.gnav .kU .gwsw summary svg{width:18px;height:18px}
.gnav .kU .gwsw summary:hover,.gnav .kU .gwsw details[open] summary{color:var(--lt-accent,var(--accent));border-color:var(--lt-accent,var(--accent))}
.gnav .kU .gwsw summary>span,.gnav .kU .gwsw .gwsw-chev{display:none}
.gnav .kU .gwsw .gwsw-menu{left:0;right:auto;max-width:calc(100vw - 32px);max-height:calc(100vh - 110px);overflow:hidden auto}
.gnav .kU .gwsw .gwsw-menu .gwsw-item{white-space:normal}
@media (max-width:720px){.gnav .kU .gwsw summary{width:34px;height:34px}html.gwK nav.gnav .brand{flex:1 1 0!important;min-width:0;padding-right:0!important}html.gwK nav.gnav .in{padding-right:128px}html.gwK nav.gnav ul{width:calc(100% + 112px);margin-right:-112px}}
html.gwK .hero{margin-top:22px;grid-template-columns:minmax(0,1fr) clamp(200px,24vw,280px);gap:clamp(24px,5vw,56px)}
html.gwK h1{margin-top:10px;font-size:clamp(2rem,4.6vw,3.4rem)}
html.gwK .lede{margin-top:16px;max-width:36em;font-size:1.02rem}
html.gwK .enter{margin-top:24px;gap:10px;padding:12px 24px;font-size:.9rem;box-shadow:0 0 22px rgba(var(--accent-rgb),.18)}
html.gwK .enter svg{width:18px;height:18px}
.k-hd{display:flex;flex-wrap:wrap;align-items:baseline;gap:4px 16px}
.k-hd h2{font-size:1.25rem;font-weight:700;letter-spacing:-.01em}
.k-hd p{font-size:.9rem;color:var(--muted)}
html.gwK .clouds{margin-top:44px}
.lf-chips{display:flex;flex-wrap:wrap;gap:6px;margin-top:14px}
.lf-chips button{min-height:34px;padding:0 13px;border:1px solid var(--line);border-radius:999px;background:var(--surface);color:var(--muted);font:500 .8rem var(--mono);letter-spacing:.04em;cursor:pointer;transition:color .2s,border-color .2s}
.lf-chips button:hover{color:var(--text);border-color:var(--accent)}
.lf-chips button[aria-pressed=true]{background:var(--accent);border-color:var(--accent);color:var(--ink);font-weight:600}
.lf-chips button:focus-visible{outline:2px solid var(--text);outline-offset:2px}
.lf-ps{margin-top:10px;display:grid;gap:10px}
.lf-p{display:grid;grid-template-columns:minmax(0,17rem) minmax(0,1fr);align-items:center;gap:8px 28px;min-height:112px;padding:16px 22px;border:1px solid var(--line);border-radius:16px;background:var(--surface);color:inherit;text-decoration:none;transition:border-color .2s}
.lf-p[hidden]{display:none}
.lf-p:hover,.lf-p:focus-visible{border-color:var(--accent)}
.lf-p:focus-visible{outline:2px solid var(--text);outline-offset:3px}
.lf-h{display:flex;flex-direction:column;gap:4px;min-width:0}
.lf-h .tag{font:500 .8rem var(--mono);letter-spacing:.14em;color:var(--accent)}
.lf-h b{font-size:1.1rem;font-weight:700;line-height:1.2;text-wrap:balance}
.lf-h small{font-size:.84rem;line-height:1.35;color:var(--muted)}
.lf-h i{margin-top:4px;font-style:normal;font-size:.84rem;font-weight:600;color:var(--accent)}
.lf-p .cloud{display:flex;flex-wrap:wrap;align-items:baseline;justify-content:flex-start;gap:2px 12px;margin:0;line-height:1.25}
.lf-p .cloud span{white-space:nowrap}
.lf-p .cloud .w1{font-size:.82rem;color:var(--muted)}
.lf-p .cloud .w2{font-size:.96rem;color:var(--soft,var(--text))}
.lf-p .cloud .w3{font-size:1.1rem;font-weight:600;color:var(--text)}
.lf-p .cloud .w4{font-size:1.32rem;font-weight:700;color:var(--accent)}
@media (max-width:720px){.lf-p{grid-template-columns:1fr;padding:14px 16px}.lf-p .cloud span{white-space:normal}}
html.gwK footer{margin-top:44px}
.k-eto{display:flex;flex-wrap:wrap;justify-content:center;align-items:center;gap:6px 18px;font-size:.84rem}
.k-eto a{display:inline-flex;align-items:center;gap:6px}
.k-eto svg{width:18px;height:18px;flex:none}
.k-fl{margin-top:12px}
.k-hw{max-width:60em;margin:12px auto 0;line-height:1.65}
.k-hw summary{cursor:pointer;list-style:none}
.k-hw summary::-webkit-details-marker{display:none}
.k-hw summary u{color:var(--accent);text-underline-offset:2px}
.k-hw[open] summary u{display:none}
.k-hw summary:focus-visible{outline:2px solid var(--text);outline-offset:2px;border-radius:3px}
.k-hw p{margin-top:6px}
@media (max-width:860px){html.gwK .hero{grid-template-columns:minmax(0,1fr) clamp(150px,26vw,220px);gap:24px;margin-top:18px}html.gwK .pic{max-width:none;width:100%}html.gwK footer{margin-top:36px}}
@media (max-width:620px){html.gwK .hero{grid-template-columns:1fr;gap:24px}html.gwK .pic{max-width:200px}html.gwK .clouds{margin-top:36px}}
@media print{.gnav .kU{display:none!important}.lf-chips{display:none!important}.lf-p[hidden]{display:grid!important}}
</style>
</head>'''

KJS = r'''<script>/* KOMPAKT (1 Jan 2027): Gateways switcher next to the name, chips for the topic groups. Made by tools/kompakt_covers.py. */
(function(){
"use strict";
var D=document;
try{ var sw=D.querySelector(".bar .gwsw"), b=D.querySelector("nav.gnav .brand"); if(sw&&b){ var u=D.createElement("span"); u.className="kU"; u.id="kU"; u.lang="de"; b.parentNode.insertBefore(u,b.nextSibling); u.appendChild(sw); sw.classList.remove("gwsw--right"); var su=sw.querySelector("summary"); if(su) su.title="Gateway wechseln"; } }catch(e){}
try{ var ps=[].slice.call(D.querySelectorAll("#lfPs .lf-p")), c=D.getElementById("lfChips"), bs=[];
  var show=function(i){ ps.forEach(function(p,j){ p.hidden=j!==i; }); bs.forEach(function(x,j){ x.setAttribute("aria-pressed",j===i?"true":"false"); }); };
  ps.forEach(function(p,i){ var x=D.createElement("button"); x.type="button"; x.textContent=p.dataset.tag; var t=p.querySelector(".lf-h b"); if(t) x.title=t.textContent; x.addEventListener("click",function(){ show(i); }); c.appendChild(x); bs.push(x); });
  if(ps.length){ c.hidden=false; show(0); }
}catch(e){}
})();
</script>
</body>'''

def groups(d):
    """tag -> (English name, German name), from the Gateway itself"""
    f = d/"gateway"/"index.html"
    if not f.exists(): return {}
    t = f.read_text(encoding="utf-8")
    m = re.search(r'<script id="d"[^>]*>(.*?)</script>', t, re.S)
    try:
        h = json.loads(gzip.decompress(base64.b64decode(m.group(1))))["index.html"]["t"] if m else t
        for g in re.finditer(r'[,;\s]G=(\[\[.*?\]\])\s*[,;]', h, re.S):   # several lists are called G; the right one holds [tag, English, German]
            try: x = json.loads(g.group(1))
            except ValueError: continue
            if x and all(isinstance(i, list) and len(i) == 3 and all(isinstance(k, str) for k in i) and len(i[0]) <= 8 for i in x):
                return {i[0]: (i[1], i[2]) for i in x}
        return {}
    except Exception as e:
        print("   no group names:", d.name, e); return {}

def inner_pages(d):
    """True if the packed Gateway has its own Kontakt and Impressum pages"""
    f = d/"gateway"/"index.html"
    try:
        m = re.search(r'<script id="d"[^>]*>(.*?)</script>', f.read_text(encoding="utf-8"), re.S)
        h = json.loads(gzip.decompress(base64.b64decode(m.group(1))))["index.html"]["t"]
        return 'id="page-impressum"' in h and 'id="page-kontakt"' in h
    except Exception: return False

def esc(s): return s.replace("&", "&amp;").replace("<", "&lt;").replace('"', "&quot;")

def cover(d):
    f = d/"index.html"; t = f.read_text(encoding="utf-8")
    if 'class="gwK"' in t: return "already compact"
    if not ('<section class="hero">' in t and '<div class="bar">' in t and 'class="gnav"' in t and 'cloud-wrap' in t): return "SKIPPED: not the cover template"
    n = lambda a: t.count(a)
    assert n("<html lang=\"de\">") == 1 or re.search(r"<html[^>]*>", t), d
    G = groups(d)
    clouds = re.findall(r'<a class="cloud-wrap" href="([^"]+)" target="_top" aria-label="([^"]+)">\s*<article class="cloud-card">\s*<header><span class="tag">([^<]+)</span>(?:<h3>([^<]*)</h3>)?</header>\s*<p class="cloud">(.*?)</p>', t, re.S)
    assert len(clouds) == t.count('class="cloud-wrap"'), (d.name, len(clouds), t.count('class="cloud-wrap"'))
    bar = re.search(r'<div class="bar">\s*<span>(.*?)</span>\s*<!-- GATEWAY-SWITCHER:BEGIN', t, re.S)
    assert bar, d.name
    eto = bar.group(1)
    site = re.search(r'<a class="site".*?</a>', eto, re.S).group(0)
    mon = re.search(r'<span class="ico" aria-hidden="true">(<svg.*?</svg>)</span>', eto, re.S)
    # a few older covers still had an emoji here; Kip's rule is the drawn monitor
    mon = mon.group(1) if mon else '<svg viewBox="2.5 2.5 19 19" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4.5" width="18" height="12" rx="2"/><path d="M8 20h8M12 16.5V20"/></svg>'
    lis = re.findall(r'<a class="li".*?</a>', eto, re.S)
    foot = re.search(r'<footer lang="de">(.*?)</footer>', t, re.S).group(1)
    hin = re.search(r'<p><b>Hinweis:</b>(.*?)</p>', foot, re.S)
    assert hin, d.name
    hinweis = hin.group(1).strip(); rest = foot.replace(hin.group(0), "").strip()
    # The file starts with a short wrapper line (<!doctype html><html><head>…<body>) and then holds the real page: work on the real page only.
    k = t.index("<html lang="); pre, t = t[:k], t[k:]
    # 1 class
    t = re.sub(r'<html lang="([a-z]+)">', r'<html lang="\1" class="gwK">', t, count=1)
    assert 'class="gwK"' in t
    # 2 styles
    css = KCSS.lstrip("\n")
    if t.count("</head>") == 1: t = t.replace("</head>", css, 1)
    else:   # a cover without a written </head>: the styles go directly before the menu
        assert t.count("</head>") == 0 and t.count('<nav class="gnav"') == 1, d.name
        t = t.replace('<nav class="gnav"', css[:-len("</head>")] + '<nav class="gnav"', 1)
    # 3 clouds -> chips
    a = t.index('<svg width="0" height="0" style="position:absolute" aria-hidden="true" focusable="false"><defs><clipPath id="cloudShape"') if 'id="cloudShape"' in t else t.index('<section class="clouds"')
    b = t.index('<footer lang="de">')
    s = ('<!-- TOPIC GROUPS: one row of chips; a click shows the word cloud of that group (script KOMPAKT). Without script all groups are listed. -->\n'
         '  <section class="clouds" aria-labelledby="lfH">\n'
         '    <div class="k-hd" lang="de"><h2 id="lfH">Themengruppen</h2><p>Wähle eine Gruppe und sieh ihre wichtigsten Begriffe.</p></div>\n'
         '    <div class="lf-chips" id="lfChips" lang="de" role="group" aria-label="Themengruppe wählen" hidden></div>\n'
         '    <div class="lf-ps" id="lfPs">\n')
    for href, label, tag, title, words in clouds:
        words = " ".join(re.findall(r'<span class="w\d">[^<]+</span>', words))
        en, de = G.get(tag.strip(), (title or "", ""))
        s += (f'      <a class="lf-p" href="{href}" target="_top" data-tag="{esc(tag.strip())}" aria-label="{label}">'
              f'<span class="lf-h"><span class="tag">{tag}</span>' + (f'<b>{esc(en)}</b>' if en else '') + (f'<small lang="de">{esc(de)}</small>' if de else '')
              + f'<i lang="de">Zum Themenpool →</i></span><span class="cloud">{words}</span></a>\n')
    s += '    </div>\n  </section>\n  '
    t = t[:a] + s + t[b:]
    # 4 footer
    first, _, more = hinweis.partition(". ")
    links = site.replace('<a class="site"', '<a').replace('>www.', '>' + mon + 'www.', 1)
    for x in lis:
        lab = re.search(r'title="([^"]+)"', x)
        links += re.sub(r'(</svg>)\s*</a>', lambda m: m.group(1) + (lab.group(1) if lab else "") + '</a>', x.replace('<a class="li"', '<a'))
    nf = (f'<footer lang="de">\n    <p class="k-eto">{links}</p>\n'
          # Kip, 1 Jan 2027: no Feedback or Hinweis text on the first page. If the Gateway has its own Kontakt and Impressum pages (they hold the licence), the cover only links to them.
          + (f'    <p class="k-fl"><a href="https://englischtraineronline.github.io/{d.name}/gateway/#f0-kontakt" target="_top">Kontakt &amp; Feedback</a> · <a href="https://englischtraineronline.github.io/{d.name}/gateway/#f0-impressum" target="_top">Impressum</a></p>\n' if inner_pages(d)
             else f'    <details class="k-hw"><summary><b>Hinweis:</b> {first}. Lizenz: CC BY-NC 4.0. <u>Mehr lesen</u></summary><p>{more}</p></details>\n')
          + (f'    {rest}\n' if rest else '') + '  </footer>')
    t = re.sub(r'<footer lang="de">.*?</footer>', lambda m: nf, t, count=1, flags=re.S)
    # 5 script
    i = t.rindex("</body>"); t = t[:i] + KJS + t[i + len("</body>"):]
    f.write_text(pre + t, encoding="utf-8")
    return f"ok, {len(clouds)} groups, {sum(1 for c in clouds if c[2].strip() in G)} with names"

if __name__ == "__main__":
    names = sys.argv[1:] or sorted(p.name for p in ROOT.iterdir() if (p/"index.html").exists() and p.is_dir())
    for nm in names: print(f"{nm:16}", cover(ROOT/nm))
