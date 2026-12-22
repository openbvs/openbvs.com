# openbvs statik site üretici — Claude Design CD-077 "Home v04" tasarımının statik hâli
import html, pathlib, programlar
st = {"live": ("chip live", "live"), "build": ("chip build", "building"), "seed": ("chip seed", "seed")}
# Kanallar (22 Ara 2026, Hocam: "Web uygulamaları · App Store · Play Store · Chrome Web Store · Download programlar · GitHub")
# Her bağlantı 22 Ara 2026'da ölçüldü (HTTP 200, mağaza başlığı doğru).
AS = "https://apps.apple.com/app/id"
GP = "https://play.google.com/store/apps/details?id=com.bvsmedya."
CWS = "https://chromewebstore.google.com/detail/"
kanallar = [
 ("web", "Web apps", "Open in any browser. Nothing to install.", [
  ("Voice","BVS Voice","Real-time voice translation for live events, in 70 languages.","live","https://bvsvoice.com","Open →","voice",None),
  ("Links","bvsly","Links, QR codes and files, sent safely.","live","https://bvsly.com","Open →","bvsly",None),
  ("Safety","BVS QR Code","See where a QR code leads before you open it.","live","https://app.openbvs.com/bvs-qrcode/","Open →","qrcode",None),
  ("Passwords","BVS Pass","Strong passwords made on your device. Nothing is stored or sent.","live","https://app.openbvs.com/bvs-pass/","Open →","pass",None),
  ("Game","BVS Sky River Game","A small river flight game. Works offline.","live","https://app.openbvs.com/bvs-sky-river/","Play →","skyriver",None),
  ("Learning","3D Anatomy","An interactive 3D spine for students and curious patients.","live","https://3d.drozguraksan.com","Open →","anatomy",None),
  ("Imaging","SpineYOYO Viewer","A full DICOM viewer in the browser. Images stay on your computer.","live","https://viewer.spineyoyo.com","Open →","viewer","Not for diagnosis · GH:spineyoyo-viewer"),
 ]),
 ("app-store", "App Store", "For iPhone and iPad.", [
  ("Safety","BVS QR Code","See where a QR code leads before you open it.","live",AS+"6820980267","App Store →","qrcode",None),
  ("Passwords","BVS Pass","Strong passwords made on your device.","live",AS+"6821266452","App Store →","pass",None),
  ("Links","bvsly","Links, QR codes and files, sent safely.","live",AS+"6821698348","App Store →","bvsly",None),
  ("Exercise","BVS Spine","Back and neck exercise videos to follow at home.","live",AS+"6821702822","App Store →","spine",None),
  ("Game","BVS Sky River Game","A small river flight game. Works offline.","live",AS+"6825669476","App Store →","skyriver",None),
 ]),
 ("google-play", "Google Play", "For Android phones and tablets.", [
  ("Safety","BVS QR Code","See where a QR code leads before you open it.","live",GP+"qrcode","Google Play →","qrcode",None),
  ("Passwords","BVS Pass","Strong passwords made on your device.","live",GP+"pass","Google Play →","pass",None),
  ("Links","bvsly","Links, QR codes and files, sent safely.","live",GP+"bvsly","Google Play →","bvsly",None),
  ("Health","BVS Octa","Daily habits: short exercises, breathing, water and step reminders.","live",GP+"octa","Google Play →","octa",None),
  ("Exercise","BVS Spine","Back and neck exercise videos to follow at home.","live",GP+"spine","Google Play →","spine",None),
  ("Game","BVS Sky River Game","A small river flight game. Works offline.","live",GP+"skyriver","Google Play →","skyriver",None),
 ]),
 ("chrome", "Chrome Web Store", "Free extensions for Chrome.", [
  ("Screenshots","BVS Capture","Full-page screenshots in one click.","live",CWS+"lmmhpdmkjoafkembgafmdfdplhliohpg","Add to Chrome →","capture",None),
  ("Notes","BVS Notes","Quick notes that sync to your Google Drive.","live",CWS+"hkalghnddgcgmhgekihjfcknhehdgkpm","Add to Chrome →","notes",None),
  ("Medical codes","BVS ICD-10","ICD-10 codes in your browser. A code reference only.","live",CWS+"dibahpoiognccekphapipjjjfpbkllpe","Add to Chrome →","icd10",None),
 ]),
 ("downloads", "Downloads", "Desktop programs.", [
  ("Imaging · Windows","SpineYOYO Viewer","The DICOM viewer as a Windows 10 and 11 program.","live","https://spineyoyo.com/en/viewer/","Download →","viewer","v0.1.0 · Not for diagnosis · Mac version coming"),
  ("Notes · Defter","Notebook","A small, quiet reader for Markdown files. No setup, no dependencies.","build","#programs","Coming soon",None,None),
 ]),
 ("github", "Open source on GitHub", "The code is public. Read it, try it, reuse it.", [
  ("Imaging · MIT","spineyoyo-viewer","Full DICOM viewer in the browser. OHIF and Cornerstone3D.","live","https://github.com/openbvs/spineyoyo-viewer","GitHub →","viewer",None),
  ("Website · Apache-2.0","openbvs.com","The code of this page.","live","https://github.com/openbvs/openbvs.com","GitHub →",None,None),
 ]),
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
 ("P-015","BVS Octa","Daily habits: exercise, breathing, water, steps","live"),
 ("P-016","BVS Spine","Back and neck exercise videos for home","live"),
 ("P-017","BVS ICD-10","ICD-10 codes in plain language, offline","build"),
 ("P-018","openbvs.com","The source of this page, on GitHub","live"),
 ("P-019","BVS ICD-10 for Chrome","ICD-10 codes in a browser extension","live"),
 ("P-020","BVS Prompter","A camera teleprompter that follows your voice","build"),
]
log = [
 ("22 DEC 2026","SpineYOYO Viewer is open source","A full DICOM viewer that runs in the browser, now public on GitHub under MIT. Radiologists and surgeons: try it, read the code, tell us what is missing."),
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
        elif parca.startswith("GH:"):
            out.append(f'<a href="https://github.com/openbvs/{e(parca[3:])}" rel="noopener">Code on GitHub ↗</a>')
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
KLOGO = {k:f'<svg class="klogo" viewBox="0 0 24 24" aria-hidden="true"><path d="{programlar.SVG[v]}"/></svg>' for k,v in {"web":"web","app-store":"apple","google-play":"play","chrome":"chrome","downloads":"windows","github":"github"}.items()}
cards = "\n".join(
 f'<div class="kanal" id="{kid}"><div class="kanal-bas"><h2 class="h3k">{KLOGO.get(kid,"")}{e(bas)}</h2><span class="kanal-alt">{e(alt)}</span></div>'
 f'<div class="grid">' + "\n".join(card(*x) for x in kartlar) + '</div></div>'
 for kid, bas, alt, kartlar in kanallar)
knav = " ".join(f'<a href="#{kid}">{e(bas)}</a>' for kid, bas, _, _ in kanallar)
lis = "\n".join(
 f'<li data-s="{s}"><span class="n">{n}</span><b>{e(nm)}</b><span class="d">{e(d)}</span><span class="{st[s][0]}"><i></i>{st[s][1]}</span></li>'
 for n,nm,d,s in rows)
logs = "\n".join(f'<li><span class="dt">{e(a)}</span><div><h3>{e(b)}</h3><p>{e(c)}</p></div></li>' for a,b,c in log)
import re as _re
_L=[("privacy-policy","Privacy Policy"),("terms-of-service","Terms of Service"),("cookie-policy","Cookie Policy"),("data-protection-notice","Data Protection Notice"),("medical-disclaimer","Medical Disclaimer"),("contact-and-complaints","Contact and Complaints")]
flinks = " ".join(f'<a href="/legal/{a}">{b}</a>' for a,b in _L)
src = pathlib.Path("sablon.html").read_text(encoding="utf-8")
out = src.replace("{{CARDS}}", cards).replace("{{ROWS}}", lis).replace("{{LOG}}", logs).replace("{{N}}", str(len(rows))).replace("{{FLINKS}}", flinks).replace("{{KNAV}}", knav).replace("{{PROGS}}", programlar.uret())
pathlib.Path("public/index.html").write_text(out, encoding="utf-8")
print("index.html", len(out), "bayt")
