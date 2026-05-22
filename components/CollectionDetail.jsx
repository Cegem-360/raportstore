/* Raportstore — Collection Detail (Zephi-like)
   Top: hero image + collection intro and specs
   Bottom: grid of designs with color variants
*/

function CollectionDetail() {
  const { route, navigate, addSample, hasSample } = useStore();
  const collection = COLLECTIONS.find((c) => c.id === route.params.id) || COLLECTIONS[0];
  const [tab, setTab] = useState("designs"); // "designs" or "colors"

  return (
    <main className="page-enter cd-root">
      <div className="container cd-crumbs-wrap">
        <nav className="crumbs">
          <a href="#home" onClick={(e) => { e.preventDefault(); navigate('home'); }}>Főoldal</a>
          <span>·</span>
          <a href="#kollekciok" onClick={(e) => { e.preventDefault(); navigate('kollekciok'); }}>Kollekciók</a>
          <span>·</span>
          <span>{collection.name}</span>
        </nav>
      </div>

      {/* ============ HERO + INFO ============ */}
      <section className="cd-hero">
        <div className="container cd-hero-grid">
          <div className="cd-hero-img">
            <img src={collection.hero} alt={collection.name} className="img-cover" />
            <div className="cd-hero-tag">
              <span className="chip chip--clay">Új kollekció</span>
            </div>
          </div>
          <div className="cd-hero-info">
            <p className="section-num">{collection.tag}</p>
            <h1 className="cd-title">{collection.name}</h1>
            <p className="cd-subtitle"><em className="serif-italic">{collection.subtitle}</em></p>
            <p className="cd-intro">{collection.intro}</p>
            <p className="cd-description">{collection.description}</p>

            <div className="cd-meta">
              <a className="link-underline">Tűzállósági besorolás →</a>
              <a className="link-underline">Brosúra letöltése (PDF) →</a>
            </div>
          </div>
        </div>
      </section>

      {/* ============ SPECS STRIP ============ */}
      <section className="cd-specs">
        <div className="container cd-specs-inner">
          <div className="cd-spec"><dt>Típus</dt><dd>{collection.type}</dd></div>
          <div className="cd-spec"><dt>Összetétel</dt><dd>{collection.composition}</dd></div>
          <div className="cd-spec"><dt>Szélesség</dt><dd>{collection.width}</dd></div>
          <div className="cd-spec"><dt>Raport</dt><dd>{collection.repeat}</dd></div>
          <div className="cd-spec"><dt>Kopásállóság</dt><dd>{collection.rub}</dd></div>
          <div className="cd-spec"><dt>Tervező</dt><dd>{collection.designer}</dd></div>
        </div>
      </section>

      {/* ============ TABS + GRID ============ */}
      <section className="cd-grid-section">
        <div className="container">
          <div className="cd-grid-head">
            <div className="cd-tabs">
              <button
                className={"cd-tab " + (tab === "designs" ? "is-active" : "")}
                onClick={() => setTab("designs")}
              >
                Dizájnok ({collection.designs.length})
              </button>
              <span className="cd-tab-div">|</span>
              <button
                className={"cd-tab " + (tab === "colors" ? "is-active" : "")}
                onClick={() => setTab("colors")}
              >
                Összes szín ({collection.designs.reduce((sum, d) => sum + d.variants, 0)})
              </button>
            </div>
            <div className="cd-grid-meta">
              <button className="cd-sort-btn">
                Rendezés <svg width="10" height="6" viewBox="0 0 10 6" fill="none"><path d="M1 1l4 4 4-4" stroke="currentColor" strokeWidth="1.2"/></svg>
              </button>
            </div>
          </div>

          {tab === "designs" ? (
            <div className="cd-grid">
              {collection.designs.map((d) => (
                <DesignCard key={d.id} d={d} collectionId={collection.id} />
              ))}
            </div>
          ) : (
            <div className="cd-grid cd-grid--colors">
              {collection.designs.flatMap((d) =>
                d.accents.map((color, idx) => ({ d, color, idx }))
              ).map(({ d, color, idx }, i) => (
                <ColorCard key={d.id + "-" + idx} d={d} color={color} idx={idx} collectionId={collection.id} />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* ============ LIFESTYLE IMAGE ============ */}
      <section className="cd-lifestyle">
        <img src={collection.lifestyle} alt={collection.name + ' lifestyle'} className="img-cover" />
        <div className="cd-lifestyle-caption">
          <p className="eyebrow" style={{color: 'rgba(245,241,234,0.7)'}}>Enteriőr</p>
          <p className="cd-lifestyle-text">
            "A {collection.name} a fény és a textúra párbeszéde."<br/>
            <span className="serif-italic" style={{fontSize: 16}}>— Romo Studio</span>
          </p>
        </div>
      </section>

      {/* ============ RELATED ============ */}
      <section className="cd-related">
        <div className="container">
          <header className="cd-rel-head">
            <p className="section-num">Hasonló kollekciók</p>
            <h2 className="cd-rel-title">Tovább a <em className="serif-italic">történetben</em>.</h2>
          </header>
          <div className="cd-rel-grid">
            {COLLECTIONS.filter((x) => x.id !== collection.id).slice(0, 3).map((c) => (
              <article key={c.id} className="cd-rel-card" onClick={() => navigate('kollekciok/' + c.id)}>
                <div className="cd-rel-img">
                  <img src={c.hero} alt={c.name} className="img-cover" />
                </div>
                <div className="cd-rel-body">
                  <h4 className="serif" style={{fontSize: 28}}>{c.name}</h4>
                  <p className="serif-italic" style={{color: 'var(--ink-soft)', fontSize: 16}}>{c.subtitle}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <style>{`
        .cd-crumbs-wrap { padding: 24px var(--gutter); }

        .cd-hero { padding: 20px 0 40px; }
        .cd-hero-grid {
          display: grid; grid-template-columns: 1.15fr 1fr; gap: 60px;
          align-items: flex-start;
        }
        .cd-hero-img {
          position: relative;
          aspect-ratio: 4 / 3;
          overflow: hidden;
        }
        .cd-hero-tag { position: absolute; top: 20px; left: 20px; }
        .cd-hero-info { padding-top: 16px; }
        .cd-title {
          font-size: clamp(72px, 9vw, 160px);
          line-height: 0.9;
          letter-spacing: -0.03em;
          margin: 16px 0 4px;
        }
        .cd-subtitle { font-size: 28px; color: var(--ink-soft); margin: 0 0 24px; }
        .cd-intro {
          font-family: var(--font-display);
          font-size: 22px;
          line-height: 1.35;
          color: var(--ink);
          margin: 0 0 24px;
          max-width: 38ch;
        }
        .cd-description {
          font-size: 15px;
          line-height: 1.65;
          color: var(--ink-soft);
          margin: 0 0 30px;
          max-width: 50ch;
        }
        .cd-meta {
          display: flex; gap: 24px;
          padding-top: 24px;
          border-top: 1px solid var(--line);
        }
        @media (max-width: 1000px) {
          .cd-hero-grid { grid-template-columns: 1fr; }
        }

        .cd-specs {
          background: var(--bone);
          color: var(--ink);
          padding: 30px 0;
          margin: 30px 0 0;
          border-top: 1px solid var(--line);
          border-bottom: 1px solid var(--line);
        }
        .cd-specs-inner {
          display: grid;
          grid-template-columns: repeat(6, 1fr);
          gap: 32px;
        }
        .cd-spec dt {
          font-size: 11px; letter-spacing: 0.18em; text-transform: uppercase;
          color: var(--stone);
          margin-bottom: 8px;
        }
        .cd-spec dd {
          font-family: var(--font-display);
          font-size: 19px;
          line-height: 1.2;
          margin: 0;
        }
        @media (max-width: 1000px) {
          .cd-specs-inner { grid-template-columns: 1fr 1fr 1fr; gap: 20px; }
        }
        @media (max-width: 600px) {
          .cd-specs-inner { grid-template-columns: 1fr 1fr; }
        }

        .cd-grid-section { padding: 80px 0 60px; }
        .cd-grid-head {
          display: flex; justify-content: space-between; align-items: center;
          margin-bottom: 40px;
          padding-bottom: 20px;
          border-bottom: 1px solid var(--line);
        }
        .cd-tabs { display: flex; align-items: center; gap: 18px; }
        .cd-tab {
          background: none; border: 0; padding: 6px 0;
          font-family: var(--font-display);
          font-size: 22px;
          color: var(--stone);
          position: relative;
        }
        .cd-tab.is-active { color: var(--ink); }
        .cd-tab.is-active::after {
          content: ""; position: absolute; left: 0; right: 0; bottom: -22px;
          height: 1.5px; background: var(--ink);
        }
        .cd-tab-div { color: var(--line); }
        .cd-sort-btn {
          background: none; border: 0;
          font-family: inherit; font-size: 12.5px;
          letter-spacing: 0.14em; text-transform: uppercase;
          font-weight: 500;
          display: inline-flex; align-items: center; gap: 8px;
        }

        .cd-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 50px 28px;
        }
        .cd-grid--colors { grid-template-columns: repeat(6, 1fr); gap: 32px 20px; }
        @media (max-width: 1100px) {
          .cd-grid { grid-template-columns: repeat(3, 1fr); }
          .cd-grid--colors { grid-template-columns: repeat(4, 1fr); }
        }
        @media (max-width: 700px) {
          .cd-grid { grid-template-columns: 1fr 1fr; }
          .cd-grid--colors { grid-template-columns: 1fr 1fr 1fr; }
        }

        .cd-lifestyle {
          position: relative;
          aspect-ratio: 21 / 9;
          overflow: hidden;
          margin: 60px 0 0;
        }
        .cd-lifestyle-caption {
          position: absolute;
          left: var(--gutter);
          bottom: 40px;
          color: var(--paper);
          max-width: 480px;
        }
        .cd-lifestyle-text {
          font-family: var(--font-display);
          font-size: 28px;
          line-height: 1.2;
          margin-top: 12px;
        }

        .cd-related { padding: 100px 0; }
        .cd-rel-head { margin-bottom: 48px; }
        .cd-rel-title { font-size: clamp(40px, 5vw, 64px); line-height: 1; margin-top: 8px; }
        .cd-rel-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 24px;
        }
        .cd-rel-card { cursor: pointer; }
        .cd-rel-img { aspect-ratio: 4/3; overflow: hidden; }
        .cd-rel-card img { transition: transform 1s cubic-bezier(.2,.6,.2,1); }
        .cd-rel-card:hover img { transform: scale(1.05); }
        .cd-rel-body { padding-top: 18px; }
        @media (max-width: 800px) {
          .cd-rel-grid { grid-template-columns: 1fr; }
        }
      `}</style>
    </main>
  );
}

function DesignCard({ d, collectionId }) {
  const { navigate, addSample, hasSample } = useStore();
  const inSamples = hasSample(d.id);

  return (
    <article className="dc-card" onClick={() => navigate('termek/' + d.id)}>
      <div className="dc-img-wrap">
        <img src={d.img} alt={d.name} className="img-cover" />
        <button
          className={"dc-fav " + (inSamples ? "is-added" : "")}
          onClick={(e) => { e.stopPropagation(); addSample(d.id); }}
          aria-label="Saját mintáimhoz adás"
          title="Saját mintáimhoz adás"
        >
          {inSamples ? (
            <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>
          ) : (
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>
          )}
        </button>
      </div>
      <div className="dc-body">
        <h4 className="dc-name">{d.name}</h4>
        <p className="dc-code">{d.code}</p>
        <p className="dc-type">{d.type}</p>
        <div className="dc-swatches">
          {d.accents.slice(0, 5).map((c, i) => (
            <span key={i} className="swatch-dot" style={{background: c}} />
          ))}
          {d.variants > 5 && <span className="dc-more">+{d.variants - 5}</span>}
        </div>
      </div>

      <style>{`
        .dc-card { cursor: pointer; }
        .dc-img-wrap {
          position: relative;
          aspect-ratio: 1;
          overflow: hidden;
        }
        .dc-card:hover img { transform: scale(1.06); }
        .dc-card img { transition: transform .8s cubic-bezier(.2,.6,.2,1); }
        .dc-fav {
          position: absolute; top: 12px; right: 12px;
          width: 34px; height: 34px;
          border-radius: 999px;
          border: 1px solid rgba(255,255,255,0.5);
          background: rgba(255,255,255,0.92);
          color: var(--ink);
          display: flex; align-items: center; justify-content: center;
          backdrop-filter: blur(8px);
          transition: background .2s, color .2s;
        }
        .dc-fav:hover { background: var(--paper); }
        .dc-fav.is-added { background: var(--clay); color: var(--paper); border-color: var(--clay); }

        .dc-body { padding-top: 16px; }
        .dc-name { font-family: var(--font-display); font-size: 26px; line-height: 1; margin: 0; letter-spacing: -0.01em; }
        .dc-code { font-size: 13px; color: var(--ink-soft); margin: 6px 0 0; }
        .dc-type { font-family: var(--font-display); font-style: italic; font-size: 15px; color: var(--stone); margin: 6px 0 12px; }
        .dc-swatches { display: flex; gap: 5px; align-items: center; }
        .dc-more {
          font-size: 11px; color: var(--stone);
          padding: 2px 7px;
          border: 1px solid var(--line);
          border-radius: 999px;
          margin-left: 4px;
        }
      `}</style>
    </article>
  );
}

function ColorCard({ d, color, idx, collectionId }) {
  const { navigate } = useStore();
  return (
    <article className="cc2-card" onClick={() => navigate('termek/' + d.id)}>
      <div className="cc2-img" style={{background: color}}>
        <img src={d.img} alt={d.name} className="img-cover" style={{mixBlendMode: 'multiply', opacity: 0.85}} />
      </div>
      <div className="cc2-body">
        <p className="cc2-name">{d.name}</p>
        <p className="cc2-code">{d.code.split(' ')[0]} / {String(idx + 1).padStart(2, '0')}</p>
      </div>
      <style>{`
        .cc2-card { cursor: pointer; }
        .cc2-img {
          aspect-ratio: 1;
          overflow: hidden;
          position: relative;
        }
        .cc2-card img { transition: transform .8s cubic-bezier(.2,.6,.2,1); }
        .cc2-card:hover img { transform: scale(1.06); }
        .cc2-body { padding-top: 10px; }
        .cc2-name { font-family: var(--font-display); font-size: 18px; line-height: 1.1; margin: 0; }
        .cc2-code { font-size: 12px; color: var(--ink-soft); margin: 4px 0 0; }
      `}</style>
    </article>
  );
}

window.CollectionDetail = CollectionDetail;
