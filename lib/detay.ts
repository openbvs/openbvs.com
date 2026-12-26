// Program sayfalarının (/programs/<id>) metni. Kaynak: mağaza metinleri, programların kendi kodu ve siteleri (26 Ara 2026).
// Kısa ad, cümle ve bağlantılar lib/veri.ts'tedir; burada yalnız ayrıntı durur.

export type Detay = {
  /** Nedir: bir iki kısa paragraf. */ nedir: readonly string[];
  /** Özellikler: başlık + açıklama. */ ozellik: readonly (readonly [string, string])[];
  /** Nasıl kullanılır: sırayla adımlar. */ kullan: readonly string[];
  /** Bilinmesi gerekenler: ücret, gizlilik, sınırlar. */ bil: readonly string[];
  /** public/shots/<ad>.webp + açıklama. */ ekran: readonly (readonly [string, string])[];
  /** Görüntüler yatay (bilgisayar) mı? */ yatay?: boolean;
  ekranNot?: string;
  /** iPhone için gereken en düşük iOS. */ ios?: string;
};

export const detay: Record<string, Detay> = {
  talpa: {
    nedir: [
      'A PDF carries more than its pages. It can hold the author’s name, the software, the dates and the original file name. BVS Talpa takes those out before you share the file.',
      'It is named after the mole, Talpa. It was made for blind peer review, where the reader must not know who wrote the paper.',
    ],
    ozellik: [
      ['Talpa Basic', 'Removes the file details: where it came from, author field, software, dates and file name. The pages stay as they are.'],
      ['Talpa Pro', 'Does everything in Basic, and also hides author names, institutions and journal marks on the pages.'],
      ['Reads scanned pages', 'Pro reads the text in scans and inside figures, so names there can be hidden too.'],
      ['Random numbers', 'Every file comes back under a random number, all in one ZIP. The originals are not changed.'],
      ['Checks itself', 'Each file is checked again at the end. If a trace is still found, that file is held back.'],
      ['English and Turkish', 'The page and the text reading work in both languages.'],
    ],
    kullan: ['Open the page and choose Basic or Pro.', 'Tick the box, then drop your PDFs. You can add up to 20 at a time.', 'Wait for the ZIP to download.', 'Look through the result before you send it.'],
    bil: [
      'Free, no account. Your files are processed in your browser and never uploaded.',
      'Automatic removal can miss a name. The last check is yours.',
      'To limit misuse, each run is counted without storing your IP address, file names or content. After 10 runs in a day the page pauses until the next day.',
    ],
    ekran: [['talpa-1', 'BVS Talpa in the browser: choose Basic or Pro, then drop your PDFs']], yatay: true,
  },
  prompter: {
    nedir: [
      'BVS Prompter keeps your script in front of you while you film yourself. The text sits right below the camera, so you keep looking at the lens.',
      'In Voice mode it follows your speech: it moves as you talk and stops when you pause.',
    ],
    ozellik: [
      ['Three ways to scroll', 'Voice follows your speech. Auto moves at the words per minute you set. Manual moves with your finger or a remote.'],
      ['Records too', 'Film with the front or back camera after a 3-2-1 countdown. A copy is saved to Photos.'],
      ['Bring any script', 'Open Word, PDF, text, Markdown, RTF, ODT or HTML files, or paste a Google Docs or Drive link.'],
      ['iPad as a big screen', 'Show the text on an iPad while the iPhone films. They connect directly, without the internet.'],
      ['Set it your way', 'Text size, column width, line spacing, background, and a mirror view for glass prompters.'],
      ['Remote control', 'Start, pause and scroll with a Bluetooth page turner or a keyboard.'],
    ],
    kullan: ['Add your script, or paste a link to it.', 'Open the prompter and choose Voice, Auto or Manual.', 'Press the red button and start talking after the countdown.', 'Find the video in the app and in Photos.'],
    bil: ['Free. No account, no ads, no tracking.', 'Scripts and videos stay on your device. Speech recognition runs on the device when the device supports it.', 'The menus are in Turkish for now.'],
    ekran: [['prompter-1', 'The script on screen while recording'], ['prompter-2', 'Auto mode at a set speed'], ['prompter-3', 'List of scripts'], ['prompter-4', 'Text size, column width and spacing settings']],
    ekranNot: 'Screens from the App Store, in Turkish.', ios: '17',
  },
  skystrike: {
    nedir: [
      'BVS Sky Strike is a retro plane shooter. Clear the sky, pick up medals and make your guns stronger step by step. A giant enemy waits at the end of every stage.',
      'There are five stages. Finish them all and the loop starts again, harder.',
    ],
    ozellik: [
      ['5 stages', 'Blue Coast, Islands, Dunes, Snow Pass and Night Works.'],
      ['5 giant bosses', 'Each one attacks in its own way.'],
      ['5 levels of firepower', 'The more medals you collect, the wider and stronger you fire.'],
      ['Bomb, shield and nitro', 'Clear the screen, take a hit safely, or slow down time.'],
      ['Touch or tilt', 'In Touch you drag the plane with a finger. In Tilt you tilt the phone or use the joystick, and your score is doubled.'],
      ['Sound', 'Original music, sound effects and vibration.'],
    ],
    kullan: ['Choose Touch or Tilt on the first screen.', 'Drag or tilt to move. On a computer, use the arrow keys and the space bar.', 'Collect medals to raise your firepower.', 'Keep a bomb for the boss.'],
    bil: ['Free. No account, no ads, no data collected.', 'The phone app works offline.', 'In English and Turkish. Rated 12+ on the App Store.'],
    ekran: [['skystrike-1', 'Start screen with Touch and Tilt'], ['skystrike-2', 'Blue Coast stage with stronger guns'], ['skystrike-3', 'Dunes stage'], ['skystrike-4', 'A giant boss at night']], ios: '15',
  },
  skyriver: {
    nedir: [
      'BVS Sky River Game is a retro flight game over a river. Blow up the bridges, and fly over the fuel cans before your tank runs dry.',
      'It is quick to learn: steer, fire, refuel, and see how far you get.',
    ],
    ozellik: [
      ['Fuel is the clock', 'You burn fuel all the time. Fly over a can to fill up.'],
      ['Bridges', 'Every bridge is worth 500 points. Every five bridges is a new level.'],
      ['Four worlds', 'Day, sunset, night and snow.'],
      ['Tilt or joystick', 'Tilt the phone to steer and change speed, or use the joystick on the screen. Tilt has five sensitivity steps.'],
      ['Targets', 'Ships, helicopters and jets.'],
      ['Sound', 'Original music, sound effects and vibration.'],
    ],
    kullan: ['Tap to start.', 'Tilt left or right to steer, forward or back to change speed. Or use the joystick.', 'Tap the red button to fire. On a computer, use the arrow keys and the space bar.', 'Fly over fuel cans before the tank is empty.'],
    bil: ['Free. No account, no ads, no data collected.', 'The phone app works offline.', 'In English and Turkish. Rated 9+ on the App Store.'],
    ekran: [['skyriver-1', 'Start screen'], ['skyriver-2', 'Flying up the river by day'], ['skyriver-3', 'Level 2 at sunset'], ['skyriver-4', 'Night flight']], ios: '15',
  },
  pass: {
    nedir: ['BVS Pass makes strong random passwords on your own device. You choose the kind, it makes one, you copy it. It keeps nothing.'],
    ozellik: [
      ['Short, Long, Readable', 'Short has 10 characters, Long has 24. Readable has three easy groups of six, simple to say aloud and to type.'],
      ['Your own rules', 'Any length from 6 to 128. Choose lowercase, uppercase, digits and symbols.'],
      ['No look-alikes', 'Leave out characters that look the same, such as 0 and O, or 1 and l.'],
      ['Shows the strength', 'You see how strong the password is, in bits.'],
      ['Send it as a QR code', 'Show the password as a QR code to move it to the phone next to you. The code is drawn on your device.'],
    ],
    kullan: ['Choose Short, Long or Readable.', 'Open Options if a website has its own rules.', 'Tap Copy and paste it where you need it.', 'Save it in your password manager. BVS Pass does not remember it.'],
    bil: ['Free. No account, no ads, no analytics.', 'Passwords are never stored and never sent anywhere.'],
    ekran: [['pass-1', 'A readable password'], ['pass-2', 'Length and character options'], ['pass-3', 'Password shown as a QR code'], ['pass-4', 'A long password']], ios: '15',
  },
  qrcode: {
    nedir: [
      'A QR code hides its address until you open it. BVS QR Code shows you where the code leads first, and then you decide.',
      'It is useful for codes on posters, parking meters, parcels and menus, where a sticker may have been placed over the real one.',
    ],
    ozellik: [
      ['Nothing opens by itself', 'You see the address first. You press Open only if you want to.'],
      ['Follows the redirects', 'It follows short links for you and shows the real destination.'],
      ['Warns about traps', 'Red or yellow warnings for subscriptions, paid SMS and calls, payment and crypto addresses, and look-alike names.'],
      ['Checks known bad sites', 'Addresses are checked against Google Safe Browsing.'],
      ['Several codes at once', 'All codes in view are marked. Tap the one you want. Zoom in for small or distant codes.'],
    ],
    kullan: ['Open the app and allow the camera.', 'Point it at the code.', 'Read the address and the colour of the result.', 'Open it, copy it or scan another one.'],
    bil: [
      'Free. No ads, no account.',
      'The camera image stays on your device. Only the web address is sent for the safety check, and full addresses are not stored.',
      'A green result is not a guarantee. Stop on any page that asks you to confirm, subscribe or pay.',
    ],
    ekran: [['qrcode-1', 'Scanning a code'], ['qrcode-2', 'Green result with the real address'], ['qrcode-3', 'Red warning for a phishing site'], ['qrcode-4', 'Yellow warning for a payment page']],
    ekranNot: 'Screens from the App Store, in Turkish.', ios: '15',
  },
  bvsly: {
    nedir: ['bvsly keeps your links and files in one account. Shorten a link, send a large file, or collect everything about a topic on one page.'],
    ozellik: [
      ['Short links that stay', 'A short link never changes, so you can print it. Every link gets its own QR code.'],
      ['Large files', 'Send photos, videos and documents with a link. Up to 2 GB per file, open for 30 days.'],
      ['Ask for a file', 'Send someone a link and they upload the file to you.'],
      ['Shared boxes', 'Keep congress and team files together. Only the people you invite can upload.'],
      ['Notebooks', 'Collect links and files topic by topic on a single page, and share it with whoever you choose.'],
      ['See before you open', 'Add a + to the end of a short link to see where it goes. Harmful links are blocked.'],
    ],
    kullan: ['Paste a long link and press Shorten, or choose Upload for a file.', 'Copy the short link or save the QR code.', 'Sign in to keep your links. You get a 6-digit code by email; there is no password.', 'Watch how many times a link was opened in your panel.'],
    bil: ['Free to start. Without signing in you can make 3 links a day, each valid for 7 days.', 'The website is in 18 languages.'],
    ekran: [['bvsly-1', 'Shorten a link and get a QR code'], ['bvsly-2', 'Upload a file'], ['bvsly-3', 'Shared boxes'], ['bvsly-4', 'Notebooks']], ios: '15',
  },
  voice: {
    nedir: [
      'BVS Voice translates speech while people are talking. Open a room, share one link, and everyone listens in their own language on their own phone.',
      'It runs in the browser. There is no app to install and no interpreter booth to build.',
    ],
    ozellik: [
      ['Monolog: one speaker, many listeners', 'For congresses and lectures. Listeners scan a QR code and choose their language. The hall screen shows subtitles.'],
      ['Dialog: two people', 'A video call where each side speaks their own language and hears the other in theirs, with subtitles.'],
      ['Many languages', 'More than 70 languages, up to 20 at once in a room.'],
      ['For work and teaching', 'Doctor and patient, teacher and student, seller and buyer, speaker and audience.'],
    ],
    kullan: ['Create an account and add credit.', 'Open a room: Monolog or Dialog.', 'Share the link or the QR code.', 'Start talking. Each listener chooses a language.'],
    bil: ['Paid. You pay only for the minutes you use.', 'Calls are not recorded. Speech is translated in memory and not archived.', 'It is in beta. The translation is made by AI and can be wrong, so confirm anything important.'],
    ekran: [['voice-1', 'BVS Voice: a two-language video call and a listener’s phone']], yatay: true,
  },
  octa: {
    nedir: ['BVS Octa brings eight small daily habits together in one calm app. One ring shows your day: move, walk, drink water, breathe.'],
    ozellik: [
      ['Exercise', 'A 10-minute daily routine and a back and neck programme, with drawings, timers and repetition counters.'],
      ['Steps', 'Shows your daily step count from Health Connect. Steps only, nothing else.'],
      ['Water', 'Count your glasses with one tap and set your own goal.'],
      ['Breathe', 'A slow breathing guide, with calm music made for the app.'],
      ['Reminders', 'Your words, your times: a tablet, a glass of water, or stand up every 30 minutes.'],
      ['Large text', 'Bigger letters and a simpler screen, offered at the first start.'],
    ],
    kullan: ['Choose your language and text size.', 'Set the reminders you want.', 'Follow the day’s ring: tap Done or Later.'],
    bil: [
      'Free. No ads, no account, no tracking. Your data stays on your phone.',
      'In English and Turkish. Android only for now.',
      'A general wellness app, not a medical device. Ask your doctor or physiotherapist before you start new exercises, and stop any exercise that increases your pain.',
    ],
    ekran: [['octa-1', 'Your day at a glance'], ['octa-2', 'A guided exercise with a timer'], ['octa-3', 'Today’s 10 minutes'], ['octa-4', 'Breathing guide']],
  },
  spine: {
    nedir: ['BVS Spine is a simple guide to 16 everyday back and neck exercises. You watch, listen and follow along at home.'],
    ozellik: [
      ['16 movements', 'Eight for the lower back and eight for the neck. Each has a drawing, a short video and spoken guidance.'],
      ['Counts for you', 'A hold timer and a repetition counter, with a spoken count.'],
      ['Tick off your day', 'Mark that you exercised and see the last seven days in one row.'],
      ['Easy to follow', 'Large text, optional music, and it continues where you left off.'],
    ],
    kullan: ['Choose Back or Neck.', 'Press Start and follow the video and the voice.', 'Tick the box when you finish.'],
    bil: [
      'Free. No ads, no account. Works offline, and no data leaves your phone.',
      'In English and Turkish.',
      'A general exercise guide, not a medical device. Ask your doctor or physiotherapist first, especially after surgery or an injury. Stop any exercise that makes your pain worse, and see a doctor if pain spreads to your arm or leg, or if you notice numbness or weakness.',
    ],
    ekran: [['spine-1', 'A movement with video and voice'], ['spine-2', 'List of back exercises'], ['spine-3', 'Tick off your day'], ['spine-4', 'Spoken guidance and large text settings']], ios: '15',
  },
  icd10: {
    nedir: [
      'BVS ICD-10 is a small dictionary of diagnosis codes in your browser. Type the code or the name of the illness, in Turkish or English, and see the match.',
      'It is made for doctors, medical secretaries, students, and patients who want to understand a report.',
    ],
    ozellik: [
      ['Search by code or name', 'M51.1, m511 or a word from the diagnosis: all of them work.'],
      ['Everyday words', '394 groups of lay terms and clinical abbreviations lead to the official name.'],
      ['Right-click a code', 'Select a code on any page, right-click, and see what it means.'],
      ['Favourites', 'Keep the codes you use often. Your last searches stay close.'],
      ['Copy with one click', 'The code alone, or the code with its name.'],
    ],
    kullan: ['Click the icon, or press Alt+Shift+I.', 'Type a code or a word.', 'Move with the arrow keys and press Enter to open the card.', 'Copy the code.'],
    bil: ['Free, no ads. Works offline and collects nothing.', '14,521 codes. Turkish names come from the Ministry of Health table, English names from the CDC ICD-10-CM list.', 'A code reference. It does not make a diagnosis.'],
    ekran: [['icd10-1', 'Search with everyday words'], ['icd10-2', 'Code card with copy buttons']], yatay: true, ekranNot: 'Screens from the Chrome Web Store, in Turkish.',
  },
  capture: {
    nedir: ['BVS Capture saves a whole web page as one picture or document, from top to bottom, not just the part on your screen.'],
    ozellik: [
      ['The whole page', 'It scrolls for you and joins the parts into one clean image. Pages with their own scrolling panels work too.'],
      ['PNG, JPEG or PDF', 'A picture for a message, a PDF for a file.'],
      ['Keyboard shortcut', 'Alt+Shift+S captures without opening the popup.'],
      ['Stays with you', 'The file is made on your computer. Nothing is collected.'],
    ],
    kullan: ['Open the page you want to save.', 'Click the BVS Capture icon, or press Alt+Shift+S.', 'Choose the format.', 'Find the file in your Downloads folder.'],
    bil: ['Free. No account, no tracking.', 'Chrome shows a “started debugging this browser” bar while it captures. That is how the extension reads the full page.'],
    ekran: [['capture-1', 'The whole page, not just the screen'], ['capture-2', 'Save as PNG, JPEG or PDF']], yatay: true,
  },
  notes: {
    nedir: ['BVS Notes is a small notebook in your browser’s toolbar. Click, write, done. If you want, your notes also go to your own Google Drive.'],
    ozellik: [
      ['One click away', 'No new tab. The note is saved as you type.'],
      ['Google Drive, if you want', 'Sign in with Google and the notes are copied to a folder in your own Drive.'],
      ['Folders and colours', 'Keep meetings, tasks and ideas apart.'],
      ['Instant search', 'Find a note by any word in it.'],
      ['Take them with you', 'Export all notes as text files.'],
    ],
    kullan: ['Click the BVS Notes icon.', 'Write a title and your note.', 'Choose a folder or a colour.', 'Sign in with Google if you want a copy in Drive.'],
    bil: ['Free. No subscription.', 'Notes stay in your browser and in your own Drive, not on our servers.'],
    ekran: [['notes-1', 'Your notes in the toolbar'], ['notes-2', 'Writing a note']], yatay: true,
  },
  '3dn': {
    nedir: [
      '3D Neurosurgery teaches brain and spine surgery in three dimensions. It has 3D models built from open anatomy data, and short animations of the steps of an operation.',
      'Everything is open. You can use it in lessons and talks.',
    ],
    ozellik: [
      ['Models you can turn', 'Drag to rotate, scroll to zoom, in the browser.'],
      ['Short animations', '20 to 50 seconds: entry point, angle, depth, and the vessel and nerve nearby.'],
      ['Built by measurement', 'Distances and angles are measured on the model and compared with published values.'],
      ['Learning objectives', 'Each work says what it teaches.'],
      ['Files to download', 'MP4 video, GLB model and JPG image.'],
    ],
    kullan: ['Open the site and choose a work.', 'Watch the animation or turn the model.', 'Download the file you need.', 'Use it in your lesson and cite the source.'],
    bil: ['Free, no registration.', 'Licence: media CC BY-SA 4.0, text CC BY 4.0.', 'In English at 3dneurosurgery.org, in Turkish at beyincerrahi.org.', 'For teaching. Not for planning a real operation.'],
    ekran: [['3dn-1', '3D Neurosurgery home page']], yatay: true,
  },
  viewer: {
    nedir: [
      'A patient brings an MRI on a CD, and the images do not open. SpineYOYO Viewer was made for that moment. It opens medical images in your browser, with nothing to install.',
      'The images stay on your computer. They are not uploaded.',
    ],
    ozellik: [
      ['Opens what you have', 'A file, a folder, a ZIP or a hospital CD. CT, MR, X-ray and ultrasound.'],
      ['Measures', 'Cobb angle, length and angle. Save the results as CSV.'],
      ['Slices and 3D', 'Scroll the slices, see other planes (MPR) and a 3D view of the bone.'],
      ['Works on old computers', 'Built to run on low-end hospital computers too.'],
      ['Open source', 'The browser version is on GitHub under the MIT licence.'],
    ],
    kullan: ['Open the viewer.', 'Drop the file, the folder, the ZIP or the CD on the page.', 'Choose the series from the list.', 'Scroll the slices and measure.'],
    bil: ['Free, no sign-up in the browser.', 'There is also a Mac version. It needs a free number, which comes by email. The Windows version is listed as coming soon.', 'For education, research and measurement. Not for diagnosis.'],
    ekran: [['viewer-1', 'SpineYOYO Viewer: drop a file, a folder, a ZIP or a CD']], yatay: true,
  },
  zimm: {
    nedir: ['SpineYOYO ZIMM measures the spine from a picture of your PACS screen. You paste the screen and mark the points, and it gives you the angles.'],
    ozellik: [
      ['Paste and measure', 'Print Screen, then Ctrl+V. The screen is cropped for you.'],
      ['Hide the name', 'The patient name area can be blacked out.'],
      ['Cobb angle', 'With a check of the end vertebrae.'],
      ['Sagittal alignment', 'Measures the side view of the spine as well.'],
      ['Degrees and millimetres', 'Angles directly, millimetres after calibration.'],
    ],
    kullan: ['Enter your invite code.', 'Copy the PACS screen and paste it on the page.', 'Black out the name area.', 'Mark the points and read the angles.'],
    bil: ['For physicians, by invitation for now. ZIMM will be a paid tool.', 'The image stays on your computer and is not sent to a server.', 'For education and research. It does not replace clinical judgement.'],
    ekran: [['zimm-1', 'SpineYOYO ZIMM: Cobb angles on a demo film']], yatay: true,
  },
  spineaim: {
    nedir: ['SpineAim is a training simulator for one difficult step in neck surgery: placing a screw in the first neck vertebra (C1). You place the screw on a 3D bone, then see how close you came to the reference technique.'],
    ozellik: [
      ['Real anatomy', 'The 3D vertebra is built from real anatomy. Look at it from any angle.'],
      ['Graded', 'Your screw is compared with the reference technique: Hu grade and Gertzbein-Robbins class.'],
      ['Shows the margin', 'How many millimetres are left to the vertebral artery.'],
    ],
    kullan: ['Turn the vertebra and choose your entry point.', 'Set the direction and place the screw.', 'Read your grade and the safety margin, then try again.'],
    bil: ['Not released yet.', 'For training. Not for planning a real operation.'],
    ekran: [],
  },
};
