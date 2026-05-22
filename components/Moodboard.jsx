/* Raportstore — Moodboard builder
   Curated palette + fabric + color builder. Pick from a library, arrange
   on an editorial canvas, save or request quote on the whole composition.
*/

function Moodboard() {
  const { navigate, addSample, samples, saveMoodboard, moodboards, deleteMoodboard, setQuoteOpen, setDrawerOpen } = useStore();

  const [boardName, setBoardName] = useState("Új hangulat");
  const [boardNote, setBoardNote] = useState("");
  const [tiles, setTiles] = useState([]); // {productId, x, y, w, rot}
  const [palette, setPalette] = useState(["#b85c38", "#7a8b6f", "#d4b585", "#3d3329", "#f5f1ea"]);
  const [activePreset, setActivePreset] = useState(null);
  const [showSaved, setShowSaved] = useState(false);
  const [libFilter, setLibFilter] = useState("all");
  const [savedFlash, setSavedFlash] = useState(false);

  const boardRef = useRef(null);

  const loadPreset = (preset) => {
    setActivePreset(preset.id);
    setBoardName(preset.name);
    setBoardNote(preset.blurb);
    setPalette(preset.palette);
    // Lay out tiles in a curated arrangement
    const positions = [
      { x: 6, y: 8, w: 36, rot: -2 },
      { x: 46, y: 16, w: 28, rot: 3 },
      { x: 18, y: 50, w: 32, rot: -1 },
      { x: 56, y: 52, w: 28, rot: 2 },
    ];
    setTiles(
      preset.products.map((pid, i) => ({
        productId: pid,
        ...(positions[i] || { x: 10 + i * 8, y: 30 + i * 6, w: 24, rot: 0 }),
      }))
    );
  };

  const addTile = (productId) => {
    setTiles((t) => {
      if (t.find((x) => x.productId === productId)) return t;
      // Position new tile somewhere reasonable
      const idx = t.length;
      const positions = [
        { x: 6, y: 8, w: 32, rot: -2 },
        { x: 50, y: 14, w: 26, rot: 3 },
        { x: 14, y: 46, w: 30, rot: -1 },
        { x: 58, y: 52, w: 26, rot: 2 },
        { x: 32, y: 30, w: 28, rot: -3 },
        { x: 4, y: 70, w: 24, rot: 1 },
      ];
      return [...t, { productId, ...(positions[idx] || { x: 30, y: 30, w: 24, rot: 0 }) }];
    });
  };

  const removeTile = (productId) => {
    setTiles((t) => t.filter((x) => x.productId !== productId));
  };

  // Drag interaction
  const dragRef = useRef(null);
  const onTileDown = (e, productId) => {
    e.preventDefault();
    const board = boardRef.current.getBoundingClientRect();
    const tile = tiles.find((t) => t.productId === productId);
    if (!tile) return;
    const startX = e.clientX;
    const startY = e.clientY;
    const startTileX = tile.x;
    const startTileY = tile.y;

    const onMove = (ev) => {
      const dx = ((ev.clientX - startX) / board.width) * 100;
      const dy = ((ev.clientY - startY) / board.height) * 100;
      setTiles((tiles) =>
        tiles.map((t) =>
          t.productId === productId ? { ...t, x: Math.max(0, Math.min(85, startTileX + dx)), y: Math.max(0, Math.min(85, startTileY + dy)) } : t
        )
      );
    };
    const onUp = () => {
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseup", onUp);
    };
    window.addEventListener("mousemove", onMove);
    window.addEventListener("mouseup", onUp);
  };

  // Save board
  const saveBoard = () => {
    saveMoodboard({
      name: boardName,
      note: boardNote,
      palette,
      tiles,
    });
    setSavedFlash(true);
    setTimeout(() => setSavedFlash(false), 2400);
  };

  // Quote on board → add all tiles to samples + open drawer
  const quoteBoard = () => {
    tiles.forEach((t) => addSample(t.productId));
    setDrawerOpen(true);
  };

  // Library filter
  const libProducts = useMemo(() => {
    if (libFilter === "all") return ALL_PRODUCTS;
    return ALL_PRODUCTS.filter((p) => p.collectionId === libFilter);
  }, [libFilter]);

  return (
    <main className="page-enter mb-root">

      {/* HEAD */}
      <section className="mb-head">
        <div className="container mb-head-grid">
          <div>
            <nav className="crumbs">
              <a href="#home" onClick={(e) => { e.preventDefault(); navigate('home'); }}>Főoldal</a>
              <span>·</span><span>Moodboard készítő</span>
            </nav>
            <p className="section-num" style={{marginTop: 24}}>Eszköz / Belsőépítészeti tervezés</p>
            <h1 className="mb-title">
              Hangulat,<br/>
              <em className="serif-italic">amelyet</em><br/>megmutathat.
            </h1>
          </div>
          <div className="mb-head-actions">
            <p className="mb-head-blurb">
              Állítson össze hangulattáblát szövetekből és színekből, mentse el, vagy kérjen rá árajánlatot egyetlen kattintással. Belsőépítészeknek és magánügyfeleknek egyaránt.
            </p>
            <div className="mb-head-cta">
              <button className="btn btn--ghost btn--sm" onClick={() => setShowSaved(!showSaved)}>
                Mentett táblák ({moodboards.length})
              </button>
              <button className="btn btn--sm" onClick={() => { setTiles([]); setBoardName('Új hangulat'); setBoardNote(''); setActivePreset(null); }}>
                Új tábla
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* SAVED BOARDS DRAWER */}
      {showSaved && (
        <section className="mb-saved">
          <div className="container">
            <header className="mb-saved-head">
              <h3 className="serif" style={{fontSize: 28}}>Mentett hangulattáblák</h3>
              <button className="link-underline" onClick={() => setShowSaved(false)}>Bezárás ×</button>
            </header>
            {moodboards.length === 0 ? (
              <p className="text-stone serif-italic" style={{fontSize: 20, padding: '24px 0'}}>Még nincs mentett tábla.</p>
            ) : (
              <div className="mb-saved-grid">
                {moodboards.map((b) => (
                  <article key={b.id} className="mb-saved-card">
                    <header className="mb-sc-head">
                      <h4 className="serif" style={{fontSize: 22}}>{b.name}</h4>
                      <button onClick={() => deleteMoodboard(b.id)} className="mb-sc-del">×</button>
                    </header>
                    <div className="mb-sc-palette">
                      {b.palette.map((c, i) => <span key={i} style={{background: c}} />)}
                    </div>
                    <p className="text-stone" style={{fontSize: 12}}>{b.tiles.length} minta · {new Date(b.createdAt).toLocaleDateString('hu-HU')}</p>
                  </article>
                ))}
              </div>
            )}
          </div>
        </section>
      )}

      {/* MAIN BUILDER */}
      <section className="mb-builder">
        <div className="container mb-builder-grid">

          {/* LEFT — Library */}
          <aside className="mb-library">
            <div className="mb-lib-head">
              <h3 className="serif" style={{fontSize: 22}}>Könyvtár</h3>
              <p className="eyebrow" style={{color: 'var(--stone)'}}>{libProducts.length} minta</p>
            </div>
            <div className="mb-lib-filter">
              <button className={"mb-filt " + (libFilter === 'all' ? 'is-active' : '')} onClick={() => setLibFilter('all')}>Összes</button>
              {COLLECTIONS.map((c) => (
                <button key={c.id} className={"mb-filt " + (libFilter === c.id ? 'is-active' : '')} onClick={() => setLibFilter(c.id)}>
                  {c.name}
                </button>
              ))}
            </div>
            <div className="mb-lib-grid">
              {libProducts.map((p) => {
                const inBoard = tiles.find((t) => t.productId === p.id);
                return (
                  <button
                    key={p.id}
                    className={"mb-lib-item " + (inBoard ? "is-on" : "")}
                    onClick={() => (inBoard ? removeTile(p.id) : addTile(p.id))}
                    title={p.name}
                  >
                    <img src={p.img} alt={p.name} />
                    <span className="mb-lib-name">{p.name}</span>
                    <span className="mb-lib-add">{inBoard ? "−" : "+"}</span>
                  </button>
                );
              })}
            </div>
          </aside>

          {/* CENTER — Board */}
          <div className="mb-canvas-wrap">
            <header className="mb-canvas-head">
              <input
                className="mb-name-input"
                value={boardName}
                onChange={(e) => setBoardName(e.target.value)}
                placeholder="Tábla neve"
              />
              <input
                className="mb-note-input"
                value={boardNote}
                onChange={(e) => setBoardNote(e.target.value)}
                placeholder="Hangulatleírás — például: meleg toszkán esték, faszén és érett olíva"
              />
            </header>

            <div className="mb-canvas" ref={boardRef}>
              {tiles.length === 0 && (
                <div className="mb-empty">
                  <p className="serif-italic" style={{fontSize: 32, color: 'var(--stone)'}}>Üres hangulat</p>
                  <p className="text-stone" style={{maxWidth: 320, marginTop: 8}}>
                    Adjon hozzá mintákat a könyvtárból, vagy válasszon egy hangulati alaphelyzetet alulról.
                  </p>
                </div>
              )}
              {tiles.map((t) => {
                const p = ALL_PRODUCTS.find((x) => x.id === t.productId);
                if (!p) return null;
                return (
                  <div
                    key={t.productId}
                    className="mb-tile"
                    style={{
                      left: t.x + "%",
                      top: t.y + "%",
                      width: t.w + "%",
                      transform: "rotate(" + t.rot + "deg)",
                    }}
                    onMouseDown={(e) => onTileDown(e, t.productId)}
                  >
                    <img src={p.img} alt={p.name} />
                    <div className="mb-tile-meta">
                      <p>{p.name}</p>
                      <span>{p.code}</span>
                    </div>
                    <button
                      className="mb-tile-x"
                      onClick={(e) => { e.stopPropagation(); removeTile(t.productId); }}
                      aria-label="Eltávolítás"
                    >×</button>
                  </div>
                );
              })}

              {/* Palette swatch overlay */}
              <div className="mb-palette-overlay">
                {palette.map((c, i) => (
                  <PaletteSwatch key={i} color={c} onChange={(nc) => setPalette((p) => p.map((x, j) => j === i ? nc : x))} />
                ))}
                <button
                  className="mb-palette-add"
                  onClick={() => setPalette([...palette, "#c9c2b5"])}
                  aria-label="Új szín"
                  disabled={palette.length >= 7}
                >+</button>
              </div>

              {savedFlash && (
                <div className="mb-saved-flash">Hangulattábla mentve ✓</div>
              )}
            </div>

            {/* Bottom action bar */}
            <div className="mb-board-actions">
              <div className="mb-board-stats">
                <span><strong>{tiles.length}</strong> minta</span>
                <span><strong>{palette.length}</strong> szín</span>
                <span><strong>{new Set(tiles.map((t) => ALL_PRODUCTS.find((p) => p.id === t.productId)?.collectionId)).size}</strong> kollekció</span>
              </div>
              <div className="mb-board-cta">
                <button className="btn btn--ghost btn--sm" onClick={saveBoard} disabled={tiles.length === 0}>
                  Mentés
                </button>
                <button className="btn btn--ghost btn--sm">
                  PDF letöltése
                </button>
                <button className="btn btn--clay btn--sm" onClick={quoteBoard} disabled={tiles.length === 0}>
                  Árajánlatot kérek
                </button>
              </div>
            </div>
          </div>

          {/* RIGHT — Presets + palette tools */}
          <aside className="mb-presets">
            <h3 className="serif" style={{fontSize: 22, marginBottom: 4}}>Hangulati alaphelyzetek</h3>
            <p className="text-stone" style={{fontSize: 13, marginBottom: 18}}>Indítson egy gondozott palettával, és módosítsa saját ízlése szerint.</p>
            <div className="mb-preset-list">
              {MOODBOARD_PRESETS.map((p) => (
                <button
                  key={p.id}
                  className={"mb-preset " + (activePreset === p.id ? "is-active" : "")}
                  onClick={() => loadPreset(p)}
                >
                  <div className="mb-preset-palette">
                    {p.palette.map((c, i) => <span key={i} style={{background: c}} />)}
                  </div>
                  <div className="mb-preset-text">
                    <p className="serif" style={{fontSize: 18, lineHeight: 1.1, margin: 0}}>{p.name}</p>
                    <p style={{fontSize: 12.5, color: 'var(--ink-soft)', marginTop: 4, lineHeight: 1.45}}>{p.blurb}</p>
                  </div>
                </button>
              ))}
            </div>

            <hr className="rule" style={{margin: '28px 0 20px'}}/>

            <h4 className="serif" style={{fontSize: 18, marginBottom: 12}}>Tipp</h4>
            <p style={{fontSize: 13.5, lineHeight: 1.55, color: 'var(--ink-soft)'}}>
              Húzza el a mintákat a táblán a kompozíció finomításához. A paletta színeit kattintással módosíthatja. Mentse el, hogy később ügyfelével megoszthassa.
            </p>
          </aside>
        </div>
      </section>

      <style>{`
        .mb-head { padding: 60px 0 40px; }
        .mb-head-grid { display: grid; grid-template-columns: 1.4fr 1fr; gap: 80px; align-items: end; }
        .mb-title { font-size: clamp(56px, 7vw, 128px); line-height: 0.92; letter-spacing: -0.025em; margin-top: 20px; }
        .mb-head-blurb { font-size: 16px; line-height: 1.6; color: var(--ink-soft); max-width: 50ch; }
        .mb-head-cta { display: flex; gap: 12px; margin-top: 18px; }
        @media (max-width: 900px) {
          .mb-head-grid { grid-template-columns: 1fr; gap: 32px; }
        }

        .mb-saved { background: var(--whisper); padding: 28px 0; border-top: 1px solid var(--line); border-bottom: 1px solid var(--line); }
        .mb-saved-head { display: flex; justify-content: space-between; margin-bottom: 16px; }
        .mb-saved-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 16px; }
        .mb-saved-card { background: var(--paper); padding: 18px; }
        .mb-sc-head { display: flex; justify-content: space-between; align-items: start; margin-bottom: 12px; }
        .mb-sc-del { background: none; border: 0; font-size: 22px; color: var(--stone); padding: 0; }
        .mb-sc-palette { display: flex; gap: 4px; margin-bottom: 10px; }
        .mb-sc-palette span { flex: 1; height: 24px; border: 1px solid rgba(0,0,0,0.06); }
        @media (max-width: 900px) { .mb-saved-grid { grid-template-columns: 1fr 1fr; } }

        .mb-builder { padding: 30px 0 80px; }
        .mb-builder-grid {
          display: grid;
          grid-template-columns: 280px 1fr 300px;
          gap: 24px;
          align-items: stretch;
        }
        @media (max-width: 1200px) {
          .mb-builder-grid { grid-template-columns: 240px 1fr 260px; }
        }
        @media (max-width: 1000px) {
          .mb-builder-grid { grid-template-columns: 1fr; }
        }

        /* LIBRARY */
        .mb-library {
          background: var(--whisper);
          border: 1px solid var(--line);
          padding: 22px;
          display: flex; flex-direction: column;
          max-height: 780px;
        }
        .mb-lib-head { display: flex; justify-content: space-between; align-items: baseline; margin-bottom: 14px; }
        .mb-lib-filter { display: flex; flex-wrap: wrap; gap: 4px; margin-bottom: 16px; }
        .mb-filt {
          background: none; border: 1px solid transparent;
          padding: 4px 8px;
          font-size: 11px;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          color: var(--ink-soft);
          font-family: inherit;
          font-weight: 500;
        }
        .mb-filt.is-active { background: var(--ink); color: var(--paper); }
        .mb-lib-grid {
          display: grid; grid-template-columns: 1fr 1fr; gap: 12px;
          overflow-y: auto;
          padding-right: 4px;
        }
        .mb-lib-item {
          background: var(--paper); border: 1px solid var(--line);
          padding: 0; cursor: pointer;
          position: relative;
          display: block;
          transition: border .2s, transform .15s;
        }
        .mb-lib-item:hover { border-color: var(--ink); transform: translateY(-2px); }
        .mb-lib-item.is-on { border-color: var(--clay); }
        .mb-lib-item img { width: 100%; aspect-ratio: 1; object-fit: cover; }
        .mb-lib-name { display: block; padding: 8px 10px; font-size: 12px; font-family: var(--font-display); text-align: left; }
        .mb-lib-add {
          position: absolute; top: 6px; right: 6px;
          width: 22px; height: 22px;
          background: rgba(255,255,255,0.95);
          border-radius: 999px;
          display: flex; align-items: center; justify-content: center;
          font-size: 16px; line-height: 1;
        }
        .mb-lib-item.is-on .mb-lib-add { background: var(--clay); color: var(--paper); }

        /* CANVAS */
        .mb-canvas-wrap { display: flex; flex-direction: column; }
        .mb-canvas-head { padding-bottom: 14px; display: flex; flex-direction: column; gap: 6px; }
        .mb-name-input {
          background: none; border: 0; padding: 0;
          font-family: var(--font-display); font-size: 36px; line-height: 1;
          letter-spacing: -0.01em; color: var(--ink);
          border-bottom: 1px solid transparent;
          transition: border .2s;
        }
        .mb-name-input:hover { border-color: var(--line); }
        .mb-name-input:focus { outline: 0; border-color: var(--ink); }
        .mb-note-input {
          background: none; border: 0; padding: 8px 0 0;
          font-family: var(--font-display); font-style: italic;
          font-size: 17px; color: var(--ink-soft);
          width: 100%;
        }
        .mb-note-input:focus { outline: 0; color: var(--ink); }

        .mb-canvas {
          position: relative;
          aspect-ratio: 16 / 11;
          background: var(--whisper);
          border: 1px solid var(--line);
          overflow: hidden;
          background-image:
            radial-gradient(circle at 1px 1px, rgba(0,0,0,0.05) 1px, transparent 0);
          background-size: 28px 28px;
        }
        .mb-empty {
          position: absolute; inset: 0;
          display: flex; flex-direction: column; align-items: center; justify-content: center;
          text-align: center;
          pointer-events: none;
        }
        .mb-tile {
          position: absolute;
          cursor: move;
          user-select: none;
          background: var(--paper);
          padding: 8px;
          box-shadow: 0 14px 30px -14px rgba(0,0,0,0.32), 0 2px 6px -2px rgba(0,0,0,0.12);
          transition: box-shadow .25s;
        }
        .mb-tile:hover {
          z-index: 5;
          box-shadow: 0 18px 40px -14px rgba(0,0,0,0.4), 0 4px 10px -3px rgba(0,0,0,0.18);
        }
        .mb-tile img { width: 100%; aspect-ratio: 1; object-fit: cover; pointer-events: none; }
        .mb-tile-meta {
          padding: 10px 4px 4px;
          font-family: var(--font-display);
          line-height: 1.1;
        }
        .mb-tile-meta p { margin: 0; font-size: 14px; }
        .mb-tile-meta span { display: block; font-size: 11px; font-family: var(--font-body); color: var(--stone); margin-top: 2px; letter-spacing: 0.04em; }
        .mb-tile-x {
          position: absolute; top: -10px; right: -10px;
          width: 24px; height: 24px;
          border-radius: 999px;
          border: 0;
          background: var(--ink); color: var(--paper);
          font-size: 16px; line-height: 1;
          opacity: 0;
          transition: opacity .2s;
        }
        .mb-tile:hover .mb-tile-x { opacity: 1; }

        .mb-palette-overlay {
          position: absolute;
          left: 20px;
          bottom: 20px;
          display: flex;
          gap: 4px;
          padding: 6px;
          background: var(--paper);
          box-shadow: 0 12px 26px -10px rgba(0,0,0,0.2);
        }
        .mb-palette-add {
          width: 28px; height: 28px;
          background: var(--bone); border: 1px dashed var(--line);
          color: var(--stone);
          font-size: 18px; line-height: 1;
          padding: 0;
        }
        .mb-palette-add:disabled { opacity: 0.4; }

        .mb-saved-flash {
          position: absolute; top: 20px; left: 50%; transform: translateX(-50%);
          background: var(--ink); color: var(--paper);
          padding: 12px 22px;
          font-size: 13px; letter-spacing: 0.1em;
          animation: flashIn .25s ease;
        }
        @keyframes flashIn { from { opacity: 0; transform: translate(-50%, -10px); } to { opacity: 1; transform: translate(-50%, 0); } }

        .mb-board-actions {
          margin-top: 16px;
          display: flex; justify-content: space-between; align-items: center;
          padding: 16px 0 0;
          border-top: 1px solid var(--line);
        }
        .mb-board-stats {
          display: flex; gap: 22px;
          font-size: 13px; color: var(--ink-soft);
        }
        .mb-board-stats strong { font-family: var(--font-display); font-weight: 400; font-size: 18px; color: var(--ink); margin-right: 4px; }
        .mb-board-cta { display: flex; gap: 8px; }

        /* PRESETS */
        .mb-presets {
          background: var(--paper);
          border: 1px solid var(--line);
          padding: 22px;
          align-self: start;
        }
        .mb-preset-list { display: flex; flex-direction: column; gap: 12px; }
        .mb-preset {
          background: none; border: 1px solid transparent;
          padding: 10px;
          text-align: left;
          cursor: pointer;
          display: flex; flex-direction: column; gap: 10px;
          transition: border .2s, background .2s;
        }
        .mb-preset:hover { border-color: var(--line); background: var(--whisper); }
        .mb-preset.is-active { border-color: var(--ink); background: var(--whisper); }
        .mb-preset-palette { display: flex; gap: 2px; height: 30px; }
        .mb-preset-palette span { flex: 1; border: 1px solid rgba(0,0,0,0.06); }
      `}</style>
    </main>
  );
}

function PaletteSwatch({ color, onChange }) {
  const [open, setOpen] = useState(false);
  return (
    <div style={{position: 'relative'}}>
      <button
        style={{
          width: 28, height: 28,
          background: color,
          border: '1px solid rgba(0,0,0,0.08)',
          padding: 0, cursor: 'pointer',
        }}
        onClick={() => setOpen(!open)}
        aria-label="Színváltás"
      />
      {open && (
        <div style={{
          position: 'absolute', bottom: '110%', left: 0,
          background: 'var(--paper)',
          border: '1px solid var(--line)',
          padding: 10,
          display: 'grid', gridTemplateColumns: 'repeat(6, 1fr)', gap: 4,
          zIndex: 10,
          boxShadow: '0 10px 24px -10px rgba(0,0,0,0.2)',
        }}>
          {["#b85c38","#8e4225","#d4b585","#c9b896","#8a7855","#3d3329",
            "#7a8b6f","#51604a","#8a9bbf","#5a7a8a","#ada69a","#c9c2b5",
            "#1a1815","#5a4d3a","#d4a942","#b8954a","#f5f1ea","#ece6dc"].map((c) => (
            <button
              key={c}
              style={{ width: 24, height: 24, background: c, border: '1px solid rgba(0,0,0,0.08)', padding: 0 }}
              onClick={() => { onChange(c); setOpen(false); }}
            />
          ))}
        </div>
      )}
    </div>
  );
}

window.Moodboard = Moodboard;
