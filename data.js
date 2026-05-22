/* =============================================================================
   RAPORTSTORE — Data
   Curated catalog data for collections and products.
   Images use Unsplash photo IDs for hi-fi reference. Swap with real photography.
   ============================================================================= */

const IMG = (id, w = 1200) =>
  `https://images.unsplash.com/photo-${id}?w=${w}&q=80&auto=format&fit=crop`;

// Romo-style collections — re-curated with editorial Hungarian copy
const COLLECTIONS = [
  {
    id: "zephi",
    name: "Zephi",
    subtitle: "Dekoratív tűzálló bársonyok",
    tag: "Új kollekció",
    hero: "assets/zephi/zephi-00.jpg",
    lifestyle: "assets/zephi/zephi-01.jpg",
    intro:
      "Élénk, grafikus bársonyok a modern textilművészet jegyében. A Zephi a fény és a textúra párbeszéde — mintha egy festő ecsetvonásai szövődnének szállá.",
    description:
      "A Zephi merész, grafikus tűzálló bársonyok kollekciója, amelyet úgy terveztünk, hogy bármely belső térben karakteres jelenléttel bírjon. Vibráló színskála, gazdag tapintású felületek, dinamikus geometria és dekoratív csíkok — mind szakértői módon szőtt vágott és vágatlan épinglé bársonyként. Egy családi szövőműhelyben készülnek, ahol generációk tapasztalatát viselő mesterek hagyományos drótszövőszéken keltik életre a dizájnt. A modernista textilművészet alapelveire épülve egy olyan vizuális nyelvet teremt, amelyben a stílus és a funkció finoman összeér.",
    designer: "Romo Studio, Nottinghamshire",
    type: "Tűzálló bársonyok",
    composition: "85% Trevira CS, 15% Pamut",
    width: "140 cm",
    repeat: "V: 14 cm / H: 9 cm",
    rub: "60 000 Martindale",
    designs: [
      { id: "tabora", name: "Tabora", code: "Fig 8069/01", type: "Tűzálló bársony", img: "assets/zephi/tabora.jpg", accents: ["#a78465", "#7a614a", "#4a3a2e"], variants: 3 },
      { id: "javi", name: "Javi", code: "Aster 8070/01", type: "Tűzálló bársony", img: "assets/zephi/javi.jpg", accents: ["#c8a677", "#8a7855", "#3d3829"], variants: 5 },
      { id: "zephi", name: "Zephi", code: "Copper 8071/01", type: "Tűzálló bársony", img: "assets/zephi/zephi.jpg", accents: ["#b85c38", "#8e9a82", "#c9c2b5"], variants: 6 },
      { id: "stria", name: "Stria", code: "Copper 8072/01", type: "Tűzálló bársony", img: "assets/zephi/stria.jpg", accents: ["#b85c38", "#7a8b6f", "#ada69a", "#5a4d3a"], variants: 9 },
      { id: "atiba", name: "Atiba", code: "Serandite 8073/01", type: "Tűzálló bársony", img: "assets/zephi/atiba.jpg", accents: ["#b85c38", "#7a8b6f", "#8a9bbf", "#d2b48c"], variants: 7 },
      { id: "benito", name: "Benito", code: "Fig 7803/07", type: "Tűzálló bársony", img: "assets/zephi/benito.jpg", accents: ["#d4b585", "#7a614a", "#8a7855"], variants: 4 },
      { id: "edu", name: "Edu", code: "Copper 8041/03", type: "Épinglé bársony csík", img: "assets/zephi/zephi-07.jpg", accents: ["#b85c38", "#8a7855", "#c9c2b5", "#5a4d3a"], variants: 5 },
    ],
  },
  {
    id: "otillo",
    name: "Otillo",
    subtitle: "Dekoratív szövött kelmék",
    tag: "Új kollekció",
    hero: "assets/otillo-hero.jpg",
    lifestyle: "assets/banner-jan26.jpg",
    intro:
      "Földes tónusú, mediterrán hangulatú szövött kelmék, amelyek a természetes szálak nyugalmát és karakterét hozzák a belső térbe.",
    description:
      "A Otillo kollekció dekoratív szövött kelméi a Mediterráneum lágy fényét és a természetes szálak texturáltságát egyesítik. A pamut, a len és a viszkóz keveréke meleg, hívogató felületet hoz létre, amely tökéletesen passzol a kortárs és klasszikus enteriőrökhöz egyaránt.",
    designer: "Romo Studio",
    type: "Szövött kelme",
    composition: "60% Pamut, 30% Viszkóz, 10% Len",
    width: "140 cm",
    repeat: "V: 22 cm / H: 18 cm",
    rub: "40 000 Martindale",
    designs: [
      { id: "otillo-stripe", name: "Otillo Stripe", code: "Terra 7901/02", type: "Szövött csík", img: IMG("1567538096831-e3225a3f7d27", 800), accents: ["#8a614a", "#d4b585", "#3d3829"], variants: 4 },
      { id: "otillo-weave", name: "Otillo Weave", code: "Natural 7901/01", type: "Szövött kelme", img: IMG("1582719471384-894fbb16e074", 800), accents: ["#c9b896", "#8a7855", "#5a4d3a"], variants: 6 },
      { id: "otillo-plain", name: "Otillo Plain", code: "Linen 7901/03", type: "Sima kelme", img: IMG("1567538096630-e0c55bd6374c", 800), accents: ["#d4cec2", "#ada69a", "#8a7855"], variants: 8 },
    ],
  },
  {
    id: "elva",
    name: "Elva",
    subtitle: "Széles fátyolfüggönyök és sima szövetek",
    tag: "Új kollekció",
    hero: "assets/elva-hero.jpg",
    lifestyle: "assets/link-chairs.jpg",
    intro:
      "Lágy, áttetsző textúrák, amelyek a természetes fényt szövik az enteriőrbe — egy szellő, amely láthatóvá válik.",
    description:
      "A Elva kollekció széles fátyolfüggönyei és sima szövetei a fényt egy érzékeny szűrőn keresztül engedik a térbe. A 320 cm-es szélesség lehetővé teszi a varrásmentes függönyözést, így az anyag textúrája tisztán érvényesül.",
    designer: "Romo Studio",
    type: "Fátyol / sima szövet",
    composition: "100% Poliészter",
    width: "320 cm",
    repeat: "Mintázat nélküli",
    rub: "30 000 Martindale",
    designs: [
      { id: "elva-sheer", name: "Elva Sheer", code: "Ivory 7910/01", type: "Fátyolfüggöny", img: IMG("1556909114-f6e7ad7d3136", 800), accents: ["#f5f1ea", "#e8e0d0"], variants: 5 },
      { id: "elva-plain", name: "Elva Plain", code: "Linen 7910/03", type: "Sima szövet", img: IMG("1493663284031-b7e3aefcae8e", 800), accents: ["#c9c2b5", "#ada69a", "#8a7855"], variants: 12 },
    ],
  },
  {
    id: "otillo-wall",
    name: "Otillo Wallcoverings",
    subtitle: "Dekoratív tapéták",
    tag: "Új kollekció",
    hero: "assets/otillo-wallcoverings.jpg",
    lifestyle: "assets/wallpaper-detail.jpg",
    intro:
      "A földes árnyalatú Otillo tapétakollekció a szövött kelmék textilességét hozza a falra — papíron újragondolt struktúrák.",
    description:
      "Az Otillo tapétakollekció a textilbarátoknak készült: a természetes szálak vizuális ritmusát és a kézi szövés tökéletlen szépségét képezi le egy nem-szövő médiumon. A papír felülete texturált, az árnyalatok rétegzettek, és minden minta tökéletes párt talál a textil-Otillo kollekcióban.",
    designer: "Romo Studio",
    type: "Vlies alapú tapéta",
    composition: "Vlies hordozó, festett természetes pigmentek",
    width: "53 cm",
    repeat: "V: 26 cm / H: 26,5 cm",
    rub: "Beltéri használat",
    designs: [
      { id: "otillo-wall-natural", name: "Otillo Wall Natural", code: "Natural W901/01", type: "Vlies tapéta", img: "assets/otillo-wallcoverings.jpg", accents: ["#c19a78", "#8a614a", "#d4b585"], variants: 4 },
      { id: "otillo-wall-clay", name: "Otillo Wall Clay", code: "Clay W901/02", type: "Vlies tapéta", img: "assets/wallpaper-detail.jpg", accents: ["#b85c38", "#8a614a", "#3d2820"], variants: 3 },
    ],
  },
  {
    id: "celino",
    name: "Celino",
    subtitle: "Széles pamut-len szatén",
    tag: "Új kollekció",
    hero: "assets/celino-hero.jpg",
    lifestyle: "assets/link-cushions.jpg",
    intro:
      "A pamut és a len finom szatén kötése — a fény tükörként siklik át a felületen.",
    description:
      "A Celino kollekció szatén kötésű pamut-len szövetei egy szelíd, mégis luxus fényű felületet teremtenek. Tökéletes kárpitos- és függönyalkalmazásokhoz.",
    designer: "Romo Studio",
    type: "Szatén szövet",
    composition: "55% Len, 45% Pamut",
    width: "300 cm",
    repeat: "Mintázat nélküli",
    rub: "45 000 Martindale",
    designs: [
      { id: "celino-saffron", name: "Celino Saffron", code: "Saffron 7920/04", type: "Szatén szövet", img: IMG("1538688525198-9b88f6f53126", 800), accents: ["#d4a942", "#b8954a"], variants: 8 },
      { id: "celino-natural", name: "Celino Natural", code: "Natural 7920/01", type: "Szatén szövet", img: IMG("1620656798579-1984d9e87df7", 800), accents: ["#d4cec2", "#c9b896"], variants: 8 },
    ],
  },
];

// Flatten products for global lookup
const ALL_PRODUCTS = COLLECTIONS.flatMap((c) =>
  c.designs.map((d) => ({ ...d, collectionId: c.id, collectionName: c.name }))
);

// Be Inspired moodboard presets (curated)
const MOODBOARD_PRESETS = [
  {
    id: "tuscan-evening",
    name: "Toszkán este",
    blurb: "Meleg terrakotta, faszén és érett olíva. Mediterrán enteriőrökhöz, vidéki birtokokhoz.",
    palette: ["#b85c38", "#3d3329", "#7a8b6f", "#d4b585", "#f5f1ea"],
    products: ["zephi", "atiba", "celino-natural"],
  },
  {
    id: "scandi-haze",
    name: "Skandináv pára",
    blurb: "Fátyolos hideg fehérek, halvány szürke, csontfehér és lenárnyalat. Csendes, áttetsző enteriőrökhöz.",
    palette: ["#f5f1ea", "#c9c2b5", "#ada69a", "#8a8278", "#3d3a35"],
    products: ["elva-sheer", "elva-plain", "otillo-plain"],
  },
  {
    id: "library",
    name: "Klubkönyvtár",
    blurb: "Mély bordeaux, kávészín és patinás bronz. Tudományos várúri belterek és klub-szalonok.",
    palette: ["#5a2b22", "#3d2820", "#8a6534", "#c9a877", "#ece6dc"],
    products: ["benito", "javi", "tabora"],
  },
];

window.IMG = IMG;
window.COLLECTIONS = COLLECTIONS;
window.ALL_PRODUCTS = ALL_PRODUCTS;
window.MOODBOARD_PRESETS = MOODBOARD_PRESETS;
