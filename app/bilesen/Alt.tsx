import Imza from './Imza';

const hukuk = [
  ['privacy-policy', 'Privacy Policy'], ['terms-of-service', 'Terms of Service'], ['cookie-policy', 'Cookie Policy'],
  ['data-protection-notice', 'Data Protection Notice'], ['medical-disclaimer', 'Medical Disclaimer'], ['contact-and-complaints', 'Contact and Complaints'],
] as const;

/** Alt bölüm: ana sayfada ve bütün program sayfalarında aynı. */
export default function Alt() {
  return (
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
  );
}
