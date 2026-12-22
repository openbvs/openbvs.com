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

export default function Home() {
  return (
    <>
      <header className="night" id="top">
        <div className="wrap">
          <div className="top">
            <a className="brand" href="#top"><img src="/openbvs-sea.svg" alt="openbvs seahorse mark" width={38} height={38} /><span><span className="o">open</span><b>bvs</b></span></a>
            <Menu />
          </div>
          <div className="hero"><div className="hero-in"><div>
            <span className="eyebrow">openbvs · programs from BVS</span>
            <h1 className="display">Free programs, made at a doctor’s desk.</h1>
            <p className="lede">Tools for medicine and everyday work. Every program here is free.</p>
            <div className="cta">
              <a className="btn" href="#ai">See the programs</a>
              <a className="btn ghost" href="#story">Our story</a>
              <a className="btn ghost" href="https://github.com/openbvs" target="_blank" rel="noopener noreferrer">Code on GitHub</a>
            </div>
          </div></div></div>
        </div>
      </header>
      <main>
        <section className="section story" id="story">
          <div className="wrap story-in">
            <span className="eyebrow">Our story</span>
            <h2 className="h2">Built at a surgeon’s desk, then given away.</h2>
            <div className="story-txt">
              <p>openbvs began inside a neurosurgery practice. For years the daily desk work was done by hand: looking up ICD-10 codes one at a time, saving web pages, keeping notes, opening the CD a patient brought in.</p>
              <p>So we started writing small programs for our own desk. When a program proved itself in daily use, we cleaned it up and made it free for everyone: doctors, nurses, students and anyone else who needs it.</p>
              <p>Every program on this page is free. The ones that handle health information keep it on your own device. Some are already open source on GitHub, and more will follow.</p>
              <p className="imza">Dr. Özgür Akşan, neurosurgeon, and the BVS team · BVS Doctors Ltd, London</p>
            </div>
          </div>
        </section>

        <section className="section ai-band" id="ai">
          <div className="wrap">
            <span className="eyebrow">Our main work</span>
            <h2 className="h2">AI-supported spine tools.</h2>
            <p className="sub">Three tools for spine surgery: practise a screw, open the images, measure the spine. Built at a neurosurgeon’s desk; for education, research and measurement, not for diagnosis.</p>
            <div className="progs ai-progs">{veri.onecikan.map((p) => <Program key={p.id} p={p} ai />)}</div>
          </div>
        </section>

        <section className="section band" id="apps">
          <div className="wrap">
            <span className="eyebrow">Programs</span>
            <h2 className="h2">What each program does.</h2>
            <p className="sub">All free. Pick a program, then the place to get it.</p>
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
            <p className="sub">What we make, and how far along each one is. Anything that touches patients, families or private data is not listed here.</p>
            <Liste />
            <p className="note">Sample list. The full registry will follow.</p>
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
      </main>
      <footer className="night foot-band">
        <div className="wrap">
          <div className="foot-in">
            <div>
              <img className="big" src="/openbvs-sea.svg" alt="openbvs seahorse mark" width={150} height={150} />
              <Imza />
              <a className="contact" href="mailto:hello@openbvs.com">hello@openbvs.com</a>
            </div>
            <p>Nothing here is medical advice. Clinical products live under their own brands, such as <a href="https://bvsdoctors.uk" rel="noopener">BVS Doctors</a>.</p>
          </div>
          <nav className="flinks" aria-label="Legal">{hukuk.map(([a, b]) => <a key={a} href={`/legal/${a}`}>{b}</a>)}</nav>
          <p className="coline">© 2026 BVS Doctors Ltd. openbvs is operated by BVS Doctors Ltd, registered in England and Wales (Company No. 16987192). Registered office: 71-75 Shelton Street, London, WC2H 9JQ, United Kingdom.</p>
        </div>
      </footer>
    </>
  );
}
