/* Raportstore — Product Detail
   Single textile / design page. Replaces "buy" with "Saját mintáimhoz" +
   "Mintát kérek" + "Árajánlat".
*/

function ProductDetail() {
  const { route, navigate, addSample, hasSample, setQuoteOpen } = useStore();
  const product = ALL_PRODUCTS.find((p) => p.id === route.params.id) || ALL_PRODUCTS[0];
  const collection = COLLECTIONS.find((c) => c.id === product.collectionId);
  const [activeColor, setActiveColor] = useState(0);
  const [view, setView] = useState("flat"); // 'flat' | 'detail' | 'interior'

  const inSamples = hasSample(product.id);
  const relatedDesigns = collection.designs.filter((d) => d.id !== product.id);

  return (
    <main className="page-enter pd-root">
      <div className="container pd-crumbs-wrap">
        <nav className="crumbs">
          <a href="#home" onClick={(e) => { e.preventDefault(); navigate('home'); }}>Főoldal</a>
          <span>·</span>
          <a href="#kollekciok" onClick={(e) => { e.preventDefault(); navigate('kollekciok'); }}>Kollekciók</a>
          <span>·</span>
          <a href={"#kollekciok/" + collection.id} onClick={(e) => { e.preventDefault(); navigate('kollekciok/' + collection.id); }}>{collection.name}</a>
          <span>·</span>
          <span>{product.name}</span>
        </nav>
      </div>

      {/* ============ MAIN ============ */}
      <section className="pd-main container">
        {/* LEFT — image stack */}
        <div className="pd-images">
          <div className="pd-main-image">
            <img src={product.img} alt={product.name} className="img-cover" />
            <div className="pd-image-tools">
              <button className="pd-tool-btn" title="Nagyítás">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <circle cx="11" cy="11" r="7"></circle>
                  <path d="m20 20-3.5-3.5"></path>
                  <path d="M11 8v6M8 11h6"></path>
                </svg>
              </button>
              <button className="pd-tool-btn" title="Megosztás">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <circle cx="18" cy="5" r="3"></circle>
                  <circle cx="6" cy="12" r="3"></circle>
                  <circle cx="18" cy="19" r="3"></circle>
                  <path d="m8.6 13.5 6.8 4M15.4 6.5l-6.8 4"></path>
                </svg>
              </button>
            </div>
          </div>
          <div className="pd-thumb-row">
            <button
              className={"pd-thumb " + (view === "flat" ? "is-active" : "")}
              onClick={() => setView("flat")}
            >
              <img src={product.img} alt="" />
              <span>Lapos</span>
            </button>
            <button
              className={"pd-thumb " + (view === "detail" ? "is-active" : "")}
              onClick={() => setView("detail")}
            >
              <img src={IMG('1620656798579-1984d9e87df7', 300)} alt="" />
              <span>Közeli</span>
            </button>
            <button
              className={"pd-thumb " + (view === "interior" ? "is-active" : "")}
              onClick={() => setView("interior")}
            >
              <img src={collection.lifestyle} alt="" />
              <span>Enteriőr</span>
            </button>
          </div>
        </div>

        {/* RIGHT — info */}
        <aside className="pd-info">
          <p className="section-num">
            <a href={"#kollekciok/" + collection.id} onClick={(e) => { e.preventDefault(); navigate('kollekciok/' + collection.id); }} className="link-underline">
              {collection.name} kollekció
            </a>
          </p>
          <h1 className="pd-title">{product.name}</h1>
          <p className="pd-type"><em className="serif-italic">{product.type}</em></p>

          <div className="pd-code-row">
            <div>
              <p className="eyebrow">Cikkszám</p>
              <p className="pd-code">{product.code}</p>
            </div>
            <div>
              <p className="eyebrow">Színvariáns</p>
              <p className="pd-code">{String(activeColor + 1).padStart(2, '0')} / {String(product.variants).padStart(2, '0')}</p>
            </div>
          </div>

          {/* Color swatches */}
          <div className="pd-section">
            <div className="pd-section-head">
              <p className="eyebrow">Színvariánsok ({product.variants})</p>
              <a className="link-underline" style={{fontSize: 12.5}}>Összes szín →</a>
            </div>
            <div className="pd-colors">
              {product.accents.map((color, i) => (
                <button
                  key={i}
                  className={"pd-color " + (activeColor === i ? "is-active" : "")}
                  onClick={() => setActiveColor(i)}
                  style={{background: color}}
                  aria-label={"Színvariáns " + (i + 1)}
                />
              ))}
              {product.variants > product.accents.length &&
                [...Array(product.variants - product.accents.length)].map((_, i) => (
                  <button
                    key={"x" + i}
                    className="pd-color pd-color--placeholder"
                    aria-label={"Színvariáns"}
                  >+</button>
                ))
              }
            </div>
          </div>

          {/* Spec table */}
          <dl className="pd-specs">
            <div><dt>Típus</dt><dd>{collection.type}</dd></div>
            <div><dt>Összetétel</dt><dd>{collection.composition}</dd></div>
            <div><dt>Szélesség</dt><dd>{collection.width}</dd></div>
            <div><dt>Raport</dt><dd>{collection.repeat}</dd></div>
            <div><dt>Kopásállóság</dt><dd>{collection.rub}</dd></div>
            <div><dt>Tűzállóság</dt><dd>EN 1021-1 / EN 1021-2 / BS 5852</dd></div>
            <div><dt>Tisztítás</dt><dd>Professzionális kárpittisztítás</dd></div>
            <div><dt>Származás</dt><dd>Egyesült Királyság</dd></div>
          </dl>

          {/* Actions */}
          <div className="pd-actions">
            <button
              className={"btn btn--lg btn--block " + (inSamples ? "btn--clay" : "")}
              onClick={() => addSample(product.id)}
              disabled={inSamples}
            >
              {inSamples ? (
                <><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2"><path d="M5 12l5 5L20 7"/></svg> Saját mintáimban</>
              ) : (
                <>+ Saját mintáimhoz adás</>
              )}
            </button>
            <button className="btn btn--ghost btn--block" onClick={() => setQuoteOpen(true)}>
              Egyedi árajánlatot kérek
            </button>
            <div className="pd-action-meta">
              <span><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M3 9l9-6 9 6v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V9z"/><path d="M9 22V12h6v10"/></svg> Ingyenes mintaküldés Magyarországon belül</span>
              <span><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><circle cx="12" cy="12" r="10"></circle><path d="M12 6v6l4 2"></path></svg> 24 órán belüli árajánlat-visszaigazolás</span>
            </div>
          </div>

          {/* Pro pricing note */}
          <div className="pd-pro-note">
            <p className="eyebrow" style={{color: 'var(--clay-deep)'}}>Belsőépítészeknek</p>
            <p className="pd-pro-text">
              Belsőépítész árlistánk és projekt-kalkulációnk a Pro programban érhető el.
              <a className="link-underline" style={{marginLeft: 6, fontSize: 13}}>Belépés →</a>
            </p>
          </div>
        </aside>
      </section>

      {/* ============ EDITORIAL DETAIL ============ */}
      <section className="pd-detail">
        <div className="container pd-detail-grid">
          <div className="pd-detail-img">
            <img src={collection.lifestyle} alt={collection.name + ' enteriőr'} className="img-cover" />
          </div>
          <div className="pd-detail-text">
            <p className="section-num">A részletekben</p>
            <h2 className="pd-detail-title">
              Hagyomány,<br/>
              <em className="serif-italic">amelyet</em><br/>fel lehet ismerni.
            </h2>
            <p className="pd-detail-lede">
              A {product.name} dizájnt egy nottinghamshire-i családi szövőműhelyben szövik, ahol generációk tudását viselik a mesterek. A hagyományos drótszövőszéken készülő vágott és vágatlan épinglé bársony minden egyes szálát kézzel hangolják.
            </p>
            <div className="pd-craft">
              <div><span className="serif" style={{fontSize: 48, lineHeight: 1, color: 'var(--clay)'}}>72</span><p>év szövőhagyomány</p></div>
              <div><span className="serif" style={{fontSize: 48, lineHeight: 1, color: 'var(--clay)'}}>14</span><p>órás szövés méterenként</p></div>
              <div><span className="serif" style={{fontSize: 48, lineHeight: 1, color: 'var(--clay)'}}>100%</span><p>UK gyártás</p></div>
            </div>
          </div>
        </div>
      </section>

      {/* ============ RELATED ============ */}
      <section className="pd-related">
        <div className="container">
          <header className="pd-rel-head">
            <p className="section-num">A {collection.name} kollekcióból</p>
            <a className="link-underline" href={"#kollekciok/" + collection.id} onClick={(e) => { e.preventDefault(); navigate('kollekciok/' + collection.id); }}>
              Vissza a kollekcióhoz →
            </a>
          </header>
          <div className="pd-rel-grid">
            {relatedDesigns.slice(0, 4).map((d) => (
              <DesignCard key={d.id} d={d} collectionId={collection.id} />
            ))}
          </div>
        </div>
      </section>

      <style>{`
        .pd-crumbs-wrap { padding: 24px var(--gutter) 20px; }

        .pd-main {
          display: grid;
          grid-template-columns: 1.3fr 1fr;
          gap: 60px;
          padding: 20px 0 80px;
          align-items: flex-start;
        }

        .pd-main-image {
          aspect-ratio: 1;
          overflow: hidden;
          position: relative;
          background: var(--bone);
        }
        .pd-image-tools {
          position: absolute; bottom: 16px; right: 16px;
          display: flex; gap: 6px;
        }
        .pd-tool-btn {
          width: 38px; height: 38px;
          background: rgba(255,255,255,0.95);
          border: 0; border-radius: 999px;
          display: flex; align-items: center; justify-content: center;
          color: var(--ink);
          backdrop-filter: blur(8px);
        }

        .pd-thumb-row { display: flex; gap: 10px; margin-top: 14px; }
        .pd-thumb {
          background: none; border: 0; padding: 0;
          flex: 1;
          display: flex; flex-direction: column; gap: 8px;
          opacity: 0.6;
          transition: opacity .2s ease;
        }
        .pd-thumb.is-active { opacity: 1; }
        .pd-thumb.is-active img { outline: 1.5px solid var(--ink); outline-offset: 2px; }
        .pd-thumb img { width: 100%; aspect-ratio: 1; object-fit: cover; }
        .pd-thumb span { font-size: 11px; letter-spacing: 0.14em; text-transform: uppercase; font-weight: 500; }

        .pd-info { padding-top: 12px; position: sticky; top: 120px; }
        .pd-title {
          font-size: clamp(56px, 7vw, 96px);
          line-height: 0.9;
          letter-spacing: -0.025em;
          margin: 16px 0 4px;
        }
        .pd-type { font-size: 22px; color: var(--ink-soft); margin: 0 0 28px; }

        .pd-code-row {
          display: grid; grid-template-columns: 1fr 1fr;
          gap: 20px;
          padding: 18px 0;
          border-top: 1px solid var(--line);
          border-bottom: 1px solid var(--line);
        }
        .pd-code { font-family: var(--font-display); font-size: 19px; margin: 4px 0 0; }

        .pd-section { margin: 24px 0; }
        .pd-section-head { display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px; }
        .pd-colors {
          display: flex; flex-wrap: wrap; gap: 8px;
        }
        .pd-color {
          width: 36px; height: 36px;
          border-radius: 999px;
          border: 1.5px solid transparent;
          padding: 0;
          cursor: pointer;
          position: relative;
          background-clip: content-box;
          padding: 3px;
          box-shadow: inset 0 0 0 1px rgba(0,0,0,0.06);
        }
        .pd-color.is-active {
          border-color: var(--ink);
        }
        .pd-color--placeholder {
          background: var(--bone) !important;
          color: var(--stone);
          font-size: 14px;
          font-family: var(--font-display);
          display: flex; align-items: center; justify-content: center;
          padding: 0;
        }

        .pd-specs {
          display: grid; grid-template-columns: 1fr 1fr;
          gap: 16px 28px;
          padding: 24px 0;
          margin: 0 0 28px;
          border-top: 1px solid var(--line);
          border-bottom: 1px solid var(--line);
        }
        .pd-specs dt {
          font-size: 11px; letter-spacing: 0.16em; text-transform: uppercase;
          color: var(--stone); margin-bottom: 4px;
        }
        .pd-specs dd { margin: 0; font-size: 14px; line-height: 1.4; }

        .pd-actions { display: flex; flex-direction: column; gap: 10px; }
        .pd-action-meta {
          margin-top: 14px;
          display: flex; flex-direction: column; gap: 8px;
          font-size: 13px;
          color: var(--ink-soft);
        }
        .pd-action-meta span { display: inline-flex; align-items: center; gap: 8px; }

        .pd-pro-note {
          margin-top: 24px;
          padding: 18px 22px;
          background: rgba(184,92,56,0.06);
          border: 1px solid rgba(184,92,56,0.18);
        }
        .pd-pro-text { font-size: 13.5px; line-height: 1.5; margin-top: 6px; color: var(--ink); }

        @media (max-width: 1000px) {
          .pd-main { grid-template-columns: 1fr; }
          .pd-info { position: static; }
        }

        .pd-detail { padding: 100px 0; background: var(--whisper); }
        .pd-detail-grid {
          display: grid; grid-template-columns: 1fr 1fr; gap: 80px;
          align-items: center;
        }
        .pd-detail-img { aspect-ratio: 3/4; overflow: hidden; }
        .pd-detail-title { font-size: clamp(40px, 5vw, 76px); line-height: 0.98; margin-top: 8px; }
        .pd-detail-lede { font-size: 16px; line-height: 1.65; color: var(--ink-soft); margin-top: 24px; max-width: 50ch; }
        .pd-craft {
          margin-top: 40px;
          display: grid; grid-template-columns: repeat(3, 1fr);
          gap: 24px;
          padding-top: 32px;
          border-top: 1px solid var(--line);
        }
        .pd-craft p { font-size: 13px; line-height: 1.45; margin-top: 6px; color: var(--ink-soft); }
        @media (max-width: 900px) {
          .pd-detail-grid { grid-template-columns: 1fr; gap: 32px; }
        }

        .pd-related { padding: 100px 0; }
        .pd-rel-head {
          display: flex; justify-content: space-between; align-items: center;
          margin-bottom: 40px;
        }
        .pd-rel-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 28px; }
        @media (max-width: 1000px) { .pd-rel-grid { grid-template-columns: repeat(2, 1fr); } }
      `}</style>
    </main>
  );
}

window.ProductDetail = ProductDetail;
