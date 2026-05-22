/* Raportstore — Smaller pages: Rólunk, Kapcsolat, Inspiráció (placeholders) */

function Rolunk() {
  const { navigate } = useStore();
  return (
    <main className="page-enter" style={{padding: '40px 0 0'}}>
      <div className="container">
        <nav className="crumbs">
          <a href="#home" onClick={(e) => { e.preventDefault(); navigate('home'); }}>Főoldal</a>
          <span>·</span><span>Rólunk</span>
        </nav>
        <section style={{padding: '40px 0 80px', display: 'grid', gridTemplateColumns: '1.4fr 1fr', gap: 80, alignItems: 'end', borderBottom: '1px solid var(--line)'}}>
          <div>
            <p className="section-num">A Raportstore története</p>
            <h1 style={{fontSize: 'clamp(56px, 8vw, 132px)', lineHeight: 0.95, letterSpacing: '-0.025em', marginTop: 18}}>
              Hetven év<br/><em className="serif-italic">szövő-</em><br/>történet.
            </h1>
          </div>
          <p style={{fontSize: 17, lineHeight: 1.6, color: 'var(--ink-soft)', maxWidth: '50ch', paddingBottom: 16}}>
            A Raportstore a brit ROMO csoport hivatalos magyarországi importőre 2018 óta. Showroomunk a XIII. kerületi Kassák Lajos utcában található, ahol a teljes ROMO, Black Edition, Kirkby Design, Mark Alexander, Villa Nova és Zinc kollekció fizikailag is megfogható.
          </p>
        </section>
        <section style={{padding: '80px 0', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 60}}>
          <div style={{aspectRatio: '4/5', overflow: 'hidden'}}>
            <img src="assets/link-cushions.jpg" className="img-cover" alt="" />
          </div>
          <div>
            <p className="section-num">Az ügyfeleink</p>
            <h2 style={{fontSize: 56, lineHeight: 1, marginTop: 12}}>Akinek készül.</h2>
            <ul style={{listStyle: 'none', padding: 0, marginTop: 32, display: 'flex', flexDirection: 'column', gap: 20}}>
              {[
                ["Belsőépítészek és lakberendezők", "Pro programunkban dedikált árlista, projekt-kalkuláció, és korlátlan mintaküldés."],
                ["Magánügyfelek", "Személyes konzultáció showroomunkban, ingyenes mintaküldés, ajánlott belsőépítész partnerek."],
                ["Ingatlanfejlesztők", "Kontrakt kollekciók szállodákhoz, irodákhoz, prémium lakásprojektekhez — egyedi paletta-építéssel."],
                ["Építész irodák", "Műszaki specifikáció, tűzállósági tanúsítványok, projektenkénti elszámolás."],
              ].map(([title, body]) => (
                <li key={title} style={{paddingBottom: 20, borderBottom: '1px solid var(--line)'}}>
                  <h4 className="serif" style={{fontSize: 26, lineHeight: 1.1}}>{title}</h4>
                  <p style={{fontSize: 14.5, color: 'var(--ink-soft)', marginTop: 8, lineHeight: 1.55}}>{body}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </div>
    </main>
  );
}

function Kapcsolat() {
  const { navigate } = useStore();
  return (
    <main className="page-enter" style={{padding: '40px 0 0'}}>
      <div className="container">
        <nav className="crumbs">
          <a href="#home" onClick={(e) => { e.preventDefault(); navigate('home'); }}>Főoldal</a>
          <span>·</span><span>Kapcsolat</span>
        </nav>
        <section style={{padding: '40px 0 80px'}}>
          <p className="section-num">Showroom</p>
          <h1 style={{fontSize: 'clamp(56px, 8vw, 132px)', lineHeight: 0.95, letterSpacing: '-0.025em', marginTop: 16, marginBottom: 60}}>
            Budapest,<br/><em className="serif-italic">Kassák Lajos utca 38.</em>
          </h1>
          <div style={{display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 60}}>
            <div style={{aspectRatio: '4/3', overflow: 'hidden', background: 'var(--bone)'}}>
              <img src="assets/elva-hero.jpg" className="img-cover" alt="" />
            </div>
            <div style={{display: 'flex', flexDirection: 'column', gap: 22}}>
              <div>
                <p className="eyebrow">Cím</p>
              <p className="serif" style={{fontSize: 22, marginTop: 4}}>1134 Budapest<br/>Kassák Lajos utca 38.<br/>földszint, üzletportál</p>
              </div>
              <div>
                <p className="eyebrow">Nyitvatartás</p>
                <p className="serif" style={{fontSize: 19, marginTop: 4, lineHeight: 1.4}}>Hétfő–Péntek 10:00–18:00<br/>Szombat 10:00–14:00<br/>Vasárnap zárva</p>
              </div>
              <div>
                <p className="eyebrow">Telefon · E-mail</p>
                <p className="serif" style={{fontSize: 19, marginTop: 4, lineHeight: 1.4}}>+36 30 343 2251<br/>info@raportstore.hu</p>
              </div>
              <button className="btn btn--clay btn--lg" style={{alignSelf: 'flex-start', marginTop: 12}}>Időpontfoglalás konzultációra</button>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}

function Inspiracio() {
  const { navigate } = useStore();
  const gallery = [
    { img: "assets/zephi-hero.jpg",         title: "Pasaréti rezidencia", tag: "Magán projekt" },
    { img: "assets/banner-jan26.jpg",       title: "Boutique szálloda — Buda", tag: "Kontrakt" },
    { img: "assets/web-A5.jpg",             title: "Modern lakás — VII. kerület", tag: "Magán projekt" },
    { img: "assets/celino-hero.jpg",        title: "Belsőépítészeti stúdió", tag: "Kontrakt" },
    { img: "assets/otillo-hero.jpg",        title: "Loft — IX. kerület", tag: "Magán projekt" },
    { img: "assets/otillo-wallcoverings.jpg", title: "Étterem — V. kerület", tag: "Kontrakt" },
  ];
  return (
    <main className="page-enter" style={{padding: '40px 0 0'}}>
      <div className="container">
        <nav className="crumbs">
          <a href="#home" onClick={(e) => { e.preventDefault(); navigate('home'); }}>Főoldal</a>
          <span>·</span><span>Inspiráció</span>
        </nav>
        <section style={{padding: '40px 0 50px', display: 'grid', gridTemplateColumns: '1.4fr 1fr', gap: 60, alignItems: 'end'}}>
          <div>
            <p className="section-num">Megvalósult projektek</p>
            <h1 style={{fontSize: 'clamp(56px, 8vw, 132px)', lineHeight: 0.95, letterSpacing: '-0.025em', marginTop: 16}}>
              Ahol már<br/><em className="serif-italic">otthonra</em><br/>talált.
            </h1>
          </div>
          <p style={{fontSize: 17, lineHeight: 1.6, color: 'var(--ink-soft)', maxWidth: '50ch', paddingBottom: 20}}>
            Válogatás a magyar belsőépítészek által tervezett — és a Raportstore által szállított — projektekből. Lakások, szállodák, irodák, éttermek.
          </p>
        </section>
        <section style={{padding: '40px 0 100px'}}>
          <div style={{display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 24}}>
            {gallery.map((g, i) => (
              <article key={i} style={{cursor: 'pointer'}}>
                <div style={{aspectRatio: '4/5', overflow: 'hidden'}}>
                  <img src={g.img} className="img-cover" alt="" style={{transition: 'transform 1s'}} />
                </div>
                <div style={{padding: '16px 0 0'}}>
                  <p className="eyebrow" style={{color: 'var(--clay-deep)'}}>{g.tag}</p>
                  <h4 className="serif" style={{fontSize: 22, marginTop: 6}}>{g.title}</h4>
                </div>
              </article>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}

window.Rolunk = Rolunk;
window.Kapcsolat = Kapcsolat;
window.Inspiracio = Inspiracio;
