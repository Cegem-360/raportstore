/* Raportstore — Top navigation
   Transparent on top (over hero), light text/logo. Solid white background
   on scroll OR on hover, with dark text/logo. No utility topbar.
   Audience switch (Pro / Lakossági) moved into the main nav as a compact pill.
*/

function Nav() {
  const { navigate, audience, setAudience, samples, setDrawerOpen, route } = useStore();
  const [scrolled, setScrolled] = useState(false);
  const [hovered, setHovered] = useState(false);

  // Transparent only on home page above the hero
  const onHomeTop = route.page === "home" || route.page === "";

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // "Solid" = visible chrome + dark text
  const solid = scrolled || hovered || !onHomeTop;

  const onNav = (path) => (e) => {
    e.preventDefault();
    navigate(path);
  };

  return (
    <header
      className={"nav-root " + (solid ? "is-solid" : "is-transparent")}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <div className="nav-main">
        <div className="nav-main-inner">
          <a href="#home" onClick={onNav("home")} className="nav-logo" aria-label="Raportstore">
            <RaportLogo dark={solid} height={28} />
          </a>

          <nav className="nav-links" aria-label="Fő menü">
            <a className={"nav-link" + (route.page === "kollekciok" ? " is-current" : "")} href="#kollekciok" onClick={onNav("kollekciok")}>Kollekciók</a>
            <a className="nav-link" href="#kollekciok" onClick={onNav("kollekciok")}>Szövetek</a>
            <a className="nav-link" href="#kollekciok" onClick={onNav("kollekciok")}>Tapéták</a>
            <a className={"nav-link" + (route.page === "moodboard" ? " is-current" : "")} href="#moodboard" onClick={onNav("moodboard")}>Moodboard</a>
            <a className={"nav-link" + (route.page === "inspiracio" ? " is-current" : "")} href="#inspiracio" onClick={onNav("inspiracio")}>Inspiráció</a>
            <a className={"nav-link" + (route.page === "rolunk" ? " is-current" : "")} href="#rolunk" onClick={onNav("rolunk")}>Rólunk</a>
          </nav>

          <div className="nav-actions">
            {/* Compact audience switch */}
            <div className="aud-switch" role="tablist" aria-label="Közönség">
              <button
                role="tab"
                aria-selected={audience === "home"}
                className={"aud-tab " + (audience === "home" ? "is-active" : "")}
                onClick={() => setAudience("home")}
              >
                Lakossági
              </button>
              <button
                role="tab"
                aria-selected={audience === "pro"}
                className={"aud-tab " + (audience === "pro" ? "is-active" : "")}
                onClick={() => setAudience("pro")}
              >
                Pro
              </button>
            </div>

            <button className="nav-icon-btn" aria-label="Keresés">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <circle cx="11" cy="11" r="7"></circle>
                <path d="m20 20-3.5-3.5"></path>
              </svg>
            </button>

            <button
              className="nav-samples-btn"
              onClick={() => setDrawerOpen(true)}
              aria-label={`Saját mintáim (${samples.length})`}
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M6 4h12l-1 4H7L6 4Z"></path>
                <path d="M5 8h14l-1.2 11.2a2 2 0 0 1-2 1.8H8.2a2 2 0 0 1-2-1.8L5 8Z"></path>
              </svg>
              <span className="ns-label">Mintáim</span>
              {samples.length > 0 && <span className="ns-badge">{samples.length}</span>}
            </button>
          </div>
        </div>
      </div>

      <style>{`
        .nav-root {
          position: fixed;
          top: 0; left: 0; right: 0;
          z-index: 50;
          transition: background .35s ease, box-shadow .35s ease, color .35s ease;
        }
        .nav-root.is-transparent {
          background: linear-gradient(180deg, rgba(0,0,0,0.18) 0%, rgba(0,0,0,0) 100%);
          color: var(--paper);
        }
        .nav-root.is-solid {
          background: rgba(250, 247, 241, 0.96);
          backdrop-filter: saturate(160%) blur(14px);
          -webkit-backdrop-filter: saturate(160%) blur(14px);
          color: var(--ink);
          box-shadow: 0 1px 0 var(--line);
        }

        .nav-main-inner {
          max-width: var(--container-max);
          margin: 0 auto;
          padding: 20px var(--gutter);
          display: grid;
          grid-template-columns: auto 1fr auto;
          align-items: center;
          gap: 32px;
        }
        .nav-logo { display: block; }

        .nav-links {
          display: flex;
          justify-self: center;
          gap: 30px;
        }
        .nav-link {
          font-size: 12.5px;
          font-weight: 500;
          letter-spacing: 0.14em;
          text-transform: uppercase;
          color: currentColor;
          padding: 8px 2px;
          position: relative;
          transition: color .2s ease, opacity .2s ease;
          opacity: 0.92;
        }
        .nav-link::after {
          content: "";
          position: absolute;
          left: 0; right: 0; bottom: 4px;
          height: 1px;
          background: currentColor;
          transform: scaleX(0);
          transform-origin: left center;
          transition: transform .3s ease;
        }
        .nav-link:hover { opacity: 1; }
        .nav-link:hover::after,
        .nav-link.is-current::after { transform: scaleX(1); }
        .is-solid .nav-link:hover { color: var(--clay-deep); }

        .nav-actions { display: flex; align-items: center; gap: 14px; }

        .aud-switch {
          display: inline-flex;
          padding: 3px;
          border: 1px solid currentColor;
          opacity: 0.85;
          border-radius: 999px;
          background: rgba(255,255,255,0.06);
        }
        .is-solid .aud-switch {
          border-color: var(--line);
          opacity: 1;
          background: var(--paper);
        }
        .aud-tab {
          background: none; border: 0;
          color: currentColor;
          padding: 5px 12px;
          font-size: 11px; letter-spacing: 0.12em;
          text-transform: uppercase; font-weight: 500;
          border-radius: 999px;
          opacity: 0.7;
          transition: all .2s ease;
        }
        .aud-tab:hover { opacity: 1; }
        .aud-tab.is-active {
          opacity: 1;
          background: currentColor;
        }
        .aud-tab.is-active {
          color: var(--ink);
          background: var(--paper);
        }
        .is-transparent .aud-tab.is-active {
          color: var(--ink);
          background: var(--paper);
        }
        .is-solid .aud-tab.is-active {
          background: var(--ink);
          color: var(--paper);
        }

        .nav-icon-btn {
          background: none; border: 0; color: currentColor;
          padding: 8px;
          display: inline-flex; align-items: center; justify-content: center;
          opacity: 0.92;
          cursor: pointer;
        }
        .nav-icon-btn:hover { opacity: 1; }

        .nav-samples-btn {
          display: inline-flex; align-items: center; gap: 8px;
          padding: 9px 16px;
          background: transparent;
          color: currentColor;
          border: 1px solid currentColor;
          font-size: 11.5px; letter-spacing: 0.14em; font-weight: 500;
          text-transform: uppercase;
          opacity: 0.92;
          border-radius: 999px;
          position: relative;
          transition: all .2s ease;
        }
        .nav-samples-btn:hover {
          opacity: 1;
          background: currentColor;
        }
        .is-transparent .nav-samples-btn:hover { color: var(--ink); }
        .is-solid .nav-samples-btn:hover { color: var(--paper); }
        .ns-badge {
          background: var(--clay);
          color: var(--paper);
          font-size: 10px;
          letter-spacing: 0;
          width: 18px; height: 18px;
          border-radius: 999px;
          display: inline-flex; align-items: center; justify-content: center;
        }

        @media (max-width: 1100px) {
          .nav-links { display: none; }
          .nav-main-inner { grid-template-columns: auto 1fr auto; }
          .ns-label { display: none; }
          .aud-switch { display: none; }
        }
      `}</style>
    </header>
  );
}

window.Nav = Nav;
