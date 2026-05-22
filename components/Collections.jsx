/* Raportstore — Collections overview (new collections grid)
   Magazine-style editorial grid of all collections.
*/

function Collections() {
  const { navigate } = useStore();
  const [filter, setFilter] = useState("all");

  const filters = [
    { id: "all", label: "Összes" },
    { id: "fabric", label: "Szövet" },
    { id: "velvet", label: "Bársony" },
    { id: "sheer", label: "Fátyolfüggöny" },
    { id: "wallpaper", label: "Tapéta" },
  ];

  return (
    <main className="page-enter coll-root">
      <section className="coll-head">
        <div className="container coll-head-inner">
          <nav className="crumbs">
            <a href="#home" onClick={(e) => { e.preventDefault(); navigate('home'); }}>Főoldal</a>
            <span>·</span>
            <span>Kollekciók</span>
          </nav>
          <div className="coll-head-grid">
            <div>
              <p className="section-num">2026 — Tavasz / Új kollekciók</p>
              <h1 className="coll-title">
                Az új <em className="serif-italic">brit</em><br/>textilek.
              </h1>
            </div>
            <p className="coll-lede">
              Hat új kollekció a 2026-os tavaszi szezonra a ROMO csoporttól. Bársonyok, dekoratív szövetek, fátyolfüggönyök és széles pamut-len szatén — mind brit textiltervezésű, családi szövőműhelyekben szőtt minőség.
            </p>
          </div>

          <div className="coll-filters">
            {filters.map((f) => (
              <button
                key={f.id}
                className={"coll-filter " + (filter === f.id ? "is-active" : "")}
                onClick={() => setFilter(f.id)}
              >
                {f.label}
              </button>
            ))}
            <div className="coll-meta-right">
              <span className="eyebrow">{COLLECTIONS.length} kollekció megjelenítve</span>
              <div className="coll-sort">
                <label className="eyebrow">Rendezés</label>
                <select>
                  <option>Legújabb elöl</option>
                  <option>Név szerint A–Z</option>
                  <option>Sok dizájn elöl</option>
                </select>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="coll-grid-section">
        <div className="container">
          <div className="coll-grid">
            {COLLECTIONS.map((c, i) => (
              <CollectionCard key={c.id} c={c} layout={i === 0 ? "big" : i === 3 ? "wide" : "default"} />
            ))}
            {/* Editorial filler / coming-soon */}
            <article className="coll-card coll-card-soon">
              <p className="section-num" style={{color: 'var(--stone)'}}>—</p>
              <h3 className="serif-italic" style={{fontSize: 44, lineHeight: 1, margin: '12px 0 16px'}}>Hamarosan</h3>
              <p style={{fontSize: 15, color: 'var(--ink-soft)', lineHeight: 1.5}}>
                A nyári kiegészítő kollekciók 2026 júniusában érkeznek. Iratkozzon fel hírlevelünkre, hogy elsőként értesüljön.
              </p>
              <a className="link-underline" style={{marginTop: 16, display: 'inline-block', fontSize: 14}}>Hírlevél feliratkozás →</a>
            </article>
          </div>
        </div>
      </section>

      <style>{`
        .coll-head { padding: 60px 0 50px; }
        .crumbs {
          display: flex; gap: 8px; font-size: 11.5px;
          letter-spacing: 0.1em; text-transform: uppercase;
          color: var(--stone);
        }
        .crumbs a { cursor: pointer; }
        .crumbs a:hover { color: var(--clay); }

        .coll-head-grid {
          display: grid;
          grid-template-columns: 1.4fr 1fr;
          gap: 60px;
          align-items: end;
          padding: 40px 0 50px;
          border-bottom: 1px solid var(--line);
        }
        .coll-title {
          font-size: clamp(56px, 8vw, 132px);
          line-height: 0.95;
          letter-spacing: -0.025em;
          margin-top: 16px;
        }
        .coll-lede {
          font-size: 17px;
          line-height: 1.6;
          color: var(--ink-soft);
          max-width: 50ch;
          padding-bottom: 20px;
        }
        @media (max-width: 900px) {
          .coll-head-grid { grid-template-columns: 1fr; gap: 24px; }
        }

        .coll-filters {
          display: flex;
          gap: 4px;
          align-items: center;
          padding: 22px 0 0;
          flex-wrap: wrap;
        }
        .coll-filter {
          background: none; border: 1px solid var(--line);
          padding: 10px 16px;
          font-size: 11.5px; letter-spacing: 0.14em;
          text-transform: uppercase; font-weight: 500;
          color: var(--ink-soft);
          transition: all .2s ease;
          border-radius: 999px;
        }
        .coll-filter:hover { border-color: var(--ink); color: var(--ink); }
        .coll-filter.is-active { background: var(--ink); border-color: var(--ink); color: var(--paper); }
        .coll-meta-right {
          margin-left: auto;
          display: flex; gap: 24px; align-items: center;
        }
        .coll-sort { display: flex; align-items: center; gap: 8px; }
        .coll-sort select {
          background: none; border: 0;
          font-family: inherit;
          font-size: 12.5px;
          border-bottom: 1px solid var(--ink);
          padding: 4px 18px 4px 0;
          appearance: none;
          background-image: url("data:image/svg+xml,%3Csvg width='10' height='6' viewBox='0 0 10 6' fill='none' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M1 1l4 4 4-4' stroke='%231a1815' stroke-width='1.2'/%3E%3C/svg%3E");
          background-repeat: no-repeat;
          background-position: right 0 center;
        }

        .coll-grid-section { padding: 60px 0 100px; }
        .coll-grid {
          display: grid;
          grid-template-columns: repeat(12, 1fr);
          gap: 28px 24px;
        }
        .coll-card-soon {
          grid-column: span 4;
          background: var(--bone);
          padding: 60px 40px;
          display: flex;
          flex-direction: column;
          justify-content: center;
        }
        @media (max-width: 900px) {
          .coll-card-soon { grid-column: 1 / -1; }
        }
      `}</style>
    </main>
  );
}

function CollectionCard({ c, layout = "default" }) {
  const { navigate } = useStore();
  const spanCls = layout === "big" ? "cc-big" : layout === "wide" ? "cc-wide" : "cc-default";

  return (
    <article className={"coll-card " + spanCls} onClick={() => navigate('kollekciok/' + c.id)}>
      <div className="cc-img-wrap">
        <img src={c.hero} alt={c.name} className="img-cover" />
        <span className="cc-new">Új</span>
        <div className="cc-overlay">
          <span className="cc-overlay-cta">Felfedezés →</span>
        </div>
      </div>
      <div className="cc-body">
        <div className="cc-row">
          <h3 className="cc-name">{c.name}</h3>
          <span className="eyebrow">{c.designs.length} dizájn</span>
        </div>
        <p className="cc-sub">{c.subtitle}</p>
        {layout === "big" && (
          <p className="cc-intro">{c.intro}</p>
        )}
        <div className="cc-accents">
          {c.designs.slice(0, 4).flatMap((d) => d.accents).slice(0, 6).map((color, i) => (
            <span key={i} className="swatch-dot" style={{background: color, width: 16, height: 16}} />
          ))}
        </div>
      </div>

      <style>{`
        .coll-card {
          cursor: pointer;
          display: flex; flex-direction: column;
          background: var(--paper);
        }
        .cc-default { grid-column: span 4; }
        .cc-big { grid-column: span 8; }
        .cc-wide { grid-column: span 6; }
        @media (max-width: 900px) {
          .cc-default, .cc-big, .cc-wide { grid-column: 1 / -1; }
        }

        .cc-img-wrap {
          position: relative;
          overflow: hidden;
          aspect-ratio: 4 / 3;
        }
        .cc-big .cc-img-wrap { aspect-ratio: 16 / 9; }
        .cc-wide .cc-img-wrap { aspect-ratio: 3 / 2; }

        .cc-img-wrap img { transition: transform 1.2s cubic-bezier(.2,.6,.2,1); }
        .coll-card:hover .cc-img-wrap img { transform: scale(1.05); }

        .cc-new {
          position: absolute; top: 16px; left: 16px;
          background: var(--paper); color: var(--ink);
          font-size: 11px; font-weight: 500;
          padding: 6px 12px;
          letter-spacing: 0.16em; text-transform: uppercase;
        }
        .cc-overlay {
          position: absolute; inset: 0;
          background: linear-gradient(180deg, transparent 60%, rgba(26,24,21,0.4));
          opacity: 0;
          display: flex; align-items: flex-end;
          padding: 28px;
          transition: opacity .3s ease;
        }
        .coll-card:hover .cc-overlay { opacity: 1; }
        .cc-overlay-cta {
          color: var(--paper);
          font-size: 12.5px; letter-spacing: 0.14em;
          text-transform: uppercase; font-weight: 500;
          padding-bottom: 4px;
          border-bottom: 1px solid var(--paper);
        }

        .cc-body { padding: 22px 0 0; }
        .cc-row { display: flex; justify-content: space-between; align-items: baseline; gap: 16px; }
        .cc-name {
          font-family: var(--font-display);
          font-size: 36px; line-height: 1;
          letter-spacing: -0.01em;
        }
        .cc-big .cc-name { font-size: 60px; }
        .cc-wide .cc-name { font-size: 44px; }
        .cc-sub {
          font-family: var(--font-display);
          font-style: italic;
          font-size: 18px;
          color: var(--ink-soft);
          margin: 8px 0 0;
        }
        .cc-intro { font-size: 15px; line-height: 1.6; color: var(--ink-soft); margin-top: 16px; max-width: 60ch; }
        .cc-accents { display: flex; gap: 6px; margin-top: 16px; }
      `}</style>
    </article>
  );
}

window.Collections = Collections;
