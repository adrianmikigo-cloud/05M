export type CategoryId = 'koncerty' | 'teatr' | 'rodziny' | 'edukacja' | 'inne';

export interface EventItem {
  id: string;
  title: string;
  /** Data wydarzenia w formacie YYYY-MM-DD */
  date: string;
  /** Godzina rozpoczęcia w formacie HH:MM (24h) */
  time: string;
  city: string;
  venue: string;
  category: CategoryId;
  description: string;
  price?: string;
  free?: boolean;
  note?: string;
  /** Ścieżka do zdjęcia wydarzenia w `public/` (opcjonalna) */
  image?: string;
  /** Strona organizatora / źródło informacji */
  sourceUrl: string;
}

export interface CategoryMeta {
  id: CategoryId;
  label: string;
  glyph: string;
  p1: string;
  p2: string;
}

export const categories: CategoryMeta[] = [
  { id: 'koncerty', label: 'Koncerty', glyph: '♪', p1: '#ffb454', p2: '#ff6b6b' },
  { id: 'teatr', label: 'Teatr', glyph: '✦', p1: '#a78bfa', p2: '#f472b6' },
  { id: 'rodziny', label: 'Imprezy rodzinne', glyph: '✧', p1: '#5eead4', p2: '#60a5fa' },
  { id: 'edukacja', label: 'Edukacja', glyph: '❖', p1: '#34d399', p2: '#a3e635' },
  { id: 'inne', label: 'Specjalne', glyph: '✺', p1: '#e8e6e3', p2: '#fcd34d' },
];

export function categoryMeta(id: CategoryId): CategoryMeta {
  return categories.find((c) => c.id === id) ?? categories[categories.length - 1];
}

export const events: EventItem[] = [
  {
    id: 'pubquiz-w-swieciu-2026',
    title: 'PubQuiz w Świeciu – Edycja Grudniowa 2026',
    date: '2026-12-15',
    time: '19:00',
    city: 'Świecie',
    venue: 'Świecie – rozgrywka drużynowa',
    category: 'edukacja',
    description:
      'Drużynowy turniej wiedzy ogólnej, muzycznej i filmowej. Nagrody dla mieszkańców Świecia i okolic.',
    sourceUrl: 'https://kociewie24.eu/wydarzenie/pubquiz-w-swieciu-grudzien-2026/',
    image: 'photos/events/pubquiz-w-swieciu-grudzien-2026.jpg',
  },
  {
    id: 'kacper-rucinski-starogard-2026',
    title: 'Kacper Ruciński – „Szósty raz ci mówię”',
    date: '2026-12-16',
    time: '19:00',
    city: 'Starogard Gdański',
    venue: 'Sala „Sokół”',
    category: 'teatr',
    description:
      'Jeden z pionierów polskiego stand-upu powraca na Pomorze z premierowym programem.',
    sourceUrl: 'https://kociewie24.eu/wydarzenie/kacper-rucinski-szosty-raz-ci-mowie-nowy-program-stand-up-w-starogardzie-gdanskim/',
    image: 'photos/events/kacper-rucinski-plakat.jpg',
  },
  {
    id: 'delulu-tczew-2026',
    title: '„Delulu” – spektakl Teatru Naturalnie',
    date: '2026-12-17',
    time: '19:00',
    city: 'Tczew',
    venue: 'Centrum Kultury i Sztuki w Tczewie',
    category: 'teatr',
    description:
      'Współczesny spektakl o iluzjach, relacjach i świecie cyfrowych wyobrażeń.',
    sourceUrl: 'https://kociewie24.eu/wydarzenie/delulu-spektakl-teatru-naturalnie-w-tczewie/',
    image: 'photos/events/tczew-most-kociewie.jpg',
  },
  {
    id: 'star-wars-x-wing-swiecie-2026',
    title: 'Star Wars X-wing – gra figurkowo-planszowa',
    date: '2026-12-19',
    time: '10:00',
    city: 'Świecie',
    venue: 'Izba Regionalna Ziemi Świeckiej',
    category: 'rodziny',
    description: 'Spotkanie przy grze Star Wars X-wing — także dla początkujących.',
    note: 'Obowiązują zapisy',
    sourceUrl: 'https://ckswiecie.eu/wydarzenia/kalendarz/details/2026-12-19/855-star-wars-x-wing-gra-figurko-planszowa',
    image: 'photos/events/zamek-swiecie-kociewie.jpg',
  },
  {
    id: 'staszek-z-gor-tczew-2026',
    title: 'Staszek z Gór – „Góralski Wieczór Kolęd”',
    date: '2026-12-19',
    time: '18:00',
    city: 'Tczew',
    venue: 'Centrum Kultury i Sztuki w Tczewie',
    category: 'koncerty',
    description:
      'Żywiołowy koncert kolęd i pastorałek w góralskiej oprawie z udziałem Staszka Karpiela-Bułeckiego.',
    sourceUrl: 'https://kociewie24.eu/wydarzenie/staszek-z-gor-goralski-wieczor-koled-w-tczewie/',
    image: 'photos/events/staszek-z-gor-goralski-wieczor-koled-w-tczewie-2026.jpg',
  },
  {
    id: 'wigilia-tczewian-2026',
    title: 'Wigilijne Spotkanie Tczewian',
    date: '2026-12-19',
    time: '15:30',
    city: 'Tczew',
    venue: 'Park za Centrum Kultury i Sztuki',
    category: 'rodziny',
    description: 'Spotkanie świąteczne z kolędowaniem i atrakcjami dla mieszkańców.',
    free: true,
    sourceUrl: 'https://kociewie24.eu/wydarzenie/wigilijne-spotkanie-tczewian-2026/',
    image: 'photos/events/tczew-most-kociewie.jpg',
  },
  {
    id: 'opowiesc-wigilijna-tczew-2026',
    title: '„Opowieść Wigilijna” – PFKS Sopot',
    date: '2026-12-20',
    time: '17:00',
    city: 'Tczew',
    venue: 'Sala widowiskowa Centrum Kultury i Sztuki',
    category: 'koncerty',
    description:
      'Świąteczny koncert symfoniczno-kameralny w wykonaniu Polskiej Filharmonii Kameralnej Sopot.',
    sourceUrl: 'https://kociewie24.eu/wydarzenie/opowiesc-wigilijna-koncert-polskiej-filharmonii-w-ckis-tczewie/',
    image: 'photos/events/tczew-most-kociewie.jpg',
  },
  {
    id: 'gwiezdne-wojny-swiecie-2026',
    title: 'Niedziela w klimacie Gwiezdnych Wojen',
    date: '2026-12-20',
    time: '10:00',
    city: 'Świecie',
    venue: 'Izba Regionalna Ziemi Świeckiej',
    category: 'rodziny',
    description: 'Gry planszowe, klocki LEGO i puzzle — wspólna niedzielna rozrywka.',
    free: true,
    sourceUrl: 'https://ckswiecie.eu/wydarzenia/kalendarz/details/2026-12-20/856-niedzielna-w-klimacie-gwiezdnych-wojen-gry-planszowe-i-klocki-lego-1',
    image: 'photos/events/zamek-swiecie-kociewie.jpg',
  },
  {
    id: 'mikolaj-swiecie-2026',
    title: 'Od biskupa do Coca-Coli – historia Świętego Mikołaja',
    date: '2026-12-20',
    time: '15:00',
    city: 'Świecie',
    venue: 'Izba Regionalna Ziemi Świeckiej',
    category: 'edukacja',
    description: 'Wykład o historii i przemianach wizerunku Świętego Mikołaja.',
    free: true,
    sourceUrl: 'https://ckswiecie.eu/wydarzenia/kalendarz/details/2026-12-20/854-niedzielne-wyklady-dla-milosnikow-historii-i-nie-tylko-od-biskupa-do-coca-coli-historia-swietego-mikolaja',
    image: 'photos/events/zamek-swiecie-kociewie.jpg',
  },
  {
    id: 'koncert-czarna-woda-2026',
    title: 'Koncert Świąteczny w Czarnej Wodzie',
    date: '2026-12-27',
    time: '17:00',
    city: 'Czarna Woda',
    venue: 'Czarna Woda',
    category: 'koncerty',
    description:
      'Poświąteczny wieczór kolęd, pastorałek i muzyki bożonarodzeniowej dla mieszkańców gminy.',
    sourceUrl: 'https://czarna-woda.pl/wydarzenia/9850/koncert-swiateczny-27-grudnia-2026od-1700-do-1900',
    image: 'photos/events/czarna-woda-splyw-wda.jpg',
  },
  {
    id: 'san-remo-tczew-2026',
    title: 'Koncert Sylwestrowy „San Remo na bis”',
    date: '2026-12-31',
    time: '18:00',
    city: 'Tczew',
    venue: 'Sala widowiskowa CKiS',
    category: 'koncerty',
    description: 'Sylwestrowa gala największych włoskich przebojów na scenie CKiS.',
    sourceUrl: 'https://kociewie24.eu/wydarzenie/koncert-sylwestrowy-wszystkie-drogi-prowadza-do-rzymu-san-remo-na-bis-w-tczewie/',
    image: 'photos/events/tczew-most-kociewie.jpg',
  },
  {
    id: 'sylwester-kanonka-tczew-2026',
    title: 'Sylwester Miejski na Kanonce',
    date: '2026-12-31',
    time: '21:00',
    city: 'Tczew',
    venue: 'Kanonka, ul. Warsztatowa',
    category: 'rodziny',
    description: 'Sylwestrowe spotkanie z muzyką i pokazem laserów.',
    free: true,
    sourceUrl: 'https://kociewie24.eu/wydarzenie/sylwester-miejski-2026-na-kanonce-w-tczewie/',
    image: 'photos/events/tczew-most-kociewie.jpg',
  },
  {
    id: 'nowy-rok-pelplin-2027',
    title: 'Koncert Noworoczny w Pelplinie',
    date: '2027-01-03',
    time: '17:00',
    city: 'Pelplin',
    venue: 'Miejski Ośrodek Kultury',
    category: 'koncerty',
    description: 'Widowisko muzyczne z przebojami operetkowymi.',
    sourceUrl: 'https://kociewie24.eu/wydarzenie/koncert-noworoczny-w-pelplinie-2027/',
    image: 'photos/events/pelplin-jarmark-cysterski.jpg',
  },
  {
    id: 'orszak-trzech-kroli-pelplin-2027',
    title: 'Orszak Trzech Króli 2027',
    date: '2027-01-06',
    time: '',
    city: 'Pelplin',
    venue: 'Ulice Pelplina i Bazylika Katedralna',
    category: 'inne',
    description: 'Barwny uliczny korowód jasełkowy przechodzący historycznym centrum Pelplina.',
    free: true,
    sourceUrl: 'https://mok.pelplin.pl/',
    image: 'photos/events/pelplin-jarmark-cysterski.jpg',
  },
  {
    id: 'kayah-tczew-2027',
    title: 'Kayah i Harcerska Orkiestra Dęta',
    date: '2027-01-08',
    time: '17:00',
    city: 'Tczew',
    venue: 'Centrum Kultury i Sztuki w Tczewie',
    category: 'koncerty',
    description:
      'Wyjątkowy noworoczny projekt muzyczny łączący charyzmatyczną wokalistkę Kayah z tczewską Harcerską Orkiestrą Dętą.',
    sourceUrl: 'https://kociewie24.eu/wydarzenie/kayah-i-harcerska-orkiestra-deta-na-scenie-ckis-w-tczewie/',
    image: 'photos/events/tczew-most-kociewie.jpg',
  },
  {
    id: 'mlodych-panow-starogard-2027',
    title: 'Kabaret Młodych Panów – „Z żartami nie ma żartów”',
    date: '2027-01-10',
    time: '17:00',
    city: 'Starogard Gdański',
    venue: 'Hala Sportowa im. Andrzeja Grubby',
    category: 'teatr',
    description: 'Jubileuszowy program Kabaretu Młodych Panów.',
    sourceUrl: 'https://biletyna.pl/kabaret/Kabaret-Mlodych-Panow/20-lecie-Z-zartami-nie-ma-zartow/Starogard-Gdanski',
    image: 'photos/events/starogard-rynek-ratusz.jpg',
  },
  {
    id: 'bal-prezydencki-starogard-2027',
    title: 'XI Dobroczynny Bal Prezydencki',
    date: '2027-01-23',
    time: '18:00',
    city: 'Starogard Gdański',
    venue: 'Sala „Sokół”',
    category: 'inne',
    description:
      'Jedenasta edycja karnawałowego balu charytatywnego pod patronatem Prezydenta Miasta Starogard Gdański.',
    sourceUrl: 'https://sck.starogard.pl/wydarzenia/x-dobroczynny-bal-prezydencki/',
    image: 'photos/events/bal-prezydencki-starogard.jpg',
  },
  {
    id: 'wosp-pelplin-2027',
    title: '35. Finał WOŚP – „Gramy razem w Pelplinie!”',
    date: '2027-01-31',
    time: '',
    city: 'Pelplin',
    venue: 'Miejski Ośrodek Kultury',
    category: 'inne',
    description: 'Koncerty, licytacje, występy artystyczne i „Światełko do Nieba”.',
    free: true,
    sourceUrl: 'https://mok.pelplin.pl/aktualnosci.xml',
    image: 'photos/events/pelplin-jarmark-cysterski.jpg',
  },
  {
    id: 'klimakterium-starogard-2027',
    title: '„Klimakterium… i już”',
    date: '2027-02-14',
    time: '15:30',
    city: 'Starogard Gdański',
    venue: 'Sala „Sokół”',
    category: 'teatr',
    description:
      'Walentynkowy pokaz kultowego musicalowo-komediowego hitu Elżbiety Jodłowskiej.',
    sourceUrl: 'https://kociewie24.eu/wydarzenie/klimakterium-i-juz-komediowy-spektakl-w-starogardzie-gdanskim/',
    image: 'photos/events/klimakterium-plakat.jpg',
  },
  {
    id: 'the-postman-gniew-2027',
    title: 'The Postman – autentyczny koncert The Beatles',
    date: '2027-03-07',
    time: '17:00',
    city: 'Gniew',
    venue: 'Zamek Gniew',
    category: 'koncerty',
    description:
      'Nieśmiertelne przeboje czwórki z Liverpoolu zagrane na oryginalnych instrumentach z lat 60. w murach zamku.',
    sourceUrl: 'https://kociewie24.eu/wydarzenie/koncert-the-postman-autentyczny-koncert-the-beatles-w-gniewie/',
    image: 'photos/events/zamek-gniew-dziedziniec.jpg',
  },
  {
    id: 'trojanowska-tczew-2027',
    title: 'Izabela Trojanowska z zespołem IT Duo',
    date: '2027-04-03',
    time: '19:00',
    city: 'Tczew',
    venue: 'Sala widowiskowa Centrum Kultury i Sztuki',
    category: 'koncerty',
    description:
      'Ikona polskiej sceny pop-rockowej w kameralnym koncercie z cyklu „Rewelacja Miesiąca”.',
    sourceUrl: 'https://kociewie24.eu/wydarzenie/izabela-trojanowska-z-zespolem-it-duo-rewelacja-miesiaca-w-tczewie/',
    image: 'photos/events/tczew-most-kociewie.jpg',
  },
  {
    id: 'smile-tczew-2027',
    title: 'Kabaret Smile – „Contra”',
    date: '2027-04-04',
    time: '16:00',
    city: 'Tczew',
    venue: 'Hala Sportowa Powiatowego Centrum Sportu',
    category: 'teatr',
    description: 'Nowy program kabaretowy „Contra”.',
    sourceUrl: 'https://biletyna.pl/kabaret/Kabaret-Smile/CONTRA/Tczew',
    image: 'photos/events/tczew-most-kociewie.jpg',
  },
  {
    id: 'mozdzer-tczew-2027',
    title: 'Leszek Możdżer Solo',
    date: '2027-04-24',
    time: '19:00',
    city: 'Tczew',
    venue: 'Sala widowiskowa CKiS',
    category: 'koncerty',
    description: 'Solowy koncert pianisty Leszka Możdżera.',
    sourceUrl: 'https://kociewie24.eu/wydarzenie/leszek-mozdzer-solo-koncert-w-tczewie/',
    image: 'photos/events/tczew-most-kociewie.jpg',
  },
  {
    id: 'wiedenski-starogard-2027',
    title: 'Koncert Wiedeński – Johann Strauss Gala',
    date: '2027-01-06',
    time: '17:00',
    city: 'Starogard Gdański',
    venue: 'Kino Sokół',
    category: 'koncerty',
    description: 'Gala walców i polek Straussa, arii operetkowych oraz przebojów musicalowych.',
    price: '90 zł',
    sourceUrl: 'https://biletyna.pl/koncert/Koncert-Wiedenski-Johann-Strauss-Gala/Starogard-Gdanski',
    image: 'photos/events/sck-koncert-noworoczny.jpg',
  },
  {
    id: 'dzentelmeni-swiecie-2027',
    title: 'Dżentelmeni Polskiej Piosenki',
    date: '2027-01-15',
    time: '19:00',
    city: 'Świecie',
    venue: 'Centrum Kultury w Świeciu',
    category: 'koncerty',
    description: 'Koncert Michała Bronka, Krzysztofa Weronieckiego i Kacpra Siekierki.',
    sourceUrl: 'https://ckswiecie.eu/wydarzenia/kalendarz/details/2027-01-15/859-dzentelmeni-polskiej-piosenki',
    image: 'photos/events/zamek-swiecie-kociewie.jpg',
  },
];

/** Zapowiedzi / nowości — karty „Najbliższe informacje”. */
export interface Announcement {
  eventId: string;
  badge: string;
  glyph: string;
  accent: [string, string];
  date: string;
  text: string;
}

export const announcements: Announcement[] = [
  {
    eventId: 'sylwester-kanonka-tczew-2026',
    badge: 'Sylwester',
    glyph: '✷',
    accent: ['#ffb454', '#ff6b6b'],
    date: '31 grudnia 2026',
    text: 'Muzyka, lasery i wspólne powitanie nowego roku na Kanonce — wstęp wolny.',
  },
  {
    eventId: 'orszak-trzech-kroli-pelplin-2027',
    badge: 'Tradycja',
    glyph: '♛',
    accent: ['#e8e6e3', '#fcd34d'],
    date: '6 stycznia 2027',
    text: 'Barwny uliczny korowód jasełkowy przez centrum Pelplina, po którym rusza świąteczna atmosfera.',
  },
  {
    eventId: 'bal-prezydencki-starogard-2027',
    badge: 'Gala',
    glyph: '♦',
    accent: ['#a78bfa', '#f472b6'],
    date: '23 stycznia 2027',
    text: 'Karnawałowa gala charytatywna pod patronatem Prezydenta Miasta Starogard Gdański.',
  },
  {
    eventId: 'wosp-pelplin-2027',
    badge: 'Charytatywne',
    glyph: '♥',
    accent: ['#ff6b6b', '#ffb454'],
    date: '31 stycznia 2027',
    text: 'Koncerty, licytacje i „Światełko do Nieba” — wspólny finał WOŚP w Pelplinie.',
  },
];
