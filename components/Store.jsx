/* Raportstore — Global store
   Manages: current page/route, samples (cart-like collector), moodboards,
   audience mode (pro vs consumer).
*/

const { useState, useEffect, useCallback, useMemo, useRef, createContext, useContext } = React;

const StoreContext = createContext(null);

function StoreProvider({ children }) {
  // Route state — hash-based for shareable URLs
  const [route, setRoute] = useState(() => parseHash());
  useEffect(() => {
    const onHash = () => setRoute(parseHash());
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);

  // Audience: 'pro' (interior designers, contract) vs 'home' (consumer)
  const [audience, setAudience] = useState(() => localStorage.getItem("rs.audience") || "home");
  useEffect(() => localStorage.setItem("rs.audience", audience), [audience]);

  // Samples — array of {productId, addedAt}
  const [samples, setSamples] = useState(() => {
    try { return JSON.parse(localStorage.getItem("rs.samples") || "[]"); }
    catch { return []; }
  });
  useEffect(() => localStorage.setItem("rs.samples", JSON.stringify(samples)), [samples]);

  // Samples drawer open state
  const [drawerOpen, setDrawerOpen] = useState(false);

  // Quote modal open state
  const [quoteOpen, setQuoteOpen] = useState(false);

  // Moodboards — array of saved moodboards
  const [moodboards, setMoodboards] = useState(() => {
    try { return JSON.parse(localStorage.getItem("rs.moodboards") || "[]"); }
    catch { return []; }
  });
  useEffect(() => localStorage.setItem("rs.moodboards", JSON.stringify(moodboards)), [moodboards]);

  const addSample = useCallback((productId) => {
    setSamples((s) => {
      if (s.find((x) => x.productId === productId)) return s;
      return [...s, { productId, addedAt: Date.now() }];
    });
    setDrawerOpen(true);
  }, []);
  const removeSample = useCallback((productId) => {
    setSamples((s) => s.filter((x) => x.productId !== productId));
  }, []);
  const clearSamples = useCallback(() => setSamples([]), []);
  const hasSample = useCallback((id) => samples.some((s) => s.productId === id), [samples]);

  const saveMoodboard = useCallback((mb) => {
    setMoodboards((m) => [...m, { ...mb, id: Date.now().toString(36), createdAt: Date.now() }]);
  }, []);
  const deleteMoodboard = useCallback((id) => {
    setMoodboards((m) => m.filter((b) => b.id !== id));
  }, []);

  const navigate = useCallback((path) => {
    window.location.hash = path;
    window.scrollTo({ top: 0, behavior: "instant" });
  }, []);

  const value = {
    route, navigate,
    audience, setAudience,
    samples, addSample, removeSample, clearSamples, hasSample,
    drawerOpen, setDrawerOpen,
    quoteOpen, setQuoteOpen,
    moodboards, saveMoodboard, deleteMoodboard,
  };

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

function parseHash() {
  const h = window.location.hash.replace(/^#\/?/, "");
  if (!h) return { page: "home", params: {} };
  const [path, ...rest] = h.split("/");
  return { page: path, params: { id: rest[0], sub: rest[1] }, full: h };
}

function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error("StoreContext missing");
  return ctx;
}

window.StoreProvider = StoreProvider;
window.useStore = useStore;
