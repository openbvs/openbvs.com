# Program tanıtımları (22 Ara 2026, Hocam: "programları detaylı anlat, ikonlarını koy, App Store ve Play Store logosunu ayır").
# Özellikler kaynaklardan alındı: Chrome mağaza metinleri ve web-pages (GH11), ICD-10 store/metin-taslak-tr.md, xsp_0630 notları.
import html, json, pathlib
e = html.escape
L = json.loads(pathlib.Path("magaza_logolari.json").read_text())
SVG = {
 "apple": L["apple"], "play": L["googleplay"], "chrome": L["googlechrome"], "github": L["github"],
 "windows": "M3 3h8.5v8.5H3zM12.5 3H21v8.5h-8.5zM3 12.5h8.5V21H3zM12.5 12.5H21V21h-8.5z",
 "web": "M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm6.9 6h-2.9a15.7 15.7 0 0 0-1.4-3.6A8 8 0 0 1 18.9 8zM12 4c.8 1.2 1.5 2.5 1.9 4h-3.8c.4-1.5 1.1-2.8 1.9-4zM4.3 14a8.2 8.2 0 0 1 0-4h3.4a16.6 16.6 0 0 0 0 4zm.8 2h2.9c.3 1.3.8 2.5 1.4 3.6A8 8 0 0 1 5.1 16zM8 8H5.1a8 8 0 0 1 4.3-3.6C8.8 5.5 8.3 6.7 8 8zm4 12c-.8-1.2-1.5-2.5-1.9-4h3.8c-.4 1.5-1.1 2.8-1.9 4zm2.3-6H9.7a14.7 14.7 0 0 1 0-4h4.6a14.7 14.7 0 0 1 0 4zm.3 5.6c.6-1.1 1.1-2.3 1.4-3.6h2.9a8 8 0 0 1-4.3 3.6zm1.7-5.6a16.6 16.6 0 0 0 0-4h3.4a8.2 8.2 0 0 1 0 4z",
}
AD = {"web":"Open in browser","apple":"App Store","play":"Google Play","chrome":"Chrome Web Store","windows":"Download for Windows","github":"Code on GitHub"}
AS="https://apps.apple.com/app/id"; GP="https://play.google.com/store/apps/details?id=com.bvsmedya."; CWS="https://chromewebstore.google.com/detail/"
# (id, simge, ad, etiket, tek cümle, maddeler, rozetler [(tür,url)], yakında notu)
PROG = [
 ("icd10","icd10","BVS ICD-10","Medical codes",
  "Find the right ICD-10 code in plain language, in Turkish or English. Built for hospital desks in Turkey, useful anywhere ICD-10 is used.",
  ["Search by code (M51.1 or m511) or by diagnosis name, in Turkish or English.",
   "Everyday words work: “bel fıtığı”, “kanal daralması”. 394 lay terms and clinical abbreviations lead to the official name.",
   "Forgives typos, and copies a code with one click.",
   "14,521 codes. Turkish names from the Ministry of Health ICD-10 table, English names from the CDC ICD-10-CM list.",
   "Works offline. No account, nothing collected. A code reference, not a diagnostic tool."],
  [("chrome",CWS+"dibahpoiognccekphapipjjjfpbkllpe")], "iPhone and Android apps coming soon"),
 ("capture","capture","BVS Capture","Screenshots",
  "Save a whole web page, top to bottom, as one PNG or PDF with a single click.",
  ["Scrolls the page for you and stitches it into one clean image.",
   "PNG for images, PDF for documents.",
   "Keyboard shortcut: Alt+Shift+S, no need to open the popup.",
   "Under 15 KB. Works on any website.",
   "Nothing is collected or sent. Everything stays in your browser."],
  [("chrome",CWS+"lmmhpdmkjoafkembgafmdfdplhliohpg")], None),
 ("notes","notes","BVS Notes","Notes",
  "Quick notes in your browser, kept in your own Google Drive.",
  ["Write a note in a second, right from the toolbar.",
   "Syncs to your Google Drive automatically.",
   "Folders, colour labels and instant search.",
   "Your notes live in your own Drive, not on our servers."],
  [("chrome",CWS+"hkalghnddgcgmhgekihjfcknhehdgkpm")], None),
 ("viewer","viewer","SpineYOYO Viewer","Medical imaging",
  "A full DICOM viewer that runs in your browser. Open source.",
  ["Opens CT, MR, X-ray and ultrasound: a file, a folder, a zip or the CD a patient brings.",
   "Measure Cobb angle, length and angle, and export the measurements as CSV.",
   "Slices, MPR and 3D bone views.",
   "Images never leave your computer. No sign-up, no install.",
   "MIT licence. For education, research and measurement, not for diagnosis."],
  [("web","https://viewer.spineyoyo.com"),("windows","https://spineyoyo.com/en/viewer/"),("github","https://github.com/openbvs/spineyoyo-viewer")], "Mac version coming soon"),
 ("pass","pass","BVS Pass","Passwords",
  "Strong passwords, made on your own device.",
  ["Short, long or easy-to-read passwords.",
   "Nothing is stored and nothing is sent."],
  [("web","https://app.openbvs.com/bvs-pass/"),("apple",AS+"6821266452"),("play",GP+"pass")], None),
 ("qrcode","qrcode","BVS QR Code","Safety",
  "See where a QR code leads before you open it.",
  ["Shows the real destination first, then you decide.",
   "Warns about subscription and payment traps."],
  [("web","https://app.openbvs.com/bvs-qrcode/"),("apple",AS+"6820980267"),("play",GP+"qrcode")], None),
 ("bvsly","bvsly","bvsly","Links",
  "Short links, QR codes and file sharing.",
  ["Short links that never change, safe to print and to put in a QR code.",
   "QR codes for every link.",
   "Send files safely."],
  [("web","https://bvsly.com"),("apple",AS+"6821698348"),("play",GP+"bvsly")], None),
 ("voice","voice","BVS Voice","Live translation",
  "Real-time voice translation for congresses and live events, in 70 languages.",
  ["The speaker talks; the audience follows in their own language.",
   "70 languages.",
   "Runs in the browser."],
  [("web","https://bvsvoice.com")], "iPhone and Android apps coming soon"),
 ("skyriver","skyriver","BVS Sky River Game","Retro game",
  "A retro river flight game. Fly up the river, refuel, dodge.",
  ["Classic arcade feel, made for the phone.",
   "Works offline.",
   "Play in the browser or install it."],
  [("web","https://app.openbvs.com/bvs-sky-river/"),("apple",AS+"6825669476"),("play",GP+"skyriver")], None),
 ("octa","octa","BVS Octa","Daily health",
  "Daily habits in one place.",
  ["Short exercises and breathing.",
   "Water and step reminders."],
  [("play",GP+"octa")], "iPhone app coming soon"),
 ("spine","spine","BVS Spine","Exercise",
  "Simple back and neck exercise videos to follow at home.",
  ["Short videos you can follow at home.",
   "For everyday back and neck care."],
  [("apple",AS+"6821702822"),("play",GP+"spine")], None),
 ("anatomy","anatomy","3D Anatomy","Learning",
  "An interactive 3D spine for students and curious patients.",
  ["Turn, zoom and explore the spine in 3D.",
   "Runs in the browser."],
  [("web","https://3d.drozguraksan.com")], None),
 ("prompter","prompter","BVS Prompter","Video",
  "A camera teleprompter that follows your voice. Free.",
  ["Read your script while you record with the camera.",
   "The text moves as you speak: speech tracking runs on the device.",
   "Made for doctors, teachers and anyone who talks to a camera."],
  [], "Coming soon · iPhone and Android"),
]
def rozet(tur, url):
    return (f'<a class="rozet r-{tur}" href="{e(url)}" rel="noopener"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="{SVG[tur]}"/></svg>'
            f'<span>{e(AD[tur])}</span></a>')
def blok(pid, ikon, ad, etiket, cumle, maddeler, rozetler, yakinda):
    soon = (f'<span class="yakinda">{e(yakinda)}</span>' if yakinda else "")
    rz = "".join(rozet(t,u) for t,u in rozetler)
    yalniz_soon = ' soon' if not rozetler else ''
    return (f'<article class="prog{yalniz_soon}" id="p-{pid}"><div class="prog-bas"><img src="/apps/{ikon}-icon.webp" alt="" width="64" height="64" loading="lazy">'
            f'<div><span class="kicker">{e(etiket)}</span><h3>{e(ad)}</h3></div></div>'
            f'<p class="cumle">{e(cumle)}</p><ul class="madde">' + "".join(f"<li>{e(m)}</li>" for m in maddeler) + '</ul>'
            f'<div class="rozetler">{rz}{soon}</div></article>')
def uret():
    return "\n".join(blok(*p) for p in PROG)
