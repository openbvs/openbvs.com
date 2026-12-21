# openbvs statik site üretici — Claude Design CD-077 "Home v04" tasarımının statik hâli
import html, pathlib
st = {"live": ("chip live", "live"), "build": ("chip build", "building"), "seed": ("chip seed", "seed")}
featured = [
 ("01 · Voice","BVS Voice","Real-time voice translation for live events, in 70 languages.","live","https://bvsvoice.com","Open →",None,None),
 ("02 · Links","bvsly","Links, QR codes and files, sent safely.","live","https://bvsly.com","Open →","bvsly","iPhone and Android · in testing"),
 ("03 · Safety","BVS QR Code","See where a QR code leads before you open it. Warns about subscription and payment traps.","live","https://app.openbvs.com/bvs-qrcode/","Open →","qrcode","GP:qrcode · App Store · in review"),
 ("04 · Passwords","BVS Pass","Strong short, long or readable passwords, made on your device. Nothing is stored or sent.","live","https://app.openbvs.com/bvs-pass/","Open →","pass","GP:pass · AS:6821266452"),
 ("05 · Learning","3D Anatomy","An interactive 3D spine for students and curious patients.","live","https://3d.drozguraksan.com","Open →",None,None),
 ("06 · Game","BVS Sky River Game","A small river flight game. Fly, refuel and dodge. Works offline, made for the phone.","live","https://app.openbvs.com/bvs-sky-river/","Play →","skyriver","App Store · in review · Google Play · soon"),
 ("07 · Health","BVS Octa","Daily habits in one place: short exercises, breathing, water and step reminders.","build","https://app.openbvs.com/","Coming soon","octa","iPhone and Android · in testing"),
 ("08 · Exercise","BVS Spine","Simple back and neck exercise videos to follow at home.","build","https://app.openbvs.com/","Coming soon","spine","iPhone and Android · in testing"),
 ("09 · Medical codes","BVS ICD-10","Find ICD-10 diagnosis codes in plain language, offline. A code reference, not a diagnostic tool.","build","https://app.openbvs.com/","Coming soon","icd10","iPhone and Android · in testing"),
 ("10 · Imaging","SpineYOYO Viewer","A full DICOM viewer in the browser: CT, MR, X-ray, CD. Images never leave your computer. Not for diagnosis.","live","https://github.com/openbvs/spineyoyo-viewer","GitHub ★",None,"Live: viewer.spineyoyo.com · MIT"),
 ("11 · Browser","Chrome extensions","Three free extensions: BVS Capture (full-page screenshots), BVS Notes (notes synced to Drive), BVS ICD-10 (diagnosis codes).","live","https://chromewebstore.google.com/detail/lmmhpdmkjoafkembgafmdfdplhliohpg","Chrome Web Store →",None,"Capture · Notes · ICD-10"),
 ("12 · Notes · Defter","Notebook","A small, quiet reader for Markdown files. No setup, no dependencies.","build","#programs","Coming soon",None,None),
 ("13 · Hardware","Robot arm","A desktop arm that does real work. Just an idea for now.","seed","#log","Follow the log",None,None),
 ("14 · Open source","openbvs.com","The code of this page, open under Apache-2.0. Star it, read it, reuse it.","live","https://github.com/openbvs/openbvs.com","GitHub ★",None,None),
]
rows = [
 ("P-001","BVS Voice","Real-time voice translation for live events","live"),
 ("P-002","bvsly","Links, QR codes and files","live"),
 ("P-003","3D Anatomy","Interactive 3D spine","live"),
 ("P-004","SpineYOYO Viewer","Full DICOM viewer in the browser, open source","live"),
 ("P-005","Notebook","A quiet Markdown reader (Defter)","build"),
 ("P-006","BVS Capture","Full-page screenshots in one click (Chrome)","live"),
 ("P-007","BVS Notes","Quick notes that sync to Drive (Chrome)","live"),
 ("P-008","GGR","A see-it, send-it routine for handing over files","build"),
 ("P-009","Jev","A small model that answers yes, no, or ask a human","build"),
 ("P-010","Domain Hunter","Finds and checks domain names worth having","build"),
 ("P-011","Robot arm","A desktop arm that does real work","seed"),
 ("P-012","BVS QR Code","A safe QR scanner that shows the destination first","live"),
 ("P-013","BVS Pass","A password generator that never leaves your device","live"),
 ("P-014","BVS Sky River Game","A small river flight game","live"),
 ("P-015","BVS Octa","Daily habits: exercise, breathing, water, steps","build"),
 ("P-016","BVS Spine","Back and neck exercise videos for home","build"),
 ("P-017","BVS ICD-10","ICD-10 codes in plain language, offline","build"),
 ("P-018","openbvs.com","The source of this page, on GitHub","live"),
 ("P-019","BVS ICD-10 for Chrome","ICD-10 codes in a browser extension","live"),
]
log = [
 ("22 DEC 2026","SpineYOYO Viewer is open source","A full DICOM viewer that runs in the browser, now public on GitHub under MIT. Radiologists and surgeons: star it, try it, tell us what is missing."),
 ("22 DEC 2026","openbvs is on GitHub","github.com/openbvs is open. The first repository is this page itself; the programs follow one at a time."),
 ("30 SEP 2026","A mark for openbvs","Every BVS brand has a flamingo and a seahorse twin. openbvs takes the seahorse, in turquoise, a colour no other BVS brand uses."),
 ("30 SEP 2026","openbvs.com is registered","The address is ours. This page is the first draft of what goes there."),
]
e = html.escape
def magaza(m):
    # parçalar " · " ile; "GP:<paket>" → Google Play bağlantısı, "AS:<id>" → App Store bağlantısı, gerisi düz yazı
    out = []
    for parca in m.split(" · "):
        if parca.startswith("GP:"):
            out.append(f'<a href="https://play.google.com/store/apps/details?id=com.bvsmedya.{e(parca[3:])}" rel="noopener">Google Play ↗</a>')
        elif parca.startswith("AS:"):
            out.append(f'<a href="https://apps.apple.com/app/id{e(parca[3:])}" rel="noopener">App Store ↗</a>')
        else:
            out.append(e(parca))
    return " · ".join(out)
def card(k, n, d, s, h, l, img=None, store=None):
    cls = "card seed" if s == "seed" else "card"
    if "github.com" in h: cls += " gh"
    rel = ' rel="noopener"' if h.startswith("http") else ""
    head = (f'<div class="head"><img class="ic" src="/apps/{img}-icon.webp" alt="" width="56" height="56"><div><span class="kicker">{e(k)}</span><h3>{e(n)}</h3></div></div>'
            if img else f'<span class="kicker">{e(k)}</span><h3>{e(n)}</h3>')
    shot = ""  # sıkı ızgara (22 Ara 2026, Hocam: "6-7 program bir ekrana sığmalı") — ekran görüntüsü kartta gösterilmiyor
    mag = (f'<span class="store">{magaza(store)}</span>' if store else "")
    return (f'<div class="{cls}"><div class="txt">{head}{shot}<p>{e(d)}</p></div>'
            f'<div class="foot"><span class="{st[s][0]}"><i></i>{st[s][1]}</span><a href="{e(h)}"{rel}>{e(l)}</a></div>{mag}</div>')
cards = "\n".join(card(*x) for x in featured)
lis = "\n".join(
 f'<li data-s="{s}"><span class="n">{n}</span><b>{e(nm)}</b><span class="d">{e(d)}</span><span class="{st[s][0]}"><i></i>{st[s][1]}</span></li>'
 for n,nm,d,s in rows)
logs = "\n".join(f'<li><span class="dt">{e(a)}</span><div><h3>{e(b)}</h3><p>{e(c)}</p></div></li>' for a,b,c in log)
import re as _re
_L=[("privacy-policy","Privacy Policy"),("terms-of-service","Terms of Service"),("cookie-policy","Cookie Policy"),("data-protection-notice","Data Protection Notice"),("medical-disclaimer","Medical Disclaimer"),("contact-and-complaints","Contact and Complaints")]
flinks = " ".join(f'<a href="/legal/{a}">{b}</a>' for a,b in _L)
src = pathlib.Path("sablon.html").read_text(encoding="utf-8")
out = src.replace("{{CARDS}}", cards).replace("{{ROWS}}", lis).replace("{{LOG}}", logs).replace("{{N}}", str(len(rows))).replace("{{FLINKS}}", flinks)
pathlib.Path("public/index.html").write_text(out, encoding="utf-8")
print("index.html", len(out), "bayt")
