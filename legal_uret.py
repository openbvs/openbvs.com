# openbvs yasal sayfalar üretici — bvsdoctors.uk /legal/* düzeninin openbvs'e uyarlanmış hâli (BVS Doctors Ltd, İngiltere)
import pathlib, html, re
e = html.escape
UPDATED = "September 30, 2026"; VER = "v01"
# Metni değişen sayfa kendi sürümünü ve tarihini alır; eski sürüm ARŞİV/yasal altında durur
SURUM = {"privacy-policy": ("v03", "December 26, 2026")}
CO = "BVS Doctors Ltd"; CRN = "16987192"
ADDR = "71-75 Shelton Street, London, WC2H 9JQ, United Kingdom"
MAIL = "hello@openbvs.com"
PAGES = [
 ("privacy-policy","Privacy Policy",[
  ("Controller and Scope",[
   f"{CO}, registered in England and Wales (Company No. {CRN}), acts as the data controller for personal data processed through openbvs.com.",
   "This policy explains what personal data is handled when you visit this website or write to us, why, and what rights you have."]),
  ("Information We Collect",[
   f"We do not run accounts, sign-in, forms, analytics or advertising on this website. The only personal data we receive directly is what you choose to send us, such as your name, email address and the content of your message when you write to {MAIL}.",
   "Our hosting provider processes technical data needed to deliver the website and keep it secure, such as your IP address and request logs. The website's fonts are served from our own website, so loading a page does not contact Google Fonts.",
   "This policy also covers BVS Talpa (talpa.openbvs.com). Talpa processes your PDF files in your browser; the files, their names and their content are not sent to us or to anyone else.",
   "To limit misuse, Talpa counts each run. We keep the hour, the number of PDFs, the mode chosen, the country and a temporary code. The code is made from your IP address with a random key that is deleted every week, after which it can no longer be linked to an address. We do not store the IP address itself. These records are deleted after 30 days. After 10 runs in a day, further runs from the same connection are paused until the next day.",
   "Please do not send health information or medical documents to this address."]),
  ("Lawful Basis and Use",[
   "We process this data on the basis of our legitimate interests in running and securing the website, and, when you write to us, to respond to your message at your request.",
   "We do not sell personal data and we do not use it for advertising or profiling."]),
  ("Sharing, Transfers, and Retention",[
   "We share personal data only with the service providers needed to run the website and receive email: Cloudflare (hosting and email forwarding) and Google (the mailbox that receives forwarded email).",
   "Where this involves transfers outside the United Kingdom, we rely on the safeguards those providers offer. We keep emails only as long as needed to reply and for reasonable record-keeping."]),
  ("Security and Your Rights",[
   "We use proportionate technical and organisational measures to protect personal data against unauthorised access, loss or alteration.",
   f"Under UK data protection law you may ask for access, correction, deletion, restriction, objection and portability of your personal data. For any request, write to {MAIL}. You may also complain to the UK Information Commissioner's Office (ico.org.uk)."]),
 ]),
 ("terms-of-service","Terms of Service",[
  ("Acceptance and Scope",[
   "These Terms govern your use of openbvs.com. By using the website you agree to these Terms and the related legal notices.",
   f"The website is operated by {CO} (Company No. {CRN})."]),
  ("Nature of the Website",[
   "openbvs is a showcase of programs and projects. Its content is informational. It does not offer medical services, and nothing on it creates a doctor-patient relationship.",
   "Programs listed as building or seed are not yet public and may change or never be released."]),
  ("Use of the Website",[
   "You agree to use the website lawfully and not to interfere with its security or availability.",
   "Names, logos and content on this website may not be copied or reused without permission."]),
  ("Liability and Changes",[
   "The website is provided as it is. To the maximum extent permitted by law, we exclude liability for indirect or consequential loss arising from its use.",
   "We may update these Terms from time to time and will show the revised date on this page."]),
  ("Jurisdiction",[
   "These Terms are governed by the laws of England and Wales. The courts of England and Wales have jurisdiction unless mandatory consumer law provides otherwise."]),
 ]),
 ("cookie-policy","Cookie Policy",[
  ("Purpose of Cookies",[
   "Cookies are small files placed on your device to support secure operation, remember preferences or measure traffic."]),
  ("What This Website Uses",[
   "openbvs.com does not set cookies. It does not use analytics, advertising or tracking tools, so it does not show a cookie banner.",
   "If this changes, we will update this page and ask for your consent where the law requires it."]),
  ("Control and Consent",[
   "You can manage or block cookies in your browser settings at any time. Because this website sets none, doing so does not affect how it works."]),
 ]),
 ("data-protection-notice","Data Protection Notice",[
  ("Compliance Framework",[
   f"This notice describes how personal data is handled through openbvs.com and what rights you have under UK data protection law. The data controller is {CO} (Company No. {CRN})."]),
  ("Minimisation and Accuracy",[
   "We collect only the data you send us and the technical data needed to deliver and secure the website. We keep records accurate and limit access to people who need it."]),
  ("Retention and Deletion",[
   "Emails are kept only as long as needed to respond and for reasonable record-keeping, and are then deleted or archived as required by law."]),
  ("Transfers and Safeguards",[
   f"Where our providers process data outside the United Kingdom, we rely on the contractual and organisational safeguards they offer. To exercise your rights, write to {MAIL}."]),
 ]),
 ("medical-disclaimer","Medical Disclaimer",[
  ("General Information Only",[
   "Content on openbvs.com, including descriptions of programs such as 3D Anatomy and SpineYOYO, is for information, education and research. It is not medical advice, diagnosis or treatment."]),
  ("No Doctor-Patient Relationship",[
   "Using this website or contacting us does not create a doctor-patient relationship. Clinical decisions remain the responsibility of licensed healthcare professionals after case-specific evaluation."]),
  ("Emergencies",[
   "If you think you have a medical emergency, contact your local emergency services immediately (999 in the UK, 112 in the EU)."]),
 ]),
 ("contact-and-complaints","Contact and Complaints",[
  ("Company Contact Details",[
   CO, f"Registered Office: {ADDR}", f"Company No. {CRN}, registered in England and Wales", f"Email: {MAIL}"]),
  ("Complaints Procedure",[
   "To make a complaint, please send your name, contact details and a clear summary of the issue.",
   "We aim to acknowledge complaints promptly and reply after review."]),
  ("Escalation and Resolution",[
   "If you are unhappy with the first response, you may ask for a senior review. Complex matters may take longer to investigate fairly."]),
 ]),
]
NAMES = {s:t for s,t,_ in PAGES}
LINKS = [("privacy-policy","Privacy Policy"),("terms-of-service","Terms of Service"),("cookie-policy","Cookie Policy"),("data-protection-notice","Data Protection Notice"),("medical-disclaimer","Medical Disclaimer"),("contact-and-complaints","Contact and Complaints")]
def foot_links(): return " ".join(f'<a href="/legal/{s}">{e(t)}</a>' for s,t in LINKS)

src = pathlib.Path("ek/yasal-sablon.html").read_text(encoding="utf-8")
head_pre = src.split("<style>")[0]
css = src.split("<style>")[1].split("</style>")[0]
EXTRA = """
.legal{padding:64px 0 96px}.legal .wrap{max-width:820px}
.legal h1{font-size:clamp(34px,5vw,52px);line-height:1.08;margin:12px 0 10px}
.legal .meta{font-family:var(--mono);font-size:12px;letter-spacing:.06em;color:var(--ink-3)}
.legal .lead{font-size:18px;color:var(--ink-2);margin-top:14px}
.toc{margin:32px 0 8px;padding:20px 24px;background:var(--paper-2);border-radius:10px}
.toc b{font-family:var(--mono);font-size:12px;letter-spacing:.12em;text-transform:uppercase;color:var(--ink-2);font-weight:500}
.toc ol{margin:10px 0 0;padding-left:20px}.toc a{display:inline-flex;align-items:center;min-height:44px}
.legal section{padding-top:34px}.legal h2{font-size:26px;line-height:1.2;margin-bottom:10px}
.legal h2 span{font-family:var(--mono);font-size:13px;color:var(--sea-ink);margin-right:10px;letter-spacing:.06em}
.legal section p{margin-top:12px;color:var(--ink-2)}
.back{display:inline-flex;align-items:center;min-height:44px;font-size:15px}
.legal-list{list-style:none;padding:0;margin:28px 0 0}.legal-list li{border-top:1px solid var(--line)}.legal-list li:last-child{border-bottom:1px solid var(--line)}
.legal-list a{display:flex;justify-content:space-between;align-items:center;min-height:56px;font-size:19px;font-family:var(--serif);color:var(--ink)}
.legal-list a:hover{color:var(--sea-ink);text-decoration:none}
.flinks{display:flex;flex-wrap:wrap;gap:0 22px;margin-top:8px}.flinks a{display:inline-flex;align-items:center;min-height:44px;font-size:14px;color:var(--on-night-2)}.flinks a:hover{color:#fff}
.coline{font-size:13px;color:var(--on-night-2);max-width:none;margin-top:18px}
"""
def head(title, desc, path):
    h = head_pre
    h = re.sub(r"<title>.*?</title>", f"<title>{e(title)} — openbvs</title>", h)
    h = re.sub(r'<meta name="description"[^>]*>', f'<meta name="description" content="{e(desc)}">', h)
    h = re.sub(r'<meta property="og:title"[^>]*>', f'<meta property="og:title" content="{e(title)} — openbvs">', h)
    h = re.sub(r'<meta property="og:description"[^>]*>', f'<meta property="og:description" content="{e(desc)}">', h)
    h = re.sub(r'<meta property="og:url"[^>]*>', f'<meta property="og:url" content="https://openbvs.com{path}">', h)
    h = re.sub(r'<meta name="twitter:title"[^>]*>', f'<meta name="twitter:title" content="{e(title)} — openbvs">', h)
    h = re.sub(r'<meta name="twitter:description"[^>]*>', f'<meta name="twitter:description" content="{e(desc)}">', h)
    h = re.sub(r'<link rel="canonical"[^>]*>', f'<link rel="canonical" href="https://openbvs.com{path}">', h)
    return h
TOP = '<header class="night"><div class="wrap"><div class="top"><a class="brand" href="/"><img src="/openbvs-sea.svg" alt="" width="38" height="38"><span><span class="o">open</span><b>bvs</b></span></a><a class="back" href="/" style="color:var(--on-night-2)">&larr; Back to Home</a></div></div></header>'
FOOT = f'''<footer class="night foot-band"><div class="wrap"><div class="foot-in"><div><div class="sig" role="img" aria-label="openbvs, BVS Doctors London"><span class="so">open</span><b class="sb">bvs</b><span class="sr"></span><span class="sc">BVS Doctors London</span></div><a class="contact" href="mailto:{MAIL}">{MAIL}</a></div><p>Nothing here is medical advice. Clinical products live under their own brands, such as <a href="https://bvsdoctors.uk" target="_blank" rel="noopener noreferrer">BVS Doctors</a>.</p></div>
<nav class="flinks" aria-label="Legal">{foot_links()}</nav>
<p class="coline">&copy; 2026 {CO}. openbvs is operated by {CO}, registered in England and Wales (Company No. {CRN}). Registered office: {ADDR}.</p></div></footer>'''
JSFIT = """<script>
(function(){var s=document.querySelector('.sig');if(!s)return;function fit(){var o=s.querySelector('.so'),c=s.querySelector('.sc');var x=document.createElement('canvas').getContext('2d');var cs=getComputedStyle(c);x.font=cs.fontWeight+' 100px '+cs.fontFamily;var w1=x.measureText('BVS Doctors').width/100,sp=x.measureText(' ').width/100;c.style.fontSize=(o.getBoundingClientRect().width/(w1+sp))+'px'}(document.fonts&&document.fonts.ready?document.fonts.ready:Promise.resolve()).then(fit);addEventListener('resize',fit)})();
</script>"""
out = pathlib.Path("public/legal"); out.mkdir(parents=True, exist_ok=True)
for slug, title, secs in PAGES:
    ver, tarih = SURUM.get(slug, (VER, UPDATED))
    toc = "".join(f'<li><a href="#s{i}">{e(h)}</a></li>' for i,(h,_) in enumerate(secs,1))
    body = "".join(f'<section id="s{i}"><h2><span>{i:02d}</span>{e(h)}</h2>' + "".join(f"<p>{e(p)}</p>" for p in ps) + "</section>" for i,(h,ps) in enumerate(secs,1))
    desc = f"{title} for openbvs.com, operated by {CO}."
    page = (head(title, desc, f"/legal/{slug}") + "<style>" + css + EXTRA + "</style>\n</head>\n<body>\n" + TOP +
      f'<main class="legal"><div class="wrap"><span class="eyebrow">Legal</span><h1>{e(title)}</h1><div class="meta">{ver} &middot; Updated {tarih}</div><p class="lead">Official policy and legal information for {CO} services and website use.</p><nav class="toc" aria-label="On this page"><b>On this page</b><ol>{toc}</ol></nav>{body}</div></main>\n' + FOOT + "\n" + JSFIT + "\n</body>\n</html>\n")
    (out/f"{slug}.html").write_text(page, encoding="utf-8")
items = "".join(f'<li><a href="/legal/{s}"><span>{e(t)}</span><span aria-hidden="true">&rarr;</span></a></li>' for s,t in LINKS)
idx = (head("Legal", f"Legal pages for openbvs.com, operated by {CO}.", "/legal/") + "<style>" + css + EXTRA + "</style>\n</head>\n<body>\n" + TOP +
  f'<main class="legal"><div class="wrap"><span class="eyebrow">Legal</span><h1>Legal information</h1><p class="lead">Policies for openbvs.com, operated by {CO}.</p><ul class="legal-list">{items}</ul></div></main>\n' + FOOT + "\n" + JSFIT + "\n</body>\n</html>\n")
(out/"index.html").write_text(idx, encoding="utf-8")
# Site haritasını derleme-oncesi.mjs yazar.
print("yasal sayfalar:", len(PAGES)+1)
