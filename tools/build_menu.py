#!/usr/bin/env python3
"""Top menu of the subject Gateways, regrouped like the IT English Gateway (Kip, 1 Jan 2027; his rule of 24 Dec 2026: the same top menu in all Gateways).
Top bar:  Startseite · Erstellen · Kursinfos · Lernweg · Sprache · Themenpool · Üben · popcorn tab   (alphabetical, Startseite first)
The script does NOT invent entries: every entry a page had before is kept with its own address and only moved to its new place (list MENU, same names as in itenglish/tools/build_menu.py).
Entries of the IT English menu that a subject Gateway does not have (Lernziele, Mikrolernen, Terminal …) are simply left out.
  python3 tools/build_menu.py            all covers (<name>/index.html), Sports, Virtlantis and all packed Gateways (<name>/gateway/index.html)
  python3 tools/build_menu.py business   one Gateway
A page that already has the new menu is left as it is. The packed Gateways are unpacked, changed and packed again (base64 of gzip of the JSON file list in <script id="d">)."""
import re, sys, json, gzip, base64, pathlib
ROOT = pathlib.Path(__file__).resolve().parent.parent
# (name, id of the drop-down, sections). Kursinfos and the popcorn menu stay exactly as they are.
MENU = [
 ("Erstellen", "subMake", [["Arbeitsblätter", "Lernpläne", "Mindmaps", "Prompt-Generator", "Quiz", "Spickzettel", "Tests"]]),
 ("Kursinfos", "subKurs", None),
 ("Lernweg", "subWeg", [["Einstufungstest", "Lernpfad", "Lerntipps", "Lernziele", "Mikrolernen"]]),
 ("Sprache", "subSprache", [["Grammatik", "Häufige Fehler", "Partikelverben", "Redemittel", "Satzbau", "Verbindungswörter", "Zeitentafel", "Zeitformen"],
                            ["Tipptrainer", "Vokabeltrainer", "Wortwolken"]]),
 ("Themenpool", "subKI", [["Prompts"], ["Computergeschichte", "Minikurse", "Videospiele"], ["Vom Trainer"]]),
 ("Üben", "subTools", [["Dialogtrainer", "Hörtrainer", "Live-Untertitel", "Nachsprechen", "Vorleser"],
                       ["E-Mail-Trainer", "IT-Nachrichten", "Lesetrainer", "Schreibtrainer"],
                       ["Präsentieren", "Praxislabor", "Prüfungstrainer", "Recherche", "Terminal"]]),
]
TOPFIRST = {"Erstellen": "Arbeitsblätter", "Lernweg": "Lernpfad"}   # these two have no overview page in the subject Gateways: the name opens this entry
CARET = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg>'
A = re.compile(r'<a class="sl"[^>]*>([^<]+)</a>')

def nav_new(nav, kind, where):
    """nav = text from <nav … up to (not including) </nav>. kind: 'gnav' (covers, absolute addresses) or 'site' (inside a Gateway, #page addresses)."""
    if 'id="subMake"' in nav: return None
    subs = {m.group(1): m for m in re.finditer(r'[ \t]*<div class="submenu" id="(\w+)"[^>]*>.*?</div>\n(?=\s*(?:<div class="submenu"|<button|</div>|$))', nav, re.S)}
    need = {"subKurs", "subTools", "subSprache", "subKI", "subEdu"}
    assert need <= set(subs), f"{where}: drop-downs found: {sorted(subs)}"
    ent = {}                                            # name -> <a …>
    for sid in ("subTools", "subSprache", "subKI"):
        for m in A.finditer(subs[sid].group(0)): ent.setdefault(m.group(1).strip(), m.group(0))
    tops = {m.group(2).strip(): m for m in re.finditer(r'<li[^>]*>(?:<div class="nlwrap"[^>]*>)?<a class="nl"([^>]*)>([^<]+)</a>.*?</li>', nav, re.S)}
    assert {"Startseite", "Kursinfos", "Sprache", "Themenpool"} <= set(tops) and ("Lernhilfen" in tops or "Üben" in tops), f"{where}: top entries {sorted(tops)}"
    # "Prompts": the old overview entry of the Prompts drop-down, or the old top entry
    if "Prompts" not in ent:
        if "Übersicht" in ent: ent["Prompts"] = ent.pop("Übersicht").replace(">Übersicht<", ">Prompts<")
        elif "Prompts" in tops:
            at = tops["Prompts"].group(1)
            ent["Prompts"] = '<a class="sl"' + (' role="menuitem"' if kind == "gnav" else "") + at + '>Prompts</a>'
    ent.pop("Übersicht", None)
    known = {n for _, _, secs in MENU if secs for s in secs for n in s}
    extra = [n for n in ent if n not in known]
    sep = re.search(r'[ \t]*<div class="sdiv"[^>]*></div>\n', nav).group(0)
    attr = lambda a, k: (re.search(k + r'="([^"]*)"', a) or [None, None])[1]
    out_subs, lis = {}, []
    start = tops["Startseite"].group(0)
    for name, sid, secs in MENU:
        if secs is None:                                # Kursinfos: unchanged
            lis.append(tops["Kursinfos"].group(0)); out_subs[sid] = subs[sid].group(0); continue
        secs = [[n for n in s if n in ent] for s in secs]
        if name == "Üben" and extra: secs.append(sorted(extra))   # entries the list does not know stay reachable
        secs = [s for s in secs if s]
        if not secs: continue
        head = re.match(r'[ \t]*<div class="submenu"[^>]*>\n', subs["subSprache"].group(0)).group(0)
        head = re.sub(r'id="\w+"', f'id="{sid}"', head); head = re.sub(r'aria-label="[^"]*"', f'aria-label="{name}"', head)
        body = sep.join("".join("    " + ent[n] + "\n" for n in s) for s in secs)
        out_subs[sid] = head + body + "  </div>\n"
        # the top entry
        old = {"Sprache": "Sprache", "Themenpool": "Themenpool", "Üben": "Lernhilfen" if "Lernhilfen" in tops else "Üben"}.get(name)
        if old: at = tops[old].group(1)
        else:
            first = ent[TOPFIRST[name]] if TOPFIRST[name] in ent else ent[secs[0][0]]
            fa = re.match(r'<a class="sl"([^>]*)>', first).group(1)
            at = re.sub(r'\s*(role="menuitem"|aria-current="page")', "", fa)
        at = re.sub(r'\s*aria-current="page"', "", at)
        routes = ""
        if kind == "site":
            r = [attr(at, "data-r")] + [attr(ent[n], "data-r") for s in secs for n in s]
            r = list(dict.fromkeys(("prompts" if x == "trainerprompts" else x) for x in r if x))
            routes = f' data-routes="{",".join(r)}"'
        on = kind == "gnav" and any('aria-current="page"' in ent[n] for s in secs for n in s)
        pop = ' aria-haspopup="true"' if kind == "gnav" else ""
        lis.append(f'<li><div class="nlwrap{" on" if on else ""}"{routes}><a class="nl"{at}>{name}</a>'
                   f'<button type="button" class="nl-caret" aria-expanded="false"{pop} aria-controls="{sid}" aria-label="Untermenü von {name} öffnen">{CARET}</button></div></li>')
    a = nav.index("<ul>"); b = nav.index("</ul>") + 5
    ul = "<ul>\n    " + start + "\n" + "".join("    " + x + "\n" for x in lis) + "  </ul>"
    rest = nav[b:]
    for sid, m in subs.items():                          # take the old drop-downs out …
        if sid != "subEdu": rest = rest.replace(m.group(0), "", 1)
    k = rest.index(subs["subEdu"].group(0))              # … and put the new ones in front of the popcorn menu
    rest = rest[:k] + "".join(out_subs[s] for _, s, _ in MENU if s in out_subs) + rest[k:]
    return nav[:a] + ul + rest, extra

def page(t, where):
    m = re.search(r'<nav class="(gnav|site)"', t)
    if not m: return None, "no menu"
    i = m.start(); j = t.index("</nav>", i)
    r = nav_new(t[i:j], m.group(1), where)
    if r is None: return None, "already new"
    nav, extra = r
    t = t[:i] + nav + t[j:]
    n = 0
    for old, new in ((r'\["subKurs","subTools","subEdu","subSprache","subKI"\]', '["subKurs","subTools","subEdu","subSprache","subKI","subMake","subWeg"]'),
                     (r'\[\["subKurs"\],\["subTools"\],\["subSprache"\],\["subEdu"\],\["subKI"\]\]', '[["subKurs"],["subTools"],["subSprache"],["subEdu"],["subKI"],["subMake"],["subWeg"]]')):
        t, c = re.subn(old, new, t); n += c
    assert n == 1, f"{where}: list of drop-downs in the page script found {n} times"
    return t, ("ok" + (f", kept under Üben: {extra}" if extra else ""))

def one(f):
    t = f.read_text(encoding="utf-8")
    m = re.search(r'(<script id="d"[^>]*>)(.*?)(</script>)', t, re.S)
    if not m:
        n, msg = page(t, str(f))
        if n: f.write_text(n, encoding="utf-8")
        return msg
    files = json.loads(gzip.decompress(base64.b64decode(m.group(2))))
    n, msg = page(files["index.html"]["t"], str(f))
    if n:
        files["index.html"]["t"] = n
        raw = json.dumps(files, ensure_ascii=False, separators=(",", ":")).encode("utf-8")
        t = t[:m.start(2)] + base64.b64encode(gzip.compress(raw, 9, mtime=0)).decode("ascii") + t[m.end(2):]
        f.write_text(t, encoding="utf-8")
    return msg + " (packed)"

if __name__ == "__main__":
    names = sys.argv[1:] or sorted(p.name for p in ROOT.iterdir() if p.is_dir() and (p/"index.html").exists())
    for nm in names:
        for f in (ROOT/nm/"index.html", ROOT/nm/"gateway"/"index.html"):
            if f.exists(): print(f"{str(f.relative_to(ROOT)):34}", one(f))
