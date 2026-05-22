/* Raportstore — Footer */

function Footer() {
  const { navigate } = useStore();
  const onNav = (p) => (e) => { e.preventDefault(); navigate(p); };

  return (
    <footer className="footer-root">
      <div className="footer-top">
        <div className="ft-inner container">
          <div className="ft-lede">
            <p className="eyebrow">Hírlevél</p>
            <h3 className="serif-italic" style={{fontSize: 'var(--t-h3)', marginTop: 12, lineHeight: 1.05}}>
              Inspiráció,<br/>új kollekciók,<br/>showroom események.
            </h3>
          </div>
          <form className="ft-form" onSubmit={(e) => e.preventDefault()}>
            <div className="ft-input-row">
              <input
                type="email"
                placeholder="email@példa.hu"
                className="ft-input"
                aria-label="Email"
              />
              <button type="submit" className="btn btn--clay">Feliratkozás</button>
            </div>
            <label className="ft-check">
              <input type="checkbox" />
              <span>Hozzájárulok adataim kezeléséhez az <a className="link-underline">Adatkezelési Tájékoztató</a> szerint.</span>
            </label>
          </form>
        </div>
      </div>

      <div className="footer-main">
        <div className="container ft-grid">
          <div className="ft-col ft-col--brand">
            <RaportLogo dark height={32} />
            <p className="ft-brand-blurb">
              A ROMO és kapcsolódó márkák hivatalos magyarországi importőre.<br/>
              Belsőépítészeknek, ingatlanfejlesztőknek és igényes magánügyfeleknek.
            </p>
            <div className="ft-brands">
              <span className="ft-brand-name">ROMO</span>
              <span className="ft-brand-name">Black Edition</span>
              <span className="ft-brand-name">Kirkby Design</span>
              <span className="ft-brand-name">Mark Alexander</span>
              <span className="ft-brand-name">Villa Nova</span>
              <span className="ft-brand-name">Zinc</span>
            </div>
          </div>

          <div className="ft-col">
            <p className="ft-heading">Kollekciók</p>
            <ul>
              <li><a href="#kollekciok" onClick={onNav('kollekciok')}>Új kollekciók</a></li>
              <li><a href="#kollekciok" onClick={onNav('kollekciok')}>Szövetek</a></li>
              <li><a href="#kollekciok" onClick={onNav('kollekciok')}>Tapéták</a></li>
              <li><a href="#kollekciok" onClick={onNav('kollekciok')}>Bársonyok</a></li>
              <li><a href="#kollekciok" onClick={onNav('kollekciok')}>Fátyolfüggönyök</a></li>
              <li><a href="#kollekciok" onClick={onNav('kollekciok')}>Kontrakt kollekció</a></li>
            </ul>
          </div>

          <div className="ft-col">
            <p className="ft-heading">Szolgáltatások</p>
            <ul>
              <li><a href="#moodboard" onClick={onNav('moodboard')}>Moodboard készítő</a></li>
              <li><a>Mintaküldés</a></li>
              <li><a>Árajánlat-kérés</a></li>
              <li><a>Belsőépítészeti tanácsadás</a></li>
              <li><a>Projekttámogatás (Pro)</a></li>
            </ul>
          </div>

          <div className="ft-col">
            <p className="ft-heading">Vállalat</p>
            <ul>
              <li><a href="#rolunk" onClick={onNav('rolunk')}>Rólunk</a></li>
              <li><a>Showroom — Budapest</a></li>
              <li><a>Karrier</a></li>
              <li><a>Sajtó</a></li>
              <li><a>Kapcsolat</a></li>
            </ul>
          </div>

          <div className="ft-col">
            <p className="ft-heading">Showroom</p>
            <address className="ft-addr">
              Raportstore — Budapest<br/>
              1134 Kassák Lajos utca 38.<br/>
              földszint, üzletportál<br/>
              Hétfő–Péntek 10–18<br/>
              Szombat 10–14<br/><br/>
              <a className="link-underline" href="tel:+36303432251">+36 30 343 2251</a><br/>
              <a className="link-underline" href="mailto:info@raportstore.hu">info@raportstore.hu</a>
            </address>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="container ft-bottom-inner">
          <p>© 2026 Raportstore Kft. — Minden jog fenntartva.</p>
          <div className="ft-legal-links">
            <a>ÁSZF</a>
            <a>Adatkezelés</a>
            <a>Süti beállítások</a>
            <a className="ft-roma-link">A The Romo Group része</a>
          </div>
        </div>
      </div>

      <style>{`
        .footer-root { background: var(--whisper); color: var(--ink); margin-top: 80px; }
        .footer-top {
          background: var(--bone);
          padding: 80px 0 60px;
        }
        .ft-inner {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 60px;
          align-items: end;
        }
        .ft-lede .eyebrow { color: var(--ink-soft); }
        .ft-form { display: flex; flex-direction: column; gap: 14px; }
        .ft-input-row { display: flex; gap: 0; }
        .ft-input {
          flex: 1; min-width: 0;
          background: var(--whisper);
          border: 1px solid var(--line);
          border-right: 0;
          color: var(--ink);
          padding: 14px 18px;
          font-family: inherit;
          font-size: 14px;
        }
        .ft-input::placeholder { color: var(--stone); }
        .ft-input:focus { outline: 0; border-color: var(--clay); }
        .ft-check {
          font-size: 11.5px;
          color: var(--ink-soft);
          display: flex;
          gap: 8px;
          align-items: flex-start;
          line-height: 1.5;
        }
        .ft-check a { color: var(--ink); cursor: pointer; }
        @media (max-width: 800px) {
          .ft-inner { grid-template-columns: 1fr; }
        }

        .footer-main { padding: 70px 0 50px; }
        .ft-grid {
          display: grid;
          grid-template-columns: 2fr 1fr 1fr 1fr 1.2fr;
          gap: 48px;
        }
        .ft-col--brand { max-width: 340px; }
        .ft-logo {
          color: var(--ink);
        }
        .ft-brand-blurb {
          font-size: 13px;
          line-height: 1.6;
          color: var(--ink-soft);
          margin-top: 18px;
        }
        .ft-brands {
          margin-top: 24px;
          display: flex; flex-wrap: wrap;
          gap: 6px 14px;
          padding-top: 16px;
          border-top: 1px solid var(--line);
        }
        .ft-brand-name {
          font-family: var(--font-display);
          font-size: 14px;
          font-style: italic;
          color: var(--ink-soft);
          letter-spacing: 0.02em;
        }

        .ft-heading {
          font-size: 11px;
          letter-spacing: 0.18em;
          text-transform: uppercase;
          color: var(--stone);
          margin-bottom: 16px;
        }
        .ft-col ul { list-style: none; padding: 0; margin: 0; display: flex; flex-direction: column; gap: 9px; }
        .ft-col ul a {
          font-size: 13.5px;
          color: var(--ink-soft);
          cursor: pointer;
          transition: color .2s ease;
        }
        .ft-col ul a:hover { color: var(--clay-deep); }
        .ft-addr {
          font-style: normal;
          font-size: 13px;
          line-height: 1.6;
          color: var(--ink-soft);
        }
        @media (max-width: 1000px) {
          .ft-grid { grid-template-columns: 1fr 1fr; }
          .ft-col--brand { grid-column: span 2; max-width: none; }
        }
        @media (max-width: 600px) {
          .ft-grid { grid-template-columns: 1fr; }
          .ft-col--brand { grid-column: span 1; }
        }

        .footer-bottom {
          border-top: 1px solid var(--line);
          padding: 20px 0;
          color: var(--stone);
          font-size: 11.5px;
        }
        .ft-bottom-inner {
          display: flex; justify-content: space-between; align-items: center;
          gap: 24px; flex-wrap: wrap;
        }
        .ft-legal-links { display: flex; gap: 20px; }
        .ft-legal-links a { cursor: pointer; color: var(--ink-soft); }
        .ft-legal-links a:hover { color: var(--ink); }
        .ft-roma-link {
          font-family: var(--font-display);
          font-style: italic;
          font-size: 13px;
          color: var(--ink-soft);
        }
      `}</style>
    </footer>
  );
}

window.Footer = Footer;
