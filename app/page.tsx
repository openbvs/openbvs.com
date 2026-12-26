import { veri } from '@/lib/veri';
import Menu from './bilesen/Menu';
import Liste from './bilesen/Liste';
import Imza from './bilesen/Imza';
import { Program } from './bilesen/Program';
import { Kart } from './bilesen/Kart';
import { Logo } from './bilesen/Logo';

const kanalLogo: Record<string, keyof typeof veri.svg> = {
  web: 'web', 'app-store': 'apple', 'google-play': 'play', chrome: 'chrome', downloads: 'windows', github: 'github',
};
const hukuk = [
  ['privacy-policy', 'Privacy Policy'], ['terms-of-service', 'Terms of Service'], ['cookie-policy', 'Cookie Policy'],
  ['data-protection-notice', 'Data Protection Notice'], ['medical-disclaimer', 'Medical Disclaimer'], ['contact-and-complaints', 'Contact and Complaints'],
] as const;

/** En üstteki "New" kutuları; sıra burada belirlenir, metin ve bağlantılar veri.programlar'dan gelir. */
const yeniler = ['talpa', 'prompter', 'skystrike'].flatMap((id) => veri.programlar.filter((p) => p.id === id));

export default function Home() {
  return (
    <>
      <header className="night ust">
        <div className="wrap">
          <div className="top">
            <a className="brand" href="#top"><img src="/openbvs-sea.svg" alt="" width={38} height={38} /><span><span className="o">open</span><b>bvs</b></span></a>
            <Menu />
          </div>
        </div>
      </header>
      <section className="night" id="top" aria-label="Intro">
        <div className="wrap">
          <div className="hero"><div className="hero-in"><div>
            <span className="eyebrow">openbvs · programs from BVS</span>
            <h1 className="display">The programs we build.</h1>
            <p className="lede">What exists, what is being built, and what is still only an idea.</p>
            <div className="cta">
              <a className="btn" href="#apps">See the programs</a>
              <a className="btn ghost" href="https://github.com/openbvs" target="_blank" rel="noopener noreferrer">Code on GitHub</a>
            </div>
          </div>
          <div className="magaza-rozet" aria-label="Get our apps">
            <span className="magaza-bas">Get our apps</span>
            <a href="#app-store"><img src="/badges/app-store.svg" alt="Download on the App Store" width={180} height={60} /></a>
            <a href="#google-play"><img src="/badges/google-play.png" alt="Get it on Google Play" width={203} height={60} /></a>
            <a href="#chrome"><img src="/badges/chrome-web-store.png" alt="Available in the Chrome Web Store" width={206} height={58} /></a>
          </div></div></div>
        </div>
      </section>
      <main>
        <section className="section yeni-sec" id="new">
          <div className="wrap">
            <span className="eyebrow">New</span>
            <h2 className="h2">Just released.</h2>
            <div className="progs">{yeniler.map((p) => <Program key={p.id} p={p} yeni />)}</div>
          </div>
        </section>

        <section className="section band" id="apps">
          <div className="wrap">
            <span className="eyebrow">Programs</span>
            <h2 className="h2">What each program does.</h2>
            <p className="sub">Pick a program, then the place to get it.</p>
            <div className="progs">{veri.programlar.map((p) => <Program key={p.id} p={p} />)}</div>
          </div>
        </section>

        <section className="section first" id="featured">
          <div className="wrap">
            <span className="eyebrow">Get the apps</span>
            <h2 className="h2">Where to get them.</h2>
            <p className="sub" style={{ fontSize: 14, maxWidth: 'none' }}>Live: use it today. Building: works, not public yet. Seed: still an idea. Code: <a href="https://github.com/openbvs" target="_blank" rel="noopener noreferrer">github.com/openbvs</a>.</p>
            <nav className="knav" aria-label="Where to get them">{veri.kanallar.map((k) => <a key={k.id} href={`#${k.id}`}>{k.baslik}</a>)}</nav>
            {veri.kanallar.map((k) => (
              <div className="kanal" id={k.id} key={k.id}>
                <div className="kanal-bas"><h2 className="h3k"><Logo tur={kanalLogo[k.id]} className="klogo" />{k.baslik}</h2><span className="kanal-alt">{k.alt}</span></div>
                <div className="grid">{k.kartlar.map((c) => <Kart key={c.ad + c.href} k={c} />)}</div>
              </div>
            ))}
          </div>
        </section>

        <section className="section band" id="programs">
          <div className="wrap">
            <span className="eyebrow">Programs</span>
            <h2 className="h2">All programs.</h2>
            <p className="sub">What we make, and how far along each one is.</p>
            <Liste />
          </div>
        </section>

        <section className="section night" id="log">
          <div className="wrap"><div className="split">
            <div>
              <span className="eyebrow">Log</span>
              <h2 className="h2">Built in the open, one entry at a time.</h2>
              <p className="lede" style={{ fontSize: 18 }}>Short notes from the work, in the order they happen.</p>
            </div>
            <ul className="log">
              {veri.gunluk.map((g) => <li key={g.baslik}><span className="dt">{g.tarih}</span><div><h3>{g.baslik}</h3><p>{g.metin}</p></div></li>)}
            </ul>
          </div></div>
        </section>

        <section className="section" id="about">
          <div className="wrap"><div className="about">
            <span className="eyebrow">About</span>
            <h2 className="h2">Programs from BVS, in one place.</h2>
            <p>openbvs is where we show what we are making and how far along it is: what exists, what is being built, and what is still only an idea.</p>
          </div></div>
        </section>

        <section className="section ai-band" id="ai">
          <div className="wrap">
            <span className="eyebrow">Our main work</span>
            <h2 className="h2">AI-supported spine tools.</h2>
            <p className="sub">Three tools for spine imaging and training: practise a screw, open the images, measure the spine. For education, research and measurement, not for diagnosis.</p>
            <div className="progs ai-progs">{veri.onecikan.map((p) => <Program key={p.id} p={p} ai />)}</div>
          </div>
        </section>

        <section className="section story" id="story">
          <div className="wrap story-in">
            <span className="eyebrow">Our story</span>
            <h2 className="h2">Small programs that do one job well.</h2>
            <div className="story-txt">
              <p>openbvs makes programs that each solve one real problem: a DICOM viewer that runs in the browser, a QR scanner that shows where a code leads before it opens, a password generator that never sends anything, a retro flight game.</p>
              <p>Every program is tested in daily use before it is released. When it holds up, we clean it up and publish it on the web, in the app stores and on GitHub.</p>
              <p>Many programs are free; some professional tools are paid. The ones that handle personal or health information keep it on your own device. Some are open source on GitHub.</p>
              <p className="imza">The BVS team · BVS Doctors Ltd, London</p>
            </div>
          </div>
        </section>
      </main>
      <footer className="night foot-band">
        <div className="wrap">
          <div className="foot-in">
            <div>
              <img className="big" src="/openbvs-sea.svg" alt="" width={150} height={150} />
              <Imza />
              <a className="contact" href="mailto:hello@openbvs.com">hello@openbvs.com</a>
            </div>
            <p>Nothing here is medical advice. Medical tools on this page are for education, research and measurement, not for diagnosis. Clinical services live under their own brands, such as <a href="https://bvsdoctors.uk" target="_blank" rel="noopener noreferrer">BVS Doctors</a>.</p>
          </div>
          <nav className="flinks" aria-label="Legal">{hukuk.map(([a, b]) => <a key={a} href={`/legal/${a}`}>{b}</a>)}</nav>
          <p className="coline">© 2026 BVS Doctors Ltd. openbvs is operated by BVS Doctors Ltd, registered in England and Wales (Company No. 16987192). Registered office: 71-75 Shelton Street, London, WC2H 9JQ, United Kingdom.</p>
        </div>
      </footer>
    </>
  );
}
