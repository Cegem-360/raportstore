/* Raportstore — Homepage
   Editorial / magazine style. Large display serif, asymmetric layout,
   numbered sections, generous whitespace.
*/

function Home() {
  const { navigate, audience } = useStore();
  const onNav = (p) => (e) => { e.preventDefault(); navigate(p); };

  const featuredCols = COLLECTIONS.slice(0, 3);

  return (
    <main className="page-enter home-root">

      {/* =====================  HERO  ===================== */}
      <section className="home-hero">
        <div className="hh-frame">
          <video
            className="hh-image"
            src="assets/hero-video.mp4"
            poster="assets/zephi-hero.jpg"
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
          />
          <div className="hh-overlay" />
        </div>

        <div className="hh-content">
          <div className="hh-eyebrow-row">
            <span className="eyebrow" style={{color: 'rgba(245,241,234,0.85)'}}>2026 / Tavaszi kollekció</span>
            <span className="hh-line" />
            <span className="eyebrow" style={{color: 'rgba(245,241,234,0.85)'}}>Csak Raportstore-ban</span>
          </div>

          <h1 className="hh-title">
            A szövet, <em className="serif-italic">amely</em><br/>
            a tér hangulatát írja.
          </h1>

          <div className="hh-meta">
            <div>
              <p className="eyebrow" style={{color: 'rgba(245,241,234,0.6)'}}>Bemutatkozik</p>
              <p className="hh-meta-val">Zephi — Dekoratív tűzálló bársonyok</p>
            </div>
            <div>
              <p className="eyebrow" style={{color: 'rgba(245,241,234,0.6)'}}>Designer</p>
              <p className="hh-meta-val">Romo Studio, Egyesült Királyság</p>
            </div>
            <div>
              <p className="eyebrow" style={{color: 'rgba(245,241,234,0.6)'}}>Származás</p>
              <p className="hh-meta-val">Nottinghamshire-i családi szövőműhely</p>
            </div>
          </div>

          <div className="hh-cta">
            <a href="#kollekciok/zephi" onClick={onNav('kollekciok/zephi')} className="btn btn--clay btn--lg">Felfedezem a Zephit</a>
            <a href="#moodboard" onClick={onNav('moodboard')} className="btn btn--ghost btn--lg" style={{borderColor: 'rgba(245,241,234,0.6)', color: 'var(--paper)'}}>
              Hangulat-építés
            </a>
          </div>
        </div>
      </section>

      {/* =====================  MARQUEE  ===================== */}
      <section className="home-marquee">
        <div className="hm-track">
          {[...Array(2)].map((_, i) => (
            <div key={i} className="hm-row">
              <span>Hivatalos magyarországi importőr</span><span className="hm-dot">●</span>
              <span>Ingyenes mintaküldés</span><span className="hm-dot">●</span>
              <span>Showroom — Budapest, XIII. Kassák Lajos u. 38.</span><span className="hm-dot">●</span>
              <span>Belsőépítészeknek dedikált projektszolgáltatás</span><span className="hm-dot">●</span>
              <span>30 000+ termék raktárról</span><span className="hm-dot">●</span>
            </div>
          ))}
        </div>
      </section>

      {/* =====================  EDITORIAL INTRO  ===================== */}
      <section className="home-intro">
        <div className="container hi-grid">
          <div className="hi-left">
            <p className="section-num">01 — Bemutatkozás</p>
          </div>
          <div className="hi-mid">
            <p className="eyebrow">Raportstore</p>
            <h2 className="hi-title">
              Brit textilkultúra <em className="serif-italic">magyar</em> belterekben.
            </h2>
          </div>
          <div className="hi-right">
            <p className="hi-lede">
              A Raportstore a ROMO és kapcsolódó márkák — <em>Black Edition, Kirkby Design, Mark Alexander, Villa Nova, Zinc</em> — hivatalos magyarországi importőre. Több mint hetven év szövőmesteri tudást és kortárs brit dizájnt hozunk a magyarországi belsőépítészeknek és igényes magánügyfeleknek.
            </p>
            <p className="hi-lede">
              Nem webáruház vagyunk. Egy katalógus, amelyből árajánlatot kérhet, mintát igényelhet, és személyes konzultációt egyeztethet budapesti showroomunkban.
            </p>
            <div className="hi-actions">
              <a className="link-underline" href="#rolunk" onClick={onNav('rolunk')}>Tovább a teljes történethez →</a>
            </div>
          </div>
        </div>
      </section>

      {/* =====================  FEATURED COLLECTIONS  ===================== */}
      <section className="home-feat">
        <div className="container">
          <header className="hf-head">
            <div>
              <p className="section-num">02 — Új kollekciók</p>
              <h2 className="hf-title">A 2026-os <em className="serif-italic">tavaszi</em> válogatás.</h2>
            </div>
            <a href="#kollekciok" onClick={onNav('kollekciok')} className="link-underline hf-all">Összes új kollekció →</a>
          </header>

          <div className="hf-grid">
            {/* Big editorial card */}
            <article className="hf-card hf-card--big" onClick={(e) => { e.preventDefault(); navigate('kollekciok/' + featuredCols[0].id); }}>
              <div className="hf-img-wrap">
                <img src={featuredCols[0].hero} alt={featuredCols[0].name} className="img-cover" />
                <span className="hf-new-tag">Új</span>
              </div>
              <div className="hf-card-body">
                <div className="hf-card-meta">
                  <span className="chip chip--clay">Dekoratív bársony</span>
                  <span className="eyebrow">{featuredCols[0].designs.length} dizájn / 41 színvariáció</span>
                </div>
                <h3 className="hf-card-name">{featuredCols[0].name}</h3>
                <p className="hf-card-sub">{featuredCols[0].subtitle}</p>
                <p className="hf-card-intro">{featuredCols[0].intro}</p>
                <span className="link-underline hf-card-cta">A kollekció felfedezése →</span>
              </div>
            </article>

            <div className="hf-stack">
              {featuredCols.slice(1).map((c) => (
                <article key={c.id} className="hf-card hf-card--small" onClick={() => navigate('kollekciok/' + c.id)}>
                  <div className="hf-img-wrap">
                    <img src={c.hero} alt={c.name} className="img-cover" />
                    <span className="hf-new-tag">Új</span>
                  </div>
                  <div className="hf-card-body">
                    <p className="eyebrow">{c.designs.length} dizájn</p>
                    <h4 className="hf-card-name">{c.name}</h4>
                    <p className="hf-card-sub">{c.subtitle}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* =====================  FOR DESIGNERS / FOR HOMEOWNERS  ===================== */}
      <section className="home-split">
        <div className="hs-half hs-half--pro">
          <div className="hs-content">
            <p className="eyebrow" style={{color: 'var(--clay-deep)'}}>Pro program</p>
            <h3 className="hs-title">
              <em className="serif-italic">Belsőépítészeknek</em><br/>és lakberendezőknek.
            </h3>
            <ul className="hs-list">
              <li>Belsőépítész árlista és dedikált projektkalkuláció</li>
              <li>Korlátlan mintaküldés ügyfél-prezentációhoz</li>
              <li>Privát showroom-foglalás konzultációhoz</li>
              <li>Saját moodboardok ügyfelekkel megosztva</li>
            </ul>
            <a href="#rolunk" onClick={onNav('rolunk')} className="btn">
              Belépés a Pro programba
            </a>
          </div>
          <div className="hs-img">
            <img src="assets/link-chairs.jpg" alt="Pro program" className="img-cover" />
          </div>
        </div>
        <div className="hs-half hs-half--home">
          <div className="hs-content">
            <p className="eyebrow">Magánügyfeleknek</p>
            <h3 className="hs-title">
              Az otthon, <em className="serif-italic">amely</em><br/>évtizedekig él.
            </h3>
            <ul className="hs-list">
              <li>Ingyenes mintaküldés Magyarország területére</li>
              <li>Személyes konzultáció budapesti showroomunkban</li>
              <li>Ajánlott belsőépítész partnerek hálózata</li>
              <li>Hangulattábla-építő otthoni inspirációhoz</li>
            </ul>
            <a href="#kollekciok" onClick={onNav('kollekciok')} className="btn btn--ghost">
              Kollekciók böngészése
            </a>
          </div>
          <div className="hs-img">
            <img src="assets/link-cushions.jpg" alt="Magánügyfél" className="img-cover" />
          </div>
        </div>
      </section>

      {/* =====================  MOODBOARD PROMO  ===================== */}
      <section className="home-mood">
        <div className="container hm-grid">
          <div className="hm-text">
            <p className="section-num">03 — Hangulat-építő</p>
            <h2 className="hm-title">
              Színek és minták<br/>
              <em className="serif-italic">a saját</em> palettában.
            </h2>
            <p className="hm-lede">
              Állítsa össze saját hangulattáblát szövetekből, mintákból és színpárosításokból. Mentse el, ossza meg ügyfelével vagy belsőépítészével, és kérjen rá árajánlatot egy kattintással.
            </p>
            <div className="hm-feats">
              <div><span className="serif" style={{fontSize: 32}}>1.</span><p>Válasszon mintákat<br/>katalógusunkból.</p></div>
              <div><span className="serif" style={{fontSize: 32}}>2.</span><p>Hangoljon paletták<br/>köré egy kompozíciót.</p></div>
              <div><span className="serif" style={{fontSize: 32}}>3.</span><p>Mentse el — vagy<br/>kérjen rá árajánlatot.</p></div>
            </div>
            <a href="#moodboard" onClick={onNav('moodboard')} className="btn btn--clay btn--lg">Hangulat-építés indítása</a>
          </div>
          <div className="hm-visual">
            <MoodboardPreview />
          </div>
        </div>
      </section>

      {/* =====================  PRESS / TESTIMONIAL  ===================== */}
      <section className="home-quote">
        <div className="container">
          <blockquote className="hq-block">
            <p className="hq-mark">“</p>
            <p className="hq-text">
              A Raportstore showroomja az egyetlen olyan hely Magyarországon, ahol a brit textildizájn teljes spektruma egy térben látható.<br/>
              Mintha egy szelet Nottinghamshire <em className="serif-italic">Budapest közepén</em>.
            </p>
            <footer className="hq-foot">
              <span className="serif" style={{fontSize: 20}}>Octogon Magazin</span>
              <span className="eyebrow">2026 / 03</span>
            </footer>
          </blockquote>
        </div>
      </section>

      {/* =====================  SHOWROOM  ===================== */}
      <section className="home-showroom">
        <div className="container hsr-grid">
          <div className="hsr-img">
            <img src="assets/elva-hero.jpg" alt="Showroom Budapest" className="img-cover" />
          </div>
          <div className="hsr-text">
            <p className="section-num">04 — Showroom</p>
            <h2 className="hsr-title">
              Budapest,<br/>
              <em className="serif-italic">Kassák Lajos utca 38.</em>
            </h2>
            <p className="hsr-lede">
              A teljes ROMO csoport kollekciója egy helyen, fizikailag is megfogható minőségben. Foglaljon időpontot belsőépítészeti konzultációra, vagy nézze meg a legújabb 2026-os mintákat élőben.
            </p>
            <dl className="hsr-info">
              <div><dt>Nyitvatartás</dt><dd>Hétfő–Péntek 10:00–18:00<br/>Szombat 10:00–14:00</dd></div>
              <div><dt>Időpont</dt><dd>+36 30 343 2251<br/>info@raportstore.hu</dd></div>
            </dl>
            <div className="hsr-cta">
              <a className="btn">Időpontfoglalás</a>
              <a className="link-underline">Útvonalterv Google Mapsen →</a>
            </div>
          </div>
        </div>
      </section>

      <style>{`
        /* =================== HERO =================== */
        .home-hero {
          position: relative;
          height: clamp(620px, 88vh, 880px);
          overflow: hidden;
          color: var(--paper);
        }
        .hh-frame { position: absolute; inset: 0; }
        .hh-image { width: 100%; height: 100%; object-fit: cover; transform: scale(1.02); }
        .hh-overlay {
          position: absolute; inset: 0;
          background:
            linear-gradient(180deg, rgba(26,24,21,0.08) 0%, rgba(26,24,21,0.38) 60%, rgba(26,24,21,0.55) 100%);
        }
        .hh-content {
          position: relative;
          max-width: var(--container-max);
          margin: 0 auto;
          padding: 80px var(--gutter) 60px;
          height: 100%;
          display: flex;
          flex-direction: column;
          justify-content: flex-end;
          gap: 36px;
        }
        .hh-eyebrow-row {
          display: flex; align-items: center; gap: 18px;
        }
        .hh-line { width: 60px; height: 1px; background: rgba(245,241,234,0.5); }
        .hh-title {
          font-family: var(--font-display);
          font-size: clamp(40px, 5.8vw, 88px);
          line-height: 0.98;
          letter-spacing: -0.02em;
          max-width: 22ch;
          margin: 0;
          text-shadow: 0 2px 30px rgba(0,0,0,0.25);
        }
        .hh-meta {
          display: grid; grid-template-columns: repeat(3, auto); gap: 48px;
          padding: 22px 0;
          border-top: 1px solid rgba(245,241,234,0.25);
          border-bottom: 1px solid rgba(245,241,234,0.25);
          max-width: 720px;
        }
        .hh-meta-val { font-family: var(--font-display); font-size: 18px; line-height: 1.2; margin-top: 6px; }
        .hh-cta { display: flex; gap: 14px; flex-wrap: wrap; }
        @media (max-width: 720px) {
          .hh-meta { grid-template-columns: 1fr; gap: 14px; }
        }

        /* =================== MARQUEE =================== */
        .home-marquee {
          background: var(--bone);
          color: var(--ink-soft);
          overflow: hidden;
          padding: 14px 0;
          border-top: 1px solid var(--line);
          border-bottom: 1px solid var(--line);
        }
        .hm-track {
          display: flex;
          animation: marquee 40s linear infinite;
          width: max-content;
        }
        .hm-row {
          display: flex; gap: 32px; align-items: center;
          padding-right: 32px;
          font-family: var(--font-display);
          font-style: italic;
          font-size: 18px;
          letter-spacing: 0.01em;
          white-space: nowrap;
        }
        .hm-dot { color: var(--clay); font-size: 7px; opacity: 0.7; }
        @keyframes marquee {
          from { transform: translateX(0); }
          to { transform: translateX(-50%); }
        }

        /* =================== INTRO =================== */
        .home-intro { padding: 110px 0; background: var(--whisper); }
        .hi-grid {
          display: grid;
          grid-template-columns: 1fr 4fr 3fr;
          gap: 60px;
          align-items: flex-start;
        }
        .hi-title {
          font-family: var(--font-display);
          font-size: clamp(40px, 6vw, 88px);
          line-height: 0.98;
          letter-spacing: -0.02em;
          margin-top: 16px;
          max-width: 12ch;
        }
        .hi-lede { font-size: 17px; line-height: 1.6; color: var(--ink-soft); margin-bottom: 16px; max-width: 50ch; }
        .hi-actions { margin-top: 22px; font-size: 15px; }
        @media (max-width: 900px) {
          .hi-grid { grid-template-columns: 1fr; gap: 32px; }
        }

        /* =================== FEATURED COLLECTIONS =================== */
        .home-feat { padding: 100px 0; }
        .hf-head {
          display: flex; justify-content: space-between; align-items: flex-end;
          margin-bottom: 60px; gap: 40px;
        }
        .hf-title { font-size: clamp(40px, 5.5vw, 76px); line-height: 0.98; margin-top: 12px; max-width: 18ch; }
        .hf-all { font-size: 14px; padding-bottom: 12px; }
        .hf-grid {
          display: grid;
          grid-template-columns: 2fr 1fr;
          gap: 28px;
        }
        .hf-card { cursor: pointer; }
        .hf-card--big .hf-img-wrap {
          aspect-ratio: 4 / 3;
          overflow: hidden;
          position: relative;
        }
        .hf-card--small .hf-img-wrap {
          aspect-ratio: 4 / 3;
          overflow: hidden;
          position: relative;
        }
        .hf-card img {
          width: 100%; height: 100%; object-fit: cover;
          transition: transform .9s cubic-bezier(.2,.6,.2,1);
        }
        .hf-card:hover img { transform: scale(1.04); }
        .hf-new-tag {
          position: absolute; top: 20px; left: 20px;
          background: var(--clay); color: var(--paper);
          font-size: 11px; letter-spacing: 0.16em; text-transform: uppercase;
          padding: 6px 12px;
          font-weight: 500;
        }
        .hf-card-body { padding-top: 22px; }
        .hf-card-meta {
          display: flex; justify-content: space-between; align-items: center;
          margin-bottom: 14px;
        }
        .hf-card-name {
          font-family: var(--font-display);
          font-size: 44px;
          line-height: 1;
          letter-spacing: -0.02em;
          margin: 0;
        }
        .hf-card--small .hf-card-name { font-size: 28px; }
        .hf-card-sub { font-size: 14px; color: var(--ink-soft); margin: 8px 0 0; font-style: italic; font-family: var(--font-display); font-size: 18px; }
        .hf-card-intro { font-size: 15px; line-height: 1.55; margin-top: 14px; color: var(--ink-soft); max-width: 56ch; }
        .hf-card-cta { display: inline-block; margin-top: 16px; font-size: 14px; letter-spacing: 0; text-transform: none; }
        .hf-stack { display: flex; flex-direction: column; gap: 28px; }
        @media (max-width: 1000px) {
          .hf-grid { grid-template-columns: 1fr; }
          .hf-stack { display: grid; grid-template-columns: 1fr 1fr; gap: 20px; }
        }
        @media (max-width: 640px) {
          .hf-stack { grid-template-columns: 1fr; }
        }

        /* =================== SPLIT =================== */
        .home-split {
          display: grid; grid-template-columns: 1fr 1fr;
        }
        .hs-half {
          display: grid; grid-template-columns: 1fr 1fr;
          min-height: 520px;
        }
        .hs-half--pro {
          background: #ece6dc;
          color: var(--ink);
        }
        .hs-half--home {
          background: var(--whisper);
          color: var(--ink);
        }
        .hs-content {
          padding: 60px 50px;
          display: flex; flex-direction: column; gap: 22px;
          justify-content: center;
        }
        .hs-title { font-size: clamp(32px, 3.4vw, 48px); line-height: 1; margin: 8px 0 0; }
        .hs-list { list-style: none; padding: 0; margin: 14px 0 0; display: flex; flex-direction: column; gap: 12px; font-size: 14.5px; }
        .hs-list li { padding-left: 22px; position: relative; line-height: 1.5; }
        .hs-list li::before {
          content: ""; width: 8px; height: 8px;
          background: var(--clay); position: absolute; left: 0; top: 9px;
        }
        .hs-half--home .hs-list li::before { background: var(--clay); }
        .hs-img img { width: 100%; height: 100%; }
        @media (max-width: 1100px) {
          .home-split { grid-template-columns: 1fr; }
          .hs-half { grid-template-columns: 1fr; }
          .hs-img { aspect-ratio: 16 / 9; }
        }

        /* =================== MOOD PROMO =================== */
        .home-mood { padding: 120px 0; background: var(--paper); }
        .hm-grid {
          display: grid; grid-template-columns: 1fr 1fr; gap: 80px;
          align-items: center;
        }
        .hm-title { font-size: clamp(40px, 5vw, 72px); line-height: 0.98; margin-top: 12px; }
        .hm-lede { font-size: 17px; line-height: 1.6; color: var(--ink-soft); margin-top: 24px; max-width: 50ch; }
        .hm-feats {
          margin: 36px 0 36px;
          display: grid; grid-template-columns: repeat(3, 1fr);
          gap: 24px;
          padding-top: 28px; border-top: 1px solid var(--line);
        }
        .hm-feats p { font-size: 13.5px; line-height: 1.45; margin-top: 6px; color: var(--ink-soft); }
        @media (max-width: 1000px) {
          .hm-grid { grid-template-columns: 1fr; gap: 40px; }
        }

        /* =================== QUOTE =================== */
        .home-quote { padding: 120px 0; background: var(--whisper); }
        .hq-block {
          max-width: 1100px; margin: 0 auto;
          text-align: center;
          padding: 0;
        }
        .hq-mark { font-family: var(--font-display); font-size: 140px; line-height: 0.5; color: var(--clay); margin: 0; }
        .hq-text {
          font-family: var(--font-display);
          font-size: clamp(28px, 3.4vw, 48px);
          line-height: 1.2;
          letter-spacing: -0.015em;
          margin: 20px 0 32px;
          color: var(--ink);
        }
        .hq-foot { display: flex; gap: 16px; justify-content: center; align-items: center; }
        .hq-foot .eyebrow { color: var(--stone); }

        /* =================== SHOWROOM =================== */
        .home-showroom { padding: 120px 0; }
        .hsr-grid { display: grid; grid-template-columns: 1.1fr 1fr; gap: 80px; align-items: center; }
        .hsr-img { aspect-ratio: 4/5; overflow: hidden; }
        .hsr-title { font-size: clamp(40px, 5vw, 80px); line-height: 0.98; margin-top: 12px; }
        .hsr-lede { font-size: 17px; line-height: 1.6; color: var(--ink-soft); margin-top: 24px; max-width: 50ch; }
        .hsr-info { display: grid; grid-template-columns: 1fr 1fr; gap: 32px; margin: 36px 0; padding: 28px 0; border-top: 1px solid var(--line); border-bottom: 1px solid var(--line); }
        .hsr-info dt { font-size: 11px; letter-spacing: 0.18em; text-transform: uppercase; color: var(--stone); margin-bottom: 8px; }
        .hsr-info dd { margin: 0; font-family: var(--font-display); font-size: 19px; line-height: 1.4; }
        .hsr-cta { display: flex; gap: 24px; align-items: center; flex-wrap: wrap; }
        @media (max-width: 1000px) {
          .hsr-grid { grid-template-columns: 1fr; gap: 32px; }
        }
      `}</style>
    </main>
  );
}

/* Small inline moodboard composition preview */
function MoodboardPreview() {
  return (
    <div className="mb-preview">
      <img className="mb-tile mb-tile-1" src="assets/zephi/zephi.jpg" alt="" />
      <img className="mb-tile mb-tile-2" src="assets/zephi/atiba.jpg" alt="" />
      <img className="mb-tile mb-tile-3" src="assets/zephi/zephi-02.jpg" alt="" />
      <div className="mb-palette">
        <span style={{background: '#b85c38'}}></span>
        <span style={{background: '#7a8b6f'}}></span>
        <span style={{background: '#d4b585'}}></span>
        <span style={{background: '#3d3329'}}></span>
        <span style={{background: '#f5f1ea'}}></span>
      </div>
      <div className="mb-note">
        <p className="serif-italic" style={{fontSize: 24, lineHeight: 1.1, margin: 0}}>"Tuscan evening"</p>
        <p className="eyebrow" style={{marginTop: 6}}>5 minta · 3 paletta</p>
      </div>
      <style>{`
        .mb-preview {
          position: relative;
          width: 100%;
          aspect-ratio: 5/4;
          background: var(--whisper);
          border: 1px solid var(--line);
          padding: 32px;
        }
        .mb-tile {
          position: absolute;
          object-fit: cover;
          box-shadow: 0 20px 40px -20px rgba(0,0,0,0.25), 0 2px 6px -2px rgba(0,0,0,0.12);
        }
        .mb-tile-1 { top: 6%; left: 6%; width: 38%; aspect-ratio: 1; transform: rotate(-3deg); }
        .mb-tile-2 { top: 18%; right: 12%; width: 30%; aspect-ratio: 3/4; transform: rotate(4deg); }
        .mb-tile-3 { bottom: 12%; left: 28%; width: 36%; aspect-ratio: 4/3; transform: rotate(-1deg); }
        .mb-palette {
          position: absolute;
          bottom: 32px; left: 32px;
          display: flex; gap: 6px;
          padding: 6px;
          background: var(--paper);
          box-shadow: 0 8px 20px -8px rgba(0,0,0,0.18);
        }
        .mb-palette span {
          width: 30px; height: 30px;
          display: block;
          border-radius: 999px;
          border: 1px solid rgba(0,0,0,0.08);
        }
        .mb-note {
          position: absolute;
          bottom: 32px; right: 32px;
          background: var(--ink); color: var(--paper);
          padding: 16px 20px;
          max-width: 220px;
        }
        .mb-note .eyebrow { color: rgba(245,241,234,0.6); }
      `}</style>
    </div>
  );
}

window.Home = Home;
