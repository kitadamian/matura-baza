/* Dane gry: pytania, ciekawostki, baza źródeł.
   Każdy wpis z polem `src` prowadzi do publicznie dostępnej strony,
   którą sprawdzono 22.12.2026. Opisy źródeł są streszczeniem ich treści. */

const SOURCES = {
  ckeEgzamin: {
    label: "CKE — O egzaminie maturalnym (Formuła 2023)",
    url: "https://egzaminy.gov.pl/cke/tresc/o-egzaminie-egzamin-maturalny-formula-2023"
  },
  ckeInformatory: {
    label: "CKE — Informatory maturalne",
    url: "https://cke.gov.pl/egzamin-maturalny/egzamin-maturalny-w-formule-2023/informatory/"
  },
  ckeArkusze: {
    label: "CKE — Materiały egzaminacyjne, arkusze",
    url: "https://egzaminy.gov.pl/cke/materialy-egzaminacyjne/egzamin-maturalny"
  },
  ckeBip: {
    label: "BIP CKE — harmonogram i komunikaty 2026/2027",
    url: "https://bip.cke.gov.pl/artykul/286/1999/harmonogram-komunikaty-i-informacje"
  },
  zpe: {
    label: "Zintegrowana Platforma Edukacyjna",
    url: "https://zpe.gov.pl/"
  },
  ore: {
    label: "Ośrodek Rozwoju Edukacji — publikacje",
    url: "https://ore.edu.pl/publikacje/"
  },
  khan: {
    label: "Khan Academy (wersja polska)",
    url: "https://pl.khanacademy.org/"
  },
  lektury: {
    label: "Wolne Lektury",
    url: "https://wolnelektury.pl/"
  },
  polona: {
    label: "Polona — biblioteka cyfrowa",
    url: "https://polona.pl/"
  },
  ninateka: {
    label: "Ninateka",
    url: "https://ninateka.pl/"
  },
  naukaWPolsce: {
    label: "Nauka w Polsce",
    url: "https://naukawpolsce.pl/"
  },
  academia: {
    label: "Academia PAN",
    url: "https://academia.pan.pl/"
  },
  kopernik: {
    label: "Centrum Nauki Kopernik — FAQ",
    url: "https://www.kopernik.org.pl/wizyta/najczesciej-zadawane-pytania"
  },
  ncn: {
    label: "Narodowe Centrum Nauki",
    url: "https://ncn.gov.pl/"
  },
  fnp: {
    label: "Fundacja na rzecz Nauki Polskiej",
    url: "https://www.fnp.org.pl/"
  },
  naukaToLubie: {
    label: "Nauka To Lubię",
    url: "https://naukatolubie.org/"
  },
  british: {
    label: "British Council — LearnEnglish (FAQ)",
    url: "https://learnenglish.britishcouncil.org/frequently-asked-questions"
  },
  bbc: {
    label: "BBC Learning English",
    url: "https://www.bbc.com/learningenglish"
  },
  goethe: {
    label: "Goethe-Institut — ćwicz niemiecki bezpłatnie",
    url: "https://www.goethe.de/ins/pl/pl/spr/ueb.html"
  },
  pwn: {
    label: "Poradnia Językowa PWN",
    url: "https://sjp.pwn.pl/poradnia/"
  },
  sejm: {
    label: "Sejm — odpowiedź na interpelację nr 18468",
    url: "https://www.sejm.gov.pl/Sejm10.nsf/InterpelacjaTresc.xsp?key=DX5HEG&view=1"
  }
};

const CATEGORIES = [
  { id: "cke", name: "Zasady i terminy", short: "CKE", color: "var(--accent)" },
  { id: "jezyki", name: "Języki obce", short: "Języki", color: "var(--sky)" },
  { id: "polski", name: "Język polski i lektury", short: "Polski", color: "var(--coral)" },
  { id: "nauka", name: "Nauka i instytucje", short: "Nauka", color: "var(--teal)" },
  { id: "zrodla", name: "Źródła i narzędzia", short: "Źródła", color: "var(--plum)" }
];

const QUESTIONS = [
  {
    cat: "cke",
    level: "start",
    q: "Do ilu egzaminów w części pisemnej obowiązkowo przystępuje absolwent w 2027 r. (Formuła 2023)?",
    options: ["Do trzech", "Do czterech", "Do pięciu", "Do dwóch"],
    answer: 1,
    why: "Obowiązkowe są cztery egzaminy pisemne: język polski (pp), matematyka (pp), język obcy nowożytny (pp) albo język łaciński (pp) oraz jeden przedmiot dodatkowy na poziomie rozszerzonym.",
    src: "ckeEgzamin"
  },
  {
    cat: "cke",
    level: "start",
    q: "Ile egzaminów w części ustnej jest obowiązkowych w 2027 r.?",
    options: ["Jeden", "Dwa", "Trzy", "Żadnego"],
    answer: 1,
    why: "Część ustna obejmuje język polski oraz język obcy nowożytny — oba bez określania poziomu.",
    src: "ckeEgzamin"
  },
  {
    cat: "cke",
    level: "start",
    q: "Ile procent punktów trzeba uzyskać z każdego przedmiotu obowiązkowego, aby otrzymać świadectwo dojrzałości?",
    options: ["20%", "30%", "40%", "50%"],
    answer: 1,
    why: "Warunkiem jest co najmniej 30% punktów z każdego przedmiotu obowiązkowego w części ustnej i pisemnej oraz przystąpienie do egzaminu z jednego przedmiotu dodatkowego.",
    src: "ckeEgzamin"
  },
  {
    cat: "cke",
    level: "sredni",
    q: "Który termin jest terminem głównym egzaminu maturalnego w 2027 r.?",
    options: ["4–31 maja 2027", "5–30 czerwca 2027", "2–29 maja 2027", "4–24 sierpnia 2027"],
    answer: 0,
    why: "Termin główny to 4–31 maja 2027 r.: część pisemna 4–24 maja, część ustna w wyznaczonych dniach maja. Termin dodatkowy przypada w czerwcu, a poprawkowy w sierpniu 2027 r.",
    src: "ckeEgzamin"
  },
  {
    cat: "cke",
    level: "sredni",
    q: "Kiedy zaplanowano termin poprawkowy matury 2027?",
    options: ["23–24 sierpnia 2027", "1–2 lipca 2027", "24–25 czerwca 2027", "19–20 września 2027"],
    answer: 0,
    why: "Termin poprawkowy to 23–24 sierpnia 2027 r. — część pisemna 23 sierpnia, część ustna 24 sierpnia.",
    src: "ckeEgzamin"
  },
  {
    cat: "cke",
    level: "sredni",
    q: "Na podstawie jakiej podstawy programowej sprawdzane są zadania maturalne w 2027 r.?",
    options: [
      "Podstawy programowej z 2017 r.",
      "Podstawy programowej z 2022 r.",
      "Podstawy programowej z 2024 r.",
      "Podstawy programowej z 2026 r."
    ],
    answer: 2,
    why: "CKE wskazuje podstawę programową kształcenia ogólnego określoną w rozporządzeniu Ministra Edukacji z 28 czerwca 2024 r. (Dz.U. z 2024 r. poz. 1019).",
    src: "ckeEgzamin"
  },
  {
    cat: "cke",
    level: "trudny",
    q: "Do ilu przedmiotów dodatkowych — poza jednym obowiązkowym — może dodatkowo przystąpić absolwent w 2027 r.?",
    options: ["Do trzech", "Do czterech", "Do pięciu", "Bez limitu"],
    answer: 2,
    why: "Poza obowiązkowym jednym przedmiotem dodatkowym absolwent może przystąpić do nie więcej niż pięciu kolejnych przedmiotów dodatkowych.",
    src: "ckeEgzamin"
  },
  {
    cat: "cke",
    level: "trudny",
    q: "Który dokument określa szczegółowy harmonogram egzaminu maturalnego?",
    options: [
      "Ustawa o systemie oświaty",
      "Komunikat dyrektora CKE",
      "Informator o egzaminie maturalnym",
      "Rozporządzenie o podstawie programowej"
    ],
    answer: 1,
    why: "Szczegółowy harmonogram określa komunikat dyrektora CKE. Komunikaty i formularze na rok szkolny 2026/2027 są publikowane w BIP CKE.",
    src: "ckeBip"
  },
  {
    cat: "cke",
    level: "trudny",
    q: "Które informatory obowiązują w 2028 r. i w latach kolejnych?",
    options: [
      "Informatory od roku szkolnego 2022/2023",
      "Informatory od roku szkolnego 2024/2025",
      "Informatory od roku szkolnego 2014/2015",
      "Nie ma jeszcze żadnych informatorów na te lata"
    ],
    answer: 1,
    why: "CKE podaje, że w 2028 r. i w kolejnych latach obowiązują informatory o egzaminie maturalnym od roku szkolnego 2024/2025.",
    src: "ckeEgzamin"
  },
  {
    cat: "jezyki",
    level: "start",
    q: "Na jakim poziomie zdaje się obowiązkowy język obcy nowożytny w części pisemnej?",
    options: ["Na poziomie podstawowym", "Na poziomie rozszerzonym", "Na poziomie dwujęzycznym", "Poziom wybiera szkoła"],
    answer: 0,
    why: "Obowiązkowy język obcy nowożytny w części pisemnej zdaje się na poziomie podstawowym (albo język łaciński na poziomie podstawowym).",
    src: "ckeEgzamin"
  },
  {
    cat: "jezyki",
    level: "start",
    q: "Część ustna z języka obcego nowożytnego jest przeprowadzana…",
    options: ["bez określania poziomu", "tylko na poziomie rozszerzonym", "tylko na poziomie dwujęzycznym", "na poziomie wybranym przez zdającego"],
    answer: 0,
    why: "Egzaminy ustne z języka polskiego i języka obcego nowożytnego są przeprowadzane bez określania poziomu.",
    src: "ckeEgzamin"
  },
  {
    cat: "jezyki",
    level: "start",
    q: "Który instytut udostępnia bezpłatne ćwiczenia, gry i aplikacje do nauki niemieckiego?",
    options: ["Goethe-Institut", "British Council", "Instytut Cervantesa", "BBC"],
    answer: 0,
    why: "Goethe-Institut prowadzi stronę „Ćwicz niemiecki bezpłatnie” z ćwiczeniami, filmami, grami i aplikacjami — od poziomu A1 w górę.",
    src: "goethe"
  },
  {
    cat: "jezyki",
    level: "sredni",
    q: "Jak wygląda dostęp do materiałów British Council na stronie LearnEnglish?",
    options: [
      "Wszystkie materiały są bezpłatne i nie wymagają konta",
      "Są bezpłatne tylko przez tydzień",
      "Są dostępne wyłącznie dla szkół",
      "Wymagają płatnej subskrypcji"
    ],
    answer: 0,
    why: "W FAQ serwisu czytamy, że materiały LearnEnglish są bezpłatne, a do korzystania z nich nie trzeba mieć konta (konto daje dodatkowe funkcje).",
    src: "british"
  },
  {
    cat: "jezyki",
    level: "sredni",
    q: "Od którego roku BBC Learning English prowadzi naukę angielskiego?",
    options: ["1943", "1953", "1963", "1933"],
    answer: 0,
    why: "Na stronie BBC Learning English widnieje hasło „Inspiring language learning since 1943”.",
    src: "bbc"
  },
  {
    cat: "jezyki",
    level: "sredni",
    q: "Co oznacza skala CEFR, według której uporządkowane są materiały LearnEnglish?",
    options: [
      "Skalę poziomów biegłości językowej od A1 do C2",
      "Listę krajów anglojęzycznych",
      "Rodzaj egzaminu maturalnego",
      "System oceniania prac pisemnych CKE"
    ],
    answer: 0,
    why: "CEFR to europejski system opisu kształcenia językowego; materiały British Council są uporządkowane według poziomów tej skali.",
    src: "british"
  },
  {
    cat: "polski",
    level: "start",
    q: "Kto napisał powieść „Tajny agent”, której tekst udostępnia biblioteka Wolne Lektury?",
    options: ["Joseph Conrad", "Bolesław Prus", "Stefan Żeromski", "Tadeusz Dołęga-Mostowicz"],
    answer: 0,
    why: "„Tajny agent” to powieść Josepha Conrada — jedna z pozycji widocznych na stronie głównej Wolnych Lektur.",
    src: "lektury"
  },
  {
    cat: "polski",
    level: "start",
    q: "Gdzie znajdziesz bezpłatne teksty literackie w wersji online?",
    options: ["Wolne Lektury", "Polona tylko po opłacie", "Ninateka — wyłącznie książki", "ZPE — tylko podręczniki do matematyki"],
    answer: 0,
    why: "Wolne Lektury udostępniają teksty literackie online — nieodpłatnie i bez logowania.",
    src: "lektury"
  },
  {
    cat: "polski",
    level: "sredni",
    q: "Ile przypadków wyróżniamy w szkolnej odmianie współczesnej polszczyzny?",
    options: ["Sześć", "Siedem", "Osiem", "Pięć"],
    answer: 1,
    why: "W szkolnej klasyfikacji jest siedem przypadków: mianownik, dopełniacz, celownik, biernik, narzędnik, miejscownik, wołacz. To wiedza podręcznikowa — nie pochodzi z cytowanego źródła.",
    src: null
  },
  {
    cat: "polski",
    level: "sredni",
    q: "Czym jest Poradnia Językowa PWN?",
    options: [
      "Bezpłatną poradnią, w której eksperci odpowiadają na pytania językowe",
      "Płatnym kursem maturalnym",
      "Archiwum arkuszy egzaminacyjnych",
      "Słownikiem wyłącznie wyrazów obcych"
    ],
    answer: 0,
    why: "Serwis opisuje się jako ogólnopolską bezpłatną poradnię, w której eksperci odpowiadają na pytania użytkowników i wyjaśniają wątpliwości językowe.",
    src: "pwn"
  },
  {
    cat: "nauka",
    level: "start",
    q: "Czym jest Polona?",
    options: ["Biblioteką cyfrową", "Forum maturzystów", "Platformą z arkuszami CKE", "Serwisem pogodowym"],
    answer: 0,
    why: "Polona to biblioteka cyfrowa — serwis udostępnia zdigitalizowane zbiory.",
    src: "polona"
  },
  {
    cat: "nauka",
    level: "start",
    q: "Academia PAN to portal popularnonaukowy której instytucji?",
    options: ["Polskiej Akademii Nauk", "Ministerstwa Edukacji Narodowej", "Polskiej Agencji Prasowej", "Centrum Nauki Kopernik"],
    answer: 0,
    why: "Academia PAN opisuje się jako portal popularnonaukowy Polskiej Akademii Nauk — artykuły, filmy i podcasty o badaniach.",
    src: "academia"
  },
  {
    cat: "nauka",
    level: "sredni",
    q: "Który serwis naukowy wydaje Fundacja PAP?",
    options: ["Nauka w Polsce", "Academia PAN", "Ninateka", "Polona"],
    answer: 0,
    why: "W stopce serwisu Nauka w Polsce podano wydawcę: Fundacja PAP.",
    src: "naukaWPolsce"
  },
  {
    cat: "nauka",
    level: "sredni",
    q: "Co oznacza skrót NCN?",
    options: ["Narodowe Centrum Nauki", "Naczelna Komisja Naukowa", "Nauka — Czas Niezależny", "Narodowa Cytoteka Naukowa"],
    answer: 0,
    why: "NCN to Narodowe Centrum Nauki — instytucja, której stronę znajdziesz w bazie źródeł.",
    src: "ncn"
  },
  {
    cat: "nauka",
    level: "sredni",
    q: "Jak nazywa się fundacja, której strona to fnp.org.pl?",
    options: ["Fundacja na rzecz Nauki Polskiej", "Fundacja Nowoczesna Polska", "Fundacja Nauka dla Wszystkich", "Fundacja Polska Nauka"],
    answer: 0,
    why: "fnp.org.pl to strona Fundacji na rzecz Nauki Polskiej, która opisuje swoje programy wspierania naukowców.",
    src: "fnp"
  },
  {
    cat: "nauka",
    level: "trudny",
    q: "Który serwis oferuje bezpłatne kursy m.in. z matematyki, fizyki i chemii i działa jako organizacja non-profit?",
    options: ["Khan Academy", "Ninateka", "Polona", "Academia PAN"],
    answer: 0,
    why: "Khan Academy w wersji polskiej zaprasza do bezpłatnej nauki m.in. matematyki, fizyki i chemii; w opisie podkreśla misję organizacji non-profit.",
    src: "khan"
  },
  {
    cat: "zrodla",
    level: "start",
    q: "Co oznacza skrót ZPE w kontekście materiałów Ministerstwa Edukacji?",
    options: ["Zintegrowaną Platformę Edukacyjną", "Zestaw Podręczników Egzaminacyjnych", "Zewnętrzny Program Edukacyjny", "Zbiór Pytania Egzaminacyjne"],
    answer: 0,
    why: "ZPE to Zintegrowana Platforma Edukacyjna — bezpłatne e-materiały zgodne z podstawą programową.",
    src: "zpe"
  },
  {
    cat: "zrodla",
    level: "start",
    q: "Gdzie CKE udostępnia arkusze egzaminu maturalnego?",
    options: [
      "W serwisie egzaminy.gov.pl, w sekcji materiałów egzaminacyjnych",
      "Wyłącznie w szkołach, w wersji papierowej",
      "Tylko na forum matematycznym",
      "W bibliotece cyfrowej Polona"
    ],
    answer: 0,
    why: "CKE prowadzi wyszukiwarkę arkuszy według rocznika, przedmiotu i poziomu w serwisie egzaminy.gov.pl; informatory są też na cke.gov.pl.",
    src: "ckeArkusze"
  },
  {
    cat: "zrodla",
    level: "sredni",
    q: "Który ośrodek prowadzi bazę bezpłatnych publikacji dla nauczycieli i szkół?",
    options: ["Ośrodek Rozwoju Edukacji (ORE)", "Narodowe Centrum Nauki", "Centrum Nauki Kopernik", "Polska Agencja Prasowa"],
    answer: 0,
    why: "ORE udostępnia publikacje — poradniki, scenariusze, materiały — z których można korzystać bezpłatnie na warunkach wolnej licencji.",
    src: "ore"
  },
  {
    cat: "zrodla",
    level: "sredni",
    q: "Gdzie znajdziesz informatory maturalne CKE dla poszczególnych przedmiotów?",
    options: [
      "Na stronie cke.gov.pl w sekcji Informatory",
      "Tylko w BIP ministerstwa",
      "Na stronie Polony",
      "Na forum Gazeta.pl"
    ],
    answer: 0,
    why: "CKE publikuje informatory dla przedmiotów i poziomów na cke.gov.pl; część ogólna informatora opisuje zasady egzaminu.",
    src: "ckeInformatory"
  }
];

const FACTS = [
  {
    tag: "matura",
    title: "Cztery pisemne i dwa ustne",
    text: "W 2027 r. obowiązkowe są dwa egzaminy ustne (język polski i język obcy nowożytny) oraz cztery pisemne — w tym jeden przedmiot dodatkowy na poziomie rozszerzonym.",
    src: "ckeEgzamin"
  },
  {
    tag: "matura",
    title: "Próg 30% i jeden przedmiot dodatkowy",
    text: "Świadectwo dojrzałości wymaga co najmniej 30% z każdego przedmiotu obowiązkowego oraz przystąpienia do egzaminu z jednego przedmiotu dodatkowego.",
    src: "ckeEgzamin"
  },
  {
    tag: "matura",
    title: "Informatory na 2028 r. i kolejne lata",
    text: "CKE wskazuje, że w 2028 r. i w kolejnych latach obowiązują informatory o egzaminie maturalnym od roku szkolnego 2024/2025. To one opisują wymagania i przykładowe zadania.",
    src: "ckeEgzamin"
  },
  {
    tag: "matura",
    title: "Nowa formuła: informatory do 1 września 2029",
    text: "Z odpowiedzi na interpelację wynika, że koncepcja egzaminu maturalnego ma być gotowa do końca III kwartału 2028 r., a informatory z przykładowymi zadaniami mają zostać ogłoszone do 1 września 2029 r. To plan — szczegóły mogą się zmienić.",
    src: "sejm"
  },
  {
    tag: "nauka",
    title: "„Peleryna-niewidka” dla fal wodnych",
    text: "Nauka w Polsce opisała pomysł polskich naukowców: odpowiednio zaprojektowane wnęki w ścianach kanału sprawiają, że fale wodne przechodzą przez obszar z przeszkodą niemal bez odbić, a średnia siła działająca na przeszkodę wyraźnie maleje.",
    src: "naukaWPolsce"
  },
  {
    tag: "nauka",
    title: "Kopernik to nie muzeum",
    text: "Centrum Nauki Kopernik zaprasza do eksperymentowania: poza wystawami działają tam Planetarium, Teatr Robotyczny i Teatr Wysokich Napięć.",
    src: "kopernik"
  },
  {
    tag: "nauka",
    title: "Badania PAN po ludzku",
    text: "Academia PAN to portal popularnonaukowy Polskiej Akademii Nauk — artykuły, filmy i podcasty o badaniach. Dobry przystanek, jeśli lubisz ciekawostki naukowe z przypisami.",
    src: "academia"
  },
  {
    tag: "jezyki",
    title: "Angielski od 1943 roku",
    text: "BBC Learning English uczy języka od 1943 r. — na stronie widnieje hasło „Inspiring language learning since 1943”. Materiały są uporządkowane według poziomów.",
    src: "bbc"
  },
  {
    tag: "jezyki",
    title: "Niemiecki bezpłatnie, od A1 w górę",
    text: "Goethe-Institut udostępnia bezpłatne ćwiczenia, gry, filmy i aplikacje do nauki niemieckiego — także materiały dla uczących się w Polsce.",
    src: "goethe"
  },
  {
    tag: "jezyki",
    title: "Poradnia, która odpowiada na pytania",
    text: "W Poradni Językowej PWN eksperci odpowiadają na pytania użytkowników i wyjaśniają wątpliwości językowe. Można tam sprawdzić własną intuicję językową.",
    src: "pwn"
  }
];

const RESOURCES = [
  {
    cat: "egzamin",
    kind: "oficjalne",
    name: "CKE — Informatory maturalne",
    url: SOURCES.ckeInformatory.url,
    desc: "Wymagania i przykładowe zadania dla przedmiotów i poziomów. Od 2025 r. zadania sprawdzają podstawę programową z 2024 r."
  },
  {
    cat: "egzamin",
    kind: "oficjalne",
    name: "CKE — arkusze i materiały egzaminacyjne",
    url: SOURCES.ckeArkusze.url,
    desc: "Wyszukiwarka arkuszy według rocznika, przedmiotu i poziomu."
  },
  {
    cat: "egzamin",
    kind: "oficjalne",
    name: "CKE — o egzaminie maturalnym (Formuła 2023)",
    url: SOURCES.ckeEgzamin.url,
    desc: "Struktura egzaminu, warunki zdania, terminy 2027, podstawa programowa."
  },
  {
    cat: "egzamin",
    kind: "oficjalne",
    name: "BIP CKE — harmonogram i komunikaty 2026/2027",
    url: SOURCES.ckeBip.url,
    desc: "Komunikaty dyrektora CKE, informacje o organizacji egzaminu, formularze dla zdających."
  },
  {
    cat: "egzamin",
    kind: "oficjalne",
    name: "Ministerstwo Edukacji Narodowej",
    url: "https://www.gov.pl/web/edukacja",
    desc: "Komunikaty resortu i informacje systemowe."
  },
  {
    cat: "egzamin",
    kind: "oficjalne",
    name: "Instytut Badań Edukacyjnych (IBE PIB)",
    url: "https://www.ibe.edu.pl/",
    desc: "Badania o edukacji, raporty i materiały."
  },
  {
    cat: "materialy",
    kind: "darmowe",
    name: "Zintegrowana Platforma Edukacyjna (ZPE)",
    url: SOURCES.zpe.url,
    desc: "E-materiały zgodne z podstawą programową, bezpłatne."
  },
  {
    cat: "materialy",
    kind: "darmowe",
    name: "Ośrodek Rozwoju Edukacji — publikacje",
    url: SOURCES.ore.url,
    desc: "Poradniki, scenariusze i publikacje ORE, dostępne bezpłatnie."
  },
  {
    cat: "materialy",
    kind: "darmowe",
    name: "Khan Academy — wersja polska",
    url: SOURCES.khan.url,
    desc: "Bezpłatne kursy i ćwiczenia, m.in. matematyka, fizyka, chemia."
  },
  {
    cat: "materialy",
    kind: "darmowe",
    name: "Wolne Lektury",
    url: SOURCES.lektury.url,
    desc: "Teksty literackie online, m.in. powieści i opowiadania."
  },
  {
    cat: "materialy",
    kind: "biblioteka",
    name: "Polona",
    url: SOURCES.polona.url,
    desc: "Biblioteka cyfrowa — zdigitalizowane zbiory."
  },
  {
    cat: "materialy",
    kind: "media",
    name: "Ninateka",
    url: SOURCES.ninateka.url,
    desc: "Filmy, spektakle, koncerty i audycje online."
  },
  {
    cat: "nauka",
    kind: "media",
    name: "Nauka w Polsce",
    url: SOURCES.naukaWPolsce.url,
    desc: "Serwis o polskiej nauce, wydawany przez Fundację PAP."
  },
  {
    cat: "nauka",
    kind: "media",
    name: "Academia PAN",
    url: SOURCES.academia.url,
    desc: "Portal popularnonaukowy Polskiej Akademii Nauk."
  },
  {
    cat: "nauka",
    kind: "instytucja",
    name: "Centrum Nauki Kopernik",
    url: "https://www.kopernik.org.pl/",
    desc: "Wystawy, Planetarium, pokazy i warsztaty."
  },
  {
    cat: "nauka",
    kind: "instytucja",
    name: "Narodowe Centrum Nauki",
    url: SOURCES.ncn.url,
    desc: "Strona instytucji i przykłady projektów badawczych."
  },
  {
    cat: "nauka",
    kind: "instytucja",
    name: "Fundacja na rzecz Nauki Polskiej",
    url: SOURCES.fnp.url,
    desc: "Programy wspierania naukowców i informacje o fundacji."
  },
  {
    cat: "nauka",
    kind: "fundacja",
    name: "Nauka To Lubię",
    url: SOURCES.naukaToLubie.url,
    desc: "Serwis popularnonaukowy fundacji; treści autorskie, nieurzędowe."
  },
  {
    cat: "jezyki",
    kind: "darmowe",
    name: "British Council — LearnEnglish",
    url: "https://learnenglish.britishcouncil.org/",
    desc: "Materiały do angielskiego według poziomów CEFR; bezpłatne."
  },
  {
    cat: "jezyki",
    kind: "darmowe",
    name: "BBC Learning English",
    url: SOURCES.bbc.url,
    desc: "Kursy, nagrania i ćwiczenia do nauki angielskiego."
  },
  {
    cat: "jezyki",
    kind: "darmowe",
    name: "Goethe-Institut — ćwicz niemiecki bezpłatnie",
    url: SOURCES.goethe.url,
    desc: "Bezpłatne ćwiczenia, gry i aplikacje do niemieckiego."
  },
  {
    cat: "jezyki",
    kind: "poradnia",
    name: "Poradnia Językowa PWN",
    url: SOURCES.pwn.url,
    desc: "Bezpłatna poradnia: odpowiedzi ekspertów na pytania językowe."
  },
  {
    cat: "spolecznosc",
    kind: "forum",
    name: "Forum matematyczne math.edu.pl",
    url: "https://www.math.edu.pl/forum/",
    desc: "Forum zadaniowe i dyskusyjne, m.in. dział „szkoła ponadpodstawowa”."
  },
  {
    cat: "spolecznosc",
    kind: "forum",
    name: "Matematyka.pl",
    url: "https://matematyka.pl/",
    desc: "Duże forum matematyczne. Przeglądanie treści wymaga zalogowania się."
  },
  {
    cat: "spolecznosc",
    kind: "forum",
    name: "Forum Szkoły Maturzystów",
    url: "https://forum.szkolamaturzystow.pl/",
    desc: "Forum z działami m.in. matematyka podstawowa i rozszerzona, fizyka."
  },
  {
    cat: "spolecznosc",
    kind: "forum",
    name: "Forum Gazeta.pl — Matematyka",
    url: "https://forum.gazeta.pl/forum/f,422,Matematyka.html",
    desc: "Wątek matematyczny w serwisie forumowym Gazeta.pl."
  },
  {
    cat: "spolecznosc",
    kind: "spolecznosc",
    name: "Reddit r/Polska",
    url: "https://www.reddit.com/r/Polska/",
    desc: "Dyskusje użytkowników, także wątki maturalne. Treści nie są weryfikowane."
  }
];
