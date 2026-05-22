/* Raportstore — Samples drawer ("Saját mintáim") + Quote modal
   Cart-like side panel showing collected samples + quote-request form.
*/

function SamplesDrawer() {
  const { drawerOpen, setDrawerOpen, samples, removeSample, clearSamples, setQuoteOpen, navigate } = useStore();

  const items = samples
    .map((s) => {
      const p = ALL_PRODUCTS.find((x) => x.id === s.productId);
      return p ? { ...p, addedAt: s.addedAt } : null;
    })
    .filter(Boolean);

  return (
    <>
      {drawerOpen && <div className="drawer-scrim" onClick={() => setDrawerOpen(false)} />}
      <aside className={"drawer " + (drawerOpen ? "is-open" : "")} aria-hidden={!drawerOpen}>
        <header className="dr-head">
          <div>
            <p className="eyebrow">Gyűjtemény</p>
            <h2 className="serif" style={{fontSize: 36, lineHeight: 1, marginTop: 4}}>Saját mintáim</h2>
            <p className="text-stone" style={{fontSize: 13, marginTop: 4}}>
              {items.length} kiválasztott textil árajánlathoz
            </p>
          </div>
          <button className="dr-close" onClick={() => setDrawerOpen(false)} aria-label="Bezárás">×</button>
        </header>

        <hr className="rule" />

        <div className="dr-body">
          {items.length === 0 ? (
            <div className="dr-empty">
              <p className="serif-italic" style={{fontSize: 28, lineHeight: 1.15, color: 'var(--stone)'}}>
                A gyűjtemény üres.
              </p>
              <p className="text-stone" style={{maxWidth: 320, marginTop: 12, fontSize: 14}}>
                Adjon hozzá textileket a kollekciók böngészése közben — bármikor visszatérhet hozzájuk árajánlathoz.
              </p>
              <button className="btn btn--ghost btn--sm" style={{marginTop: 22}} onClick={() => { setDrawerOpen(false); navigate('kollekciok'); }}>
                Kollekciók böngészése
              </button>
            </div>
          ) : (
            <ul className="dr-list">
              {items.map((p) => (
                <li key={p.id} className="dr-item">
                  <button className="dr-item-img" onClick={() => { setDrawerOpen(false); navigate('termek/' + p.id); }}>
                    <img src={p.img} alt={p.name} />
                  </button>
                  <div className="dr-item-info">
                    <p className="serif" style={{fontSize: 20, lineHeight: 1, margin: 0}}>{p.name}</p>
                    <p style={{fontSize: 12, color: 'var(--ink-soft)', margin: '4px 0 0'}}>{p.code} · {p.collectionName}</p>
                    <p style={{fontSize: 12, fontStyle: 'italic', fontFamily: 'var(--font-display)', color: 'var(--stone)', marginTop: 4}}>{p.type}</p>
                    <div className="dr-item-row">
                      <select className="dr-qty">
                        <option>1 minta</option>
                        <option>2 minta</option>
                        <option>3 minta</option>
                      </select>
                      <button className="dr-rm" onClick={() => removeSample(p.id)}>Eltávolítás</button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {items.length > 0 && (
          <footer className="dr-foot">
            <p style={{fontSize: 13, color: 'var(--ink-soft)', marginBottom: 14, lineHeight: 1.5}}>
              Az árajánlat kérése ingyenes. 24 órán belül kapcsolatba lépünk Önnel a kért szövetekkel és — Pro ügyfeleinknek — árlistával.
            </p>
            <div className="dr-foot-actions">
              <button className="btn btn--ghost btn--block btn--sm" onClick={clearSamples}>Lista ürítése</button>
              <button className="btn btn--clay btn--block btn--lg" onClick={() => { setDrawerOpen(false); setQuoteOpen(true); }}>
                Árajánlat kérése ({items.length})
              </button>
            </div>
          </footer>
        )}
      </aside>

      <style>{`
        .drawer-scrim {
          position: fixed; inset: 0; z-index: 90;
          background: rgba(26,24,21,0.4);
          backdrop-filter: blur(2px);
          animation: scrimIn .2s ease;
        }
        @keyframes scrimIn { from { opacity: 0; } to { opacity: 1; } }
        .drawer {
          position: fixed;
          top: 0; right: 0; bottom: 0;
          width: 440px;
          max-width: 96vw;
          background: var(--paper);
          z-index: 100;
          transform: translateX(100%);
          transition: transform .35s cubic-bezier(.2,.7,.25,1);
          display: flex; flex-direction: column;
          box-shadow: -20px 0 40px -20px rgba(0,0,0,0.2);
        }
        .drawer.is-open { transform: translateX(0); }
        .dr-head {
          display: flex; justify-content: space-between; align-items: start;
          padding: 26px 28px 22px;
        }
        .dr-close {
          background: none; border: 0;
          width: 36px; height: 36px;
          font-size: 24px; line-height: 1;
          color: var(--ink-soft);
        }
        .dr-body { flex: 1; overflow-y: auto; padding: 0 28px; }
        .dr-empty { padding: 50px 0; }
        .dr-list { list-style: none; padding: 0; margin: 0; display: flex; flex-direction: column; gap: 24px; padding: 22px 0 30px; }
        .dr-item { display: grid; grid-template-columns: 90px 1fr; gap: 16px; }
        .dr-item-img { padding: 0; background: none; border: 0; }
        .dr-item-img img { width: 90px; height: 90px; object-fit: cover; }
        .dr-item-row { margin-top: 10px; display: flex; justify-content: space-between; align-items: center; gap: 12px; }
        .dr-qty {
          background: none; border: 0;
          border-bottom: 1px solid var(--line);
          font-family: inherit;
          font-size: 12.5px;
          padding: 4px 16px 4px 0;
          appearance: none;
          background-image: url("data:image/svg+xml,%3Csvg width='8' height='5' viewBox='0 0 8 5' fill='none'%3E%3Cpath d='M1 1l3 3 3-3' stroke='%231a1815' stroke-width='1.2'/%3E%3C/svg%3E");
          background-repeat: no-repeat;
          background-position: right 0 center;
        }
        .dr-rm {
          background: none; border: 0;
          font-size: 12px; color: var(--ink-soft);
          text-decoration: underline;
          padding: 0;
        }
        .dr-rm:hover { color: var(--clay); }

        .dr-foot {
          padding: 22px 28px 26px;
          border-top: 1px solid var(--line);
          background: var(--whisper);
        }
        .dr-foot-actions { display: flex; flex-direction: column; gap: 8px; }
      `}</style>
    </>
  );
}

function QuoteModal() {
  const { quoteOpen, setQuoteOpen, samples, clearSamples, audience } = useStore();
  const items = samples.map((s) => ALL_PRODUCTS.find((p) => p.id === s.productId)).filter(Boolean);
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    type: audience === "pro" ? "designer" : "private",
    project: "",
    message: "",
  });

  useEffect(() => {
    setForm((f) => ({ ...f, type: audience === "pro" ? "designer" : "private" }));
  }, [audience]);

  if (!quoteOpen) return null;

  const onSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const onClose = () => {
    setQuoteOpen(false);
    setTimeout(() => setSubmitted(false), 300);
  };

  return (
    <>
      <div className="qm-scrim" onClick={onClose} />
      <div className="qm-modal" role="dialog" aria-labelledby="qm-title">
        {!submitted ? (
          <>
            <header className="qm-head">
              <div>
                <p className="eyebrow">Árajánlat-kérés</p>
                <h2 id="qm-title" className="serif" style={{fontSize: 40, lineHeight: 1, marginTop: 6}}>
                  Köszönjük az <em className="serif-italic">érdeklődést.</em>
                </h2>
              </div>
              <button className="qm-close" onClick={onClose}>×</button>
            </header>

            <div className="qm-body">
              <form onSubmit={onSubmit} className="qm-form">
                <div className="qm-row qm-row-2">
                  <Field label="Vezetéknév *" required value={form.name} onChange={(v) => setForm({...form, name: v})} />
                  <Field label="Keresztnév *" required value="" />
                </div>
                <div className="qm-row qm-row-2">
                  <Field label="E-mail *" required type="email" value={form.email} onChange={(v) => setForm({...form, email: v})} />
                  <Field label="Telefonszám" type="tel" value={form.phone} onChange={(v) => setForm({...form, phone: v})} />
                </div>

                <fieldset className="qm-radio">
                  <legend className="eyebrow">Ön ki?</legend>
                  <label><input type="radio" name="aud" checked={form.type === 'private'} onChange={() => setForm({...form, type: 'private'})} /> Magánügyfél</label>
                  <label><input type="radio" name="aud" checked={form.type === 'designer'} onChange={() => setForm({...form, type: 'designer'})} /> Belsőépítész / lakberendező</label>
                  <label><input type="radio" name="aud" checked={form.type === 'architect'} onChange={() => setForm({...form, type: 'architect'})} /> Építész / kivitelező</label>
                  <label><input type="radio" name="aud" checked={form.type === 'contract'} onChange={() => setForm({...form, type: 'contract'})} /> Kontrakt projekt (szálloda, iroda)</label>
                </fieldset>

                {form.type !== 'private' && (
                  <Field label="Cég / iroda neve" value={form.company} onChange={(v) => setForm({...form, company: v})} />
                )}

                <Field label="Projektleírás" value={form.project} onChange={(v) => setForm({...form, project: v})} placeholder="Pl. Pasaréti rezidencia szalon — 4 fotel + 2 függöny" />

                <div className="qm-textarea-wrap">
                  <label className="eyebrow">Üzenet</label>
                  <textarea
                    rows="3"
                    placeholder="Megjegyzés, kívánt mennyiség, határidő..."
                    value={form.message}
                    onChange={(e) => setForm({...form, message: e.target.value})}
                  />
                </div>

                <label className="qm-check">
                  <input type="checkbox" required />
                  <span>Hozzájárulok adataim kezeléséhez az <a className="link-underline">Adatkezelési Tájékoztató</a> szerint, és elfogadom az ÁSZF-et.</span>
                </label>

                <div className="qm-actions">
                  <button type="button" className="btn btn--ghost" onClick={onClose}>Mégse</button>
                  <button type="submit" className="btn btn--clay btn--lg">Árajánlat-kérés elküldése</button>
                </div>
              </form>

              <aside className="qm-summary">
                <h4 className="eyebrow">Kért minták ({items.length})</h4>
                <ul className="qm-sum-list">
                  {items.map((p) => (
                    <li key={p.id}>
                      <img src={p.img} alt="" />
                      <div>
                        <p className="serif" style={{fontSize: 15, margin: 0}}>{p.name}</p>
                        <p style={{fontSize: 11, color: 'var(--ink-soft)', margin: '2px 0 0'}}>{p.code}</p>
                      </div>
                    </li>
                  ))}
                </ul>
                <hr className="rule" style={{margin: '16px 0'}}/>
                <p style={{fontSize: 12, color: 'var(--ink-soft)', lineHeight: 1.55}}>
                  Az árajánlatot 24 órán belül elküldjük, vagy időpontot egyeztetünk személyes konzultációra showroomunkban.
                </p>
              </aside>
            </div>
          </>
        ) : (
          <div className="qm-success">
            <div className="qm-success-icon">
              <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2">
                <circle cx="12" cy="12" r="11"></circle>
                <path d="M7 12.5l3.5 3.5L17 9"></path>
              </svg>
            </div>
            <h2 className="serif" style={{fontSize: 56, lineHeight: 1, marginBottom: 16}}>
              Köszönjük,<br/>
              <em className="serif-italic">megkaptuk.</em>
            </h2>
            <p style={{fontSize: 17, lineHeight: 1.6, color: 'var(--ink-soft)', maxWidth: 480, marginBottom: 28}}>
              Csapatunk 24 órán belül kapcsolatba lép Önnel a kért {items.length} mintával kapcsolatban. Egy visszaigazoló e-mailt is küldtünk a megadott címre.
            </p>
            <div style={{display: 'flex', gap: 12}}>
              <button className="btn btn--ghost" onClick={() => { clearSamples(); onClose(); }}>Új gyűjtemény</button>
              <button className="btn btn--clay btn--lg" onClick={onClose}>Tovább böngészek</button>
            </div>
          </div>
        )}

        <style>{`
          .qm-scrim {
            position: fixed; inset: 0; z-index: 100;
            background: rgba(26,24,21,0.5);
            backdrop-filter: blur(4px);
            animation: scrimIn .2s ease;
          }
          .qm-modal {
            position: fixed;
            top: 50%; left: 50%;
            transform: translate(-50%, -50%);
            width: min(1080px, 96vw);
            max-height: 92vh;
            background: var(--paper);
            z-index: 101;
            overflow: auto;
            box-shadow: 0 40px 80px -30px rgba(0,0,0,0.4);
            animation: modalIn .35s cubic-bezier(.2,.7,.25,1);
          }
          @keyframes modalIn {
            from { opacity: 0; transform: translate(-50%, -45%); }
            to { opacity: 1; transform: translate(-50%, -50%); }
          }
          .qm-head {
            display: flex; justify-content: space-between; align-items: start;
            padding: 32px 36px 24px;
            border-bottom: 1px solid var(--line);
          }
          .qm-close { background: none; border: 0; font-size: 28px; padding: 0 4px; color: var(--ink-soft); }

          .qm-body {
            display: grid;
            grid-template-columns: 1.4fr 1fr;
            gap: 36px;
            padding: 30px 36px 36px;
          }
          .qm-form { display: flex; flex-direction: column; gap: 18px; }
          .qm-row-2 { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; }

          .qm-field { display: flex; flex-direction: column; gap: 4px; }
          .qm-field label { font-size: 11px; letter-spacing: 0.16em; text-transform: uppercase; color: var(--stone); }
          .qm-field input,
          .qm-textarea-wrap textarea {
            background: none;
            border: 0;
            border-bottom: 1px solid var(--line);
            padding: 10px 0;
            font-family: inherit;
            font-size: 15px;
            color: var(--ink);
            resize: vertical;
            transition: border-color .2s;
          }
          .qm-field input:focus, .qm-textarea-wrap textarea:focus {
            outline: 0; border-color: var(--ink);
          }
          .qm-textarea-wrap { display: flex; flex-direction: column; gap: 4px; }
          .qm-textarea-wrap label { font-size: 11px; letter-spacing: 0.16em; text-transform: uppercase; color: var(--stone); }

          .qm-radio { border: 0; padding: 0; margin: 6px 0; display: flex; flex-direction: column; gap: 6px; }
          .qm-radio legend { margin-bottom: 8px; }
          .qm-radio label {
            display: flex; align-items: center; gap: 10px;
            font-size: 14px;
            cursor: pointer;
          }
          .qm-radio input[type="radio"] { accent-color: var(--clay); }

          .qm-check {
            display: flex; gap: 10px; align-items: start;
            font-size: 12.5px; color: var(--ink-soft);
            line-height: 1.5;
          }
          .qm-check input { margin-top: 3px; accent-color: var(--clay); }
          .qm-check a { cursor: pointer; color: var(--ink); }

          .qm-actions { display: flex; gap: 10px; justify-content: flex-end; margin-top: 14px; }

          .qm-summary {
            background: var(--whisper);
            border: 1px solid var(--line);
            padding: 24px;
            align-self: start;
          }
          .qm-sum-list { list-style: none; padding: 0; margin: 14px 0 0; display: flex; flex-direction: column; gap: 12px; max-height: 380px; overflow-y: auto; }
          .qm-sum-list li { display: grid; grid-template-columns: 48px 1fr; gap: 12px; align-items: center; }
          .qm-sum-list img { width: 48px; height: 48px; object-fit: cover; }

          .qm-success {
            padding: 80px 56px;
            text-align: center;
            display: flex; flex-direction: column; align-items: center;
          }
          .qm-success-icon { color: var(--clay); margin-bottom: 24px; }

          @media (max-width: 900px) {
            .qm-body { grid-template-columns: 1fr; }
            .qm-summary { order: -1; }
          }
        `}</style>
      </div>
    </>
  );
}

function Field({ label, value, onChange, type = "text", placeholder, required }) {
  return (
    <div className="qm-field">
      <label>{label}</label>
      <input
        type={type}
        value={value}
        required={required}
        placeholder={placeholder}
        onChange={(e) => onChange && onChange(e.target.value)}
      />
    </div>
  );
}

window.SamplesDrawer = SamplesDrawer;
window.QuoteModal = QuoteModal;
