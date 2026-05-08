export interface ServiceItem {
  slug: string;
  icon: string;
  title: string;
  eyebrow: string;
  intro: string;
  description: string;
  heroImage: string;
  highlights: string[];
  gallery: string[];
  process: {
    title: string;
    text: string;
  }[];
  processIcons?: string[];
  deliverables: string[];
  fit: string[];
  heroTitle?: string;
  heroSubtitle?: string;
  whatIs?: {
    label: string;
    title: string;
    paragraphs: string[];
  };
  approach?: {
    title: string;
    paragraphs: string[];
    listItems: string[];
    closing: string;
  };
  deliverablesTitle?: string;
  deliverablesItems?: string[];
  deliverablesNote?: string;
  fitTitle?: string;
  fitSubtitle?: string;
  fitItems?: string[];
}

export interface ProjectItem {
  slug: string;
  image: string;
  tags: string[];
  title: string;
  shortTitle: string;
  category: "web" | "app";
  overview: string;
  challenge: string;
  solution: string;
  results: string[];
  palette: string;
}

export const services: ServiceItem[] = [
  {
    slug: "web-dizajn",
    icon: "/gajic/icons/web-design-icon.svg",
    title: "Web dizajn",
    eyebrow: "Usluga Web dizajn",
    intro:
      "Vizuelni identitet sajta koji jasno komunicira vrednost brenda i vodi korisnika do akcije.",
    description:
      "Kreiranje vizuelnog izgleda i korisničkog iskustva web sajta. Usluga obuhvata isključivo dizajn bez programiranja, spreman za dalju realizaciju.",
    heroImage: "/gajic/images/project-courtix.jpg",
    highlights: ["UX struktura", "UI sistem", "Responsive dizajn", "Figma fajl"],
    gallery: [
      "/gajic/images/project-nike-new.png",
      "/gajic/images/project-courtix.jpg",
      "/gajic/images/project-ferro.jpg",
      "/gajic/images/project-nike.svg",
      "/gajic/images/project-adidas.svg",
      "/gajic/images/service-ad-app1.png",
    ],
    process: [
      {
        title: "Analiza i strategija",
        text: "Analiziramo vaš brend, ciljnu publiku i poslovne ciljeve kako bismo definisali jasnu strategiju sajta. U ovoj fazi definišemo strukturu sadržaja, korisnički tok i glavne ciljeve koje sajt treba da ispuni.",
      },
      {
        title: "Struktura i wireframe",
        text: "Kreiramo wireframe strukturu sajta koja definiše raspored sekcija, navigaciju i tok korisnika. Fokus je na funkcionalnosti i logičnoj organizaciji sadržaja pre vizuelnog dizajna.",
      },
      {
        title: "Vizuelni identitet",
        text: "Dizajniramo moderan i dosledan vizuelni stil sajta koji prati identitet vašeg brenda. Biramo tipografiju, boje, komponente i UI elemente koji stvaraju profesionalno i prepoznatljivo iskustvo.",
      },
      {
        title: "Finalna isporuka",
        text: "Dobijate kompletan UI dizajn spreman za razvoj, uključujući sve stranice, komponente i dizajn sistem. Fajlovi su organizovani, optimizovani za razvoj i spremni za implementaciju od strane programera.",
      },
    ],
    processIcons: [
      "/gajic/icons/process-discovery.svg",
      "/gajic/icons/process-design.svg",
      "/gajic/icons/process-dev.svg",
      "/gajic/icons/process-launch.svg",
    ],
    deliverables: ["Desktop i mobile dizajn", "UI komponente", "Stilski vodič", "Priprema za developer handoff"],
    fit: ["Želiš novi sajt bez programiranja", "Treba ti jasan Figma dizajn za developere", "Imaš brend, ali nemaš web strukturu", "Želiš bolji prvi utisak i konverziju"],
    heroTitle: "Web dizajn koji gradi poverenje i konvertuje",
    heroSubtitle: "Vaš web sajt je prvi utisak koji ostavljate.\nMi dizajniramo digitalna iskustva koja nisu samo estetski dopadljiva, već strateški osmišljena da vode korisnika ka jasnoj akciji.",
    whatIs: {
      label: "Usluge",
      title: "Šta je web dizajn?",
      paragraphs: [
        "Web dizajn podrazumeva kreiranje strukture, rasporeda elemenata, vizuelnog identiteta i kompletnog korisničkog iskustva sajta.",
        "<strong>U ovoj fazi se ne radi programiranje. Fokus je isključivo na dizajnu</strong> (kako vaš sajt izgleda, kako funkcioniše i kako korisnik prolazi kroz njega).",
        "Dizajn je temelj svake uspešne digitalne platforme. Bez jasne strukture i UI logike, ni najbolji razvoj ne može doneti rezultat.",
      ],
    },
    approach: {
      title: "Naš pristup",
      paragraphs: [
        "Svaki projekat započinjemo razumevanjem vašeg brenda, ciljne grupe i poslovnih ciljeva.",
        "Ne dizajniramo \u201Clepe stranice\u201D. Dizajniramo iskustva koja imaju smislu.",
        "Pre nego što počnemo na vizuelni deo, definišemo:",
      ],
      listItems: [
        "Ko je vaš idealni korisnik",
        "Koji je cilj sajta (prodaja, prijava, upit, prezentacija)",
        "Koji sadržaj je prioritet",
      ],
      closing: "Tek nakon toga prelazimo na strukturu i vizuelni identitet.",
    },
    deliverablesTitle: "Šta dobijate:",
    deliverablesItems: [
      "UX optimizovanu strukturu sajta",
      "Dizajn za desktop, tablet i mobilne uređaje",
      "Dosledan vizuelni identitet",
      "Spremne fajlove za razvoj",
      "Jasno definisane pozive na akciju",
    ],
    deliverablesNote: "Sve je prilagođeno vašem brendu i cilju, bez generičkih template rešenja.",
    fitTitle: "Kada je web dizajn prava usluga za vas?",
    fitSubtitle: "Ova usluga je idealna ukoliko:",
    fitItems: [
      "Pokrećete novi brend",
      "Želite redizajn postojećeg sajta",
      "Imate programera ali nemate dizajnersko rešenje",
      "Želite profesionalniji i strateški postavljen online nastup",
    ],
  },
  {
    slug: "app-dizajn",
    icon: "/gajic/icons/app-design-icon.svg",
    title: "App dizajn",
    eyebrow: "Usluga App dizajn",
    intro:
      "Mobilni interfejs osmišljen oko jednostavne navigacije, jasnih akcija i dugoročne upotrebljivosti.",
    description:
      "Kreiranje interfejsa i korisničkog iskustva mobilne aplikacije. Usluga obuhvata isključivo dizajn bez programiranja, spreman za razvoj.",
    heroImage: "/gajic/images/service-ad-app1.png",
    highlights: ["User flow", "Mobile UI", "Design system", "Prototype"],
    gallery: [
      "/gajic/images/showcase-1.jpg",
      "/gajic/images/service-ad-app1.png",
      "/gajic/images/service-ad-app2.svg",
      "/gajic/images/project-adidas.svg",
      "/gajic/images/project-nike-new.png",
    ],
    process: [
      {
        title: "Strategija i cilj",
        text: "Definišemo svrhu aplikacije, ciljne korisnike i ključne funkcionalnosti. U ovoj fazi postavljamo strategiju kako bi aplikacija rešavala konkretan problem i pružala vrednost korisnicima.",
      },
      {
        title: "UX struktura",
        text: "Planiramo korisničko iskustvo i tok korišćenja aplikacije. Mapiramo glavne ekrane, navigaciju i logiku kretanja kroz aplikaciju kako bi svaki korak bio jednostavan, intuitivan i tačan za korisnika.",
      },
      {
        title: "Wireframe",
        text: "Kreiramo strukturu ekrana koja prikazuje raspored elemenata i funkcionalnost bez vizuelnih detalja. Ova faza omogućava da se testira logika aplikacije i organizacija sadržaja pre finalnog dizajna.",
      },
      {
        title: "UI dizajn i prototip",
        text: "Dizajniramo kompletan vizuelni izgled aplikacije uključujući tipografiju, boje, komponente i interakcije. Na kraju dobijate interaktivni prototip koji simulira realno korišćenje aplikacije i spreman je za razvoj.",
      },
    ],
    processIcons: [
      "/gajic/icons/process-launch.svg",
      "/gajic/icons/process-ux.svg",
      "/gajic/icons/process-wireframe.svg",
      "/gajic/icons/process-ui.svg",
    ],
    deliverables: ["Mobilni ekrani", "Klikabilni prototip", "Komponente i varijante", "Developer-ready Figma"],
    fit: ["Planiraš mobilnu aplikaciju", "Treba ti UX pre razvoja", "Želiš testirati flow kroz prototip", "Imaš postojeću app ideju bez jasnog UI-ja"],
    heroTitle: "App dizajn koji pretvara ideju u intuitivno digitalno iskustvo",
    heroSubtitle: "Mobilna aplikacija nije samo skup ekrana.\nTo je iskustvo koje mora biti jasno, jednostavno i prilagođeno korisniku od prvog dodira sa ekranom.",
    whatIs: {
      label: "Usluge",
      title: "Šta je app dizajn?",
      paragraphs: [
        "App dizajn podrazumeva kreiranje strukture, korisničkog toka (UX) i vizuelnog interfejsa (UI) mobilne aplikacije.",
        "<strong>U ovoj fazi ne radimo programiranje.</strong> Fokus je isključivo na tome kako aplikacija izgleda, kako funkcioniše i kako se korisnik kreće kroz nju.",
        "Dobar dizajn aplikacije znači jasnu navigaciju, minimalnu kognitivnu opterećenost, brzo donošenje odluka i logičan korisnički tok.",
      ],
    },
    approach: {
      title: "Naš pristup",
      paragraphs: [
        "Pre nego što počnemo da dizajniramo ekrane, definišemo:",
      ],
      listItems: [
        "Ko je primarni korisnik aplikacije",
        "Koji problem aplikacija rešava",
        "Koji su ključni tokovi (registracija, kupovina, rezervacija, dashboard, itd.)",
      ],
      closing: "Ne dizajniramo samo ekrane, dizajniramo logiku ponašanja aplikacije.\nSvaki element mora imati svrhu.",
    },
    deliverablesTitle: "Šta dobijate:",
    deliverablesItems: [
      "Kompletan UX koncept aplikacije",
      "Dizajn svih ključnih ekrana",
      "Responsivno prilagođavanje",
      "UI sistem i stil vodič",
      "Figma fajl spreman za razvoj",
      "Interaktivni prototip",
    ],
    deliverablesNote: "Sve je strukturirano tako da razvojni tim može efikasno da implementira dizajn bez konfuzije.",
    fitTitle: "Kada je app dizajn prava usluga za vas?",
    fitSubtitle: "Ova usluga je idealna ukoliko:",
    fitItems: [
      "Imate ideju za mobilnu aplikaciju",
      "Pokrećete startup",
      "Želite redizajn postojeće aplikacije",
      "Imate programera ali nemate UI/UX dizajn",
    ],
  },
  {
    slug: "web-razvoj",
    icon: "/gajic/icons/web-dev-icon.svg",
    title: "Web razvoj",
    eyebrow: "Usluga Web razvoj",
    intro:
      "Tehnička realizacija sajta koji brzo radi, lako se održava i precizno prati definisani dizajn.",
    description:
      "Tehnička realizacija i programiranje web sajta prema definisanom dizajnu. Razvoj je moguć uz naš dizajn ili postojeće dizajnersko rešenje.",
    heroImage: "/gajic/images/showcase-1.jpg",
    highlights: ["Next.js razvoj", "Responsive kod", "Optimizacija", "Deploy podrška"],
    gallery: [
      "/gajic/images/project-adidas.svg",
      "/gajic/images/project-courtix.jpg",
      "/gajic/images/project-ferro.jpg",
    ],
    process: [
      {
        title: "Analiza zahteva",
        text: "Analiziramo potrebe projekta, funkcionalnosti koje sajt treba da ima i poslovne ciljeve koje treba da ispuni. Na osnovu toga definišemo jasan i efikasan plan razvoja.",
      },
      {
        title: "Tehnička struktura",
        text: "Postavljamo tehničku arhitekturu sajta, uključujući strukturu stranica, bazu podataka i način na koji će sistem stabilno funkcionisati. Ova faza obezbeđuje pouzdanu osnovu za dalji razvoj.",
      },
      {
        title: "Razvoj interfejsa",
        text: "Implementiramo vizuelni deo sajta koji korisnici vide i svakodnevno koriste. Fokus je na brzini učitavanja, responsivnosti i besprekornom radu na svim uređajima.",
      },
      {
        title: "Testiranje sistema",
        text: "Pre lansiranja proveravamo funkcionalnost, performanse i kompatibilnost na različitim uređajima i pretraživačima kako bi sajt radio stabilno i bez grešaka.",
      },
    ],
    processIcons: [
      "/gajic/icons/process-discovery.svg",
      "/gajic/icons/process-technical.svg",
      "/gajic/icons/process-design.svg",
      "/gajic/icons/process-testing.svg",
    ],
    deliverables: ["Frontend aplikacija", "Responsive implementacija", "SEO osnove", "Produkcijski build"],
    fit: ["Imaš gotov dizajn za kodiranje", "Potreban ti je brz i stabilan web", "Želiš responsive implementaciju", "Treba ti deploy spreman projekat"],
    heroTitle: "Web razvoj koji pretvara dizajn u stabilno digitalno rešenje",
    heroSubtitle: "Kvalitetan razvoj je temelj svakog uspešnog sajta.\nBez stabilne tehničke strukture, ni najbolji dizajn ne može da postigne svoj puni potencijal.",
    whatIs: {
      label: "Usluge",
      title: "Šta je web razvoj?",
      paragraphs: [
        "Web razvoj podrazumeva tehničku realizaciju i programiranje web sajta na osnovu definisanog dizajna i funkcionalnih zahteva.",
        "<strong>U ovoj fazi dizajn se pretvara u funkcionalan, responsivan i optimizovan sistem koji radi besprekorno na svim uređajima.</strong>",
        "Razvoj može biti realizovan na osnovu našeg dizajna ili postojećeg dizajnerskog rešenja koje već posedujete.",
      ],
    },
    approach: {
      title: "Naš pristup",
      paragraphs: [
        "Pre početka razvoja definišemo tri ključne stvari:",
      ],
      listItems: [
        "Koje funkcionalnosti sajt mora da ima",
        "Koja je tehnička struktura projekta",
        "Koje integracije i sistemi su potrebni",
      ],
      closing: "Ne razvijamo samo stranice, razvijamo stabilan i skalabilan sistem.\nSvaka funkcionalnost ima svoju svrhu.",
    },
    deliverablesTitle: "Šta dobijate:",
    deliverablesItems: [
      "Tehnički stabilan i optimizovan sajt",
      "Responsivan prikaz na svim uređajima",
      "SEO-ready strukturu",
      "Sigurnosne standarde i zaštitu podataka",
      "Mogućnost daljeg razvoja i nadogradnje",
    ],
    deliverablesNote: "Sve je razvijeno sa fokusom na performanse i dugoročnu održivost.",
    fitTitle: "Kada je web razvoj prava usluga za vas?",
    fitSubtitle: "Ova usluga je idealna ukoliko:",
    fitItems: [
      "Već imate dizajn i potreban vam je pouzdan razvoj",
      "Želite redizajn u tehničku nadogradnju postojećeg sajta",
      "Pokrećete kompleksniji web projekat",
      "Potrebna vam je stabilna i skalabilna web infrastruktura",
    ],
  },
  {
    slug: "app-razvoj",
    icon: "/gajic/icons/app-dev-icon.svg",
    title: "App razvoj",
    eyebrow: "Usluga App razvoj",
    intro:
      "Razvoj mobilne aplikacije prema dizajnu, sa jasnim tokovima, stabilnim ekranima i skalabilnom osnovom.",
    description:
      "Tehnička realizacija i programiranje mobilne app prema definisanom dizajnu. Razvoj je moguć uz naš dizajn ili postojeće dizajnersko rešenje.",
    heroImage: "/gajic/images/service-ad-app2.svg",
    highlights: ["Mobile frontend", "UI komponente", "API povezivanje", "Testiranje"],
    gallery: [
      "/gajic/images/showcase-1.jpg",
      "/gajic/images/service-ad-app1.png",
      "/gajic/images/service-ad-app2.svg",
      "/gajic/images/project-adidas.svg",
      "/gajic/images/project-nike-new.png",
    ],
    process: [
      {
        title: "Analiza zahteva",
        text: "Analiziramo potrebe projekta, funkcionalnosti koje aplikacija treba da ima i ciljeve koje treba da ispuni. Na osnovu toga definišemo jasan plan razvoja aplikacije.",
      },
      {
        title: "Arhitektura sistema",
        text: "Postavljamo tehničku arhitekturu aplikacije, uključujući strukturu sistema, baze podataka i način na koji će aplikacija stabilno funkcionisati, uz jasno definisanu povezanost ključnih komponenti.",
      },
      {
        title: "Razvoj interfejsa",
        text: "Implementiramo vizuelni deo aplikacije koji korisnici vide i koriste. Fokus je na brzini, responsivnosti i jednostavnom korisničkom iskustvu.",
      },
      {
        title: "Testiranje sistema",
        text: "Pre lansiranja proveravamo funkcionalnost, performanse i stabilnost aplikacije na različitim uređajima kako bismo osigurali da aplikacija radi brzo, pouzdano i bez problema.",
      },
    ],
    processIcons: [
      "/gajic/icons/process-launch.svg",
      "/gajic/icons/process-architecture.svg",
      "/gajic/icons/process-wireframe.svg",
      "/gajic/icons/process-ui.svg",
    ],
    deliverables: ["Aplikacioni ekrani", "Navigacija i tokovi", "Validacija formi", "Build spreman za testiranje"],
    fit: ["Imaš dizajn mobilne aplikacije", "Treba ti funkcionalan prototip", "Želiš povezivanje ekrana i podataka", "Planiraš MVP za testiranje"],
    heroTitle: "App razvoj koji pretvara ideju u funkcionalan proizvod",
    heroSubtitle: "Stabilan i kvalitetan razvoj je ključ svake uspešne aplikacije.\nBez pouzdane tehničke implementacije, ni najbolji dizajn ne može da ostvari svoj puni potencijal.",
    whatIs: {
      label: "Usluge",
      title: "Šta je app razvoj?",
      paragraphs: [
        "App razvoj <strong>podrazumeva programsku implementaciju mobilne aplikacije na osnovu definisanog dizajna i funkcionalnih zahteva.</strong>",
        "U ovoj fazi dizajn se pretvara u stabilan sistem koji funkcioniše besprekorno na iOS i Android uređajima.",
        "Razvoj može biti realizovan na osnovu našeg dizajna ili postojećeg dizajnerskog rešenja koje već posedujete.",
      ],
    },
    approach: {
      title: "Naš pristup",
      paragraphs: [
        "Pre početka razvoja definišemo tri ključne stvari:",
      ],
      listItems: [
        "Koje funkcionalnosti aplikacija mora da ima",
        "Koja je tehnička struktura projekta",
        "Koje integracije i sistemi su potrebni",
      ],
      closing: "Ne razvijamo samo ekrane, razvijamo pouzdan sistem koji mora da funkcioniše stabilno u realnim uslovima korišćenja.\nSvaka funkcionalnost ima jasnu svrhu.",
    },
    deliverablesTitle: "Šta dobijate:",
    deliverablesItems: [
      "Stabilnu i optimizovanu mobilnu aplikaciju",
      "Responsivan rad na iOS i Android uređajima",
      "Sigurnosne standarde i zaštitu podataka",
      "Integraciju sa potrebnim sistemima",
      "Tehničku osnovu spremnu za dalji razvoj",
    ],
    deliverablesNote: "Sve je razvijeno sa fokusom na performanse i dugoročnu skalabilnost.",
    fitTitle: "Kada je app razvoj prava usluga za vas?",
    fitSubtitle: "Ova usluga je idealna ukoliko:",
    fitItems: [
      "Već imate dizajn i potreban vam je pouzdan razvoj",
      "Pokrećete startup ili digitalni proizvod",
      "Želite nadogradnju postojeće aplikacije",
      "Potrebna vam je stabilna tehnička implementacija kompleksnijeg sistema",
    ],
  },
];

export const projects: ProjectItem[] = [
  {
    slug: "delivery-app",
    image: "/gajic/images/service-ad-app1.png",
    tags: ["Mobile app", "Food delivery"],
    title: "Delivery App",
    shortTitle: "Delivery App",
    category: "app",
    overview:
      "Mobilna aplikacija za naručivanje hrane sa jasnim karticama, pregledom porudžbine i jednostavnim tokom plaćanja.",
    challenge:
      "Korisnicima je trebalo omogućiti brzo pronalaženje jela, pregled detalja i naručivanje bez nepotrebnih koraka.",
    solution:
      "Dizajn je fokusiran na velike vizuale, prepoznatljive CTA elemente, organizovane kategorije i pregledan checkout tok.",
    results: ["Jasan tok naručivanja", "Pregledan meni i kategorije", "Mobile-first iskustvo", "Spreman UI za razvoj"],
    palette: "#f0a94f",
  },
  {
    slug: "ferro-decor",
    image: "/gajic/images/project-ferro.jpg",
    tags: ["E-commerce", "Interior"],
    title: "Premium Online Experience for Ferro Decor",
    shortTitle: "Ferro Decor",
    category: "web",
    overview:
      "Premium web iskustvo za enterijer brend, sa akcentom na vizuelni katalog i elegantnu prezentaciju proizvoda.",
    challenge:
      "Bilo je potrebno preneti osećaj kvaliteta i poverenja kroz digitalni katalog koji ostaje jednostavan za korišćenje.",
    solution:
      "Kombinovali smo editorijalni layout, istaknute proizvode, mirnu tipografiju i jasne sekcije za istraživanje ponude.",
    results: ["Premium vizuelni utisak", "Bolja struktura kataloga", "Jasniji put do proizvoda", "Responsive prezentacija"],
    palette: "#e7d6bd",
  },
  {
    slug: "witness-sounds",
    image: "/gajic/images/project-adidas.svg",
    tags: ["Campaign", "Audio"],
    title: "Witness Sounds Campaign App",
    shortTitle: "Witness Sounds",
    category: "app",
    overview:
      "Kampanjski app koncept koji kombinuje audio sadržaj, vizuelne kartice i fokusirane pozive na akciju.",
    challenge:
      "Kampanja je zahtevala interfejs koji brzo objašnjava ideju i vodi korisnika ka slušanju ili prijavi.",
    solution:
      "Kreiran je tamni vizuelni sistem sa kontrastnim karticama, kratkim opisima i modularnim sekcijama za promociju.",
    results: ["Prepoznatljiv campaign look", "Jasne audio kartice", "Brzi CTA tok", "Skalabilne promotivne sekcije"],
    palette: "#b84d5a",
  },
  {
    slug: "finance-analytics",
    image: "/gajic/images/service-ad-app2.svg",
    tags: ["Fintech", "Analytics"],
    title: "Circular Finance Analytics App",
    shortTitle: "Finance Analytics",
    category: "app",
    overview:
      "Fintech aplikacija sa preglednim dashboard karticama, metrikama i ekranima za analizu stanja.",
    challenge:
      "Kompleksne finansijske informacije morale su biti predstavljene kroz jednostavan i vizuelno smiren interfejs.",
    solution:
      "Dizajn koristi kružne grafikone, modularne kartice, jasne akcije i smanjenu vizuelnu buku za brže razumevanje.",
    results: ["Čitljive metrike", "Jasna dashboard struktura", "Brža analiza podataka", "Profesionalan app sistem"],
    palette: "#bce8ff",
  },
  {
    slug: "green-food-app",
    image: "/gajic/images/project-nike-new.png",
    tags: ["Mobile app", "Wellness"],
    title: "Green Food Mobile Experience",
    shortTitle: "Green Food",
    category: "app",
    overview:
      "Mobilno iskustvo za zdravu hranu, sa svežim vizualima, karticama proizvoda i jednostavnom navigacijom.",
    challenge:
      "Aplikacija je morala da prikaže proizvode privlačno, ali i da zadrži brz i praktičan tok kupovine.",
    solution:
      "Uvedeni su veliki product preview elementi, kratke oznake, jasni CTA dugmići i pregledne sekcije za ponudu.",
    results: ["Privlačna prezentacija hrane", "Jednostavna kupovina", "Mobile-first navigacija", "Jasno grupisani proizvodi"],
    palette: "#96d39a",
  },
  {
    slug: "courtix",
    image: "/gajic/images/project-courtix.jpg",
    tags: ["Corporate", "Tennis"],
    title: "Bold Web Presence for Courtix",
    shortTitle: "Courtix",
    category: "web",
    overview:
      "Web prezentacija za sportski brend koja kombinuje jak vizuelni identitet, kratke poruke i jasne sekcije usluga.",
    challenge:
      "Brend je morao da izgleda aktivno i profesionalno, uz dovoljno prostora za portfolio i kontakt tok.",
    solution:
      "Postavili smo kontrastne vizuale, istaknute kartice, portfolio preview i kontakt formu za brze upite.",
    results: ["Snažniji prvi utisak", "Bolja prezentacija usluga", "Jasan kontakt tok", "Responsive layout"],
    palette: "#7fc8a9",
  },
];

export function getService(slug: string) {
  return services.find((service) => service.slug === slug);
}

export function getProject(slug: string) {
  return projects.find((project) => project.slug === slug);
}
