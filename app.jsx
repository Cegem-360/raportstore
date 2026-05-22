/* Raportstore — App entry / router */

const { useTweaks } = window;

function App() {
  // Tweaks (visual variations exposed in toolbar)
  const TWEAK_DEFAULTS = /*EDITMODE-BEGIN*/{
    "palette": "warm",
    "displayFont": "instrument",
    "showProBadge": true,
    "navStyle": "classic"
  }/*EDITMODE-END*/;
  const [t, setTweak] = useTweaks(TWEAK_DEFAULTS);

  // Apply tweaks via CSS variable overrides on :root
  useEffect(() => {
    const root = document.documentElement;
    const palettes = {
      warm: { ink: '#1a1815', paper: '#f5f1ea', clay: '#b85c38' },
      light: { ink: '#26241f', paper: '#fbf8f2', clay: '#a35a3d' },
      moody: { ink: '#0f0e0c', paper: '#e9e3d6', clay: '#c25a35' },
    };
    const p = palettes[t.palette] || palettes.warm;
    root.style.setProperty('--ink', p.ink);
    root.style.setProperty('--paper', p.paper);
    root.style.setProperty('--clay', p.clay);

    const fontMap = {
      instrument: '"Instrument Serif", "Cormorant", Georgia, serif',
      ibarra: '"Ibarra Real Nova", "Cormorant", Georgia, serif',
      neuton: '"Neuton", Georgia, serif',
    };
    root.style.setProperty('--font-display', fontMap[t.displayFont] || fontMap.instrument);
  }, [t.palette, t.displayFont]);

  const { route } = useStore();

  let page;
  switch (route.page) {
    case "kollekciok":
      page = route.params.id ? <CollectionDetail /> : <Collections />;
      break;
    case "termek":
      page = <ProductDetail />;
      break;
    case "moodboard":
      page = <Moodboard />;
      break;
    case "rolunk":
      page = <Rolunk />;
      break;
    case "kapcsolat":
      page = <Kapcsolat />;
      break;
    case "inspiracio":
      page = <Inspiracio />;
      break;
    default:
      page = <Home />;
  }

  return (
    <>
      <Nav />
      <div key={route.full || route.page}>{page}</div>
      <Footer />
      <SamplesDrawer />
      <QuoteModal />

      <TweaksPanel>
        <TweakSection label="Vizuális irány" />
        <TweakRadio
          label="Paletta"
          value={t.palette}
          options={[
            { value: "warm", label: "Meleg" },
            { value: "light", label: "Világos" },
            { value: "moody", label: "Sötét" },
          ]}
          onChange={(v) => setTweak("palette", v)}
        />
        <TweakSelect
          label="Cím-betűtípus"
          value={t.displayFont}
          options={[
            { value: "instrument", label: "Instrument Serif" },
            { value: "ibarra",     label: "Ibarra Real Nova" },
            { value: "neuton",     label: "Neuton" },
          ]}
          onChange={(v) => setTweak("displayFont", v)}
        />
        <TweakToggle
          label="Hirdető címke a nav-on"
          value={t.showProBadge}
          onChange={(v) => setTweak("showProBadge", v)}
        />
      </TweaksPanel>
    </>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(
  <StoreProvider>
    <App />
  </StoreProvider>
);
