export const services = [
  {
    number: '01',
    category: 'Gehölzpflege',
    title: 'Gehölzpflege & Rodungsarbeiten',
    copy: 'Hecken- und Knickschnitt, Auslichten, Baumfällungen und Rodungen. Auch Leitungs-, Straßen- und Bahntrassen werden fachgerecht freigestellt. Schnittgut kann vor Ort gehäckselt oder energetisch verwertet werden.',
    image: '/images/services/tree-care.jpg',
    alt: 'Baumarbeiten an einem gesperrten Waldweg mit einem Spezialfahrzeug und Greifarm',
  },
  {
    number: '02',
    category: 'Forstwirtschaft',
    title: 'Forstwirtschaft & Energieholz',
    copy: 'Energieholzgewinnung, Rückegassen und Forstwegebau gehören ebenso dazu wie Holzrückung, Verkehrssicherung, Pflanzflächenvorbereitung, Forstmulchen und Wurzelstockarbeiten.',
    image: '/images/services/forestry.jpg',
    alt: 'Forstmaschine arbeitet zwischen Bäumen an einer Holzfläche',
  },
  {
    number: '03',
    category: 'Biomasse & Logistik',
    title: 'Biomasseaufbereitung & Logistik',
    copy: 'Der selbstfahrende Albach-Holzhäcksler zerkleinert Holz bis 100 cm Durchmesser und sperriges Strauchwerk. Eigene Lkw, Schubboden, Alumulden und Schlepper mit Häckselwagen ergänzen die Logistik.',
    image: '/images/services/biomass.jpg',
    alt: 'Bagger beschickt einen großen Haufen Holzhackschnitzel auf einer Betriebsfläche',
  },
  {
    number: '04',
    category: 'Landschaftspflege',
    title: 'Landschaftspflege & Renaturierung',
    copy: 'Pflege hochsensibler Biotope, Moore und Heidelandschaften: von Entkusselung, Mahd und dauerhafter Unterhaltung bis zur Wiedervernässung trockengelegter Flächen.',
    image: '/images/services/landscape-care.jpg',
    alt: 'Kompakter Bagger pflegt eine offene Landschaftsfläche am Gehölzrand',
  },
  {
    number: '05',
    category: 'Gewässerpflege',
    title: 'Naturnahe Gewässerunterhaltung',
    copy: 'Grabenreinigung, Entkrautung und Entschlammung von Teichen. Dazu kommen Furten, Totholzeinbau als Lebensraum, Gehölzentnahme an Gräben und ökologische Ausgleichsmaßnahmen.',
    image: '/images/services/water-maintenance.jpg',
    alt: 'Gepflegter Grabenverlauf zwischen Böschung und Waldstück',
  },
  {
    number: '06',
    category: 'Landschafts- & Wegebau',
    title: 'Landschafts-, Kultur- & Wegebau',
    copy: 'Wege- und Wasserbau sowie klassischer Landschafts- und Kulturbau. Wo bauliche Eingriffe nötig sind, sollen sie möglichst umwelt- und amphibienfreundlich erfolgen.',
    image: '/images/services/landscape-construction.jpg',
    alt: 'Bagger und Baumaschinen arbeiten an einem Weg im Wald',
  },
];

export const galleryItems = [
  {
    title: 'Holzernte und Rückung',
    label: 'FORSTWIRTSCHAFT',
    category: 'wald',
    image: '/images/projects/forest-residues.jpg',
    alt: 'Baum- und Strauchschnitt liegt an einer Rückegasse im Wald, eine Forstmaschine steht daneben',
  },
  {
    title: 'Holzumschlag aus der Luft',
    label: 'ENERGIEHOLZ',
    category: 'wald',
    image: '/images/projects/log-yard.jpg',
    alt: 'Luftaufnahme einer Holzlagerfläche mit Maschinen und aufgestapelten Stämmen',
  },
  {
    title: 'Gehölzpflege entlang einer Straße',
    label: 'GEHÖLZPFLEGE',
    category: 'wald',
    image: '/images/projects/roadside-care.jpg',
    alt: 'Spezialfahrzeug mit Greifarm arbeitet an einem Baum neben einer Straße',
  },
  {
    title: 'Transport und Umschlag',
    label: 'LOGISTIK',
    category: 'biomasse',
    image: '/images/projects/logistics-unloading.jpg',
    alt: 'Lkw kippt Schüttgut auf einer befestigten Betriebsfläche ab',
  },
  {
    title: 'Aufbereitung von Biomasse',
    label: 'BIOMASSE',
    category: 'biomasse',
    image: '/images/projects/biomass-processing.jpg',
    alt: 'Radlader bewegt aufbereitetes Material auf einer Lagerfläche',
  },
  {
    title: 'Grünlandbewirtschaftung',
    label: 'LANDWIRTSCHAFT',
    category: 'landschaft',
    image: '/images/projects/field-maintenance.jpg',
    alt: 'Landwirtschaftliche Maschine arbeitet auf einer weitläufigen Grünfläche',
  },
  {
    title: 'Wegebau im Wald',
    label: 'WEGEBAU',
    category: 'landschaft',
    image: '/images/projects/forest-road.jpg',
    alt: 'Baumaschinen gestalten einen Weg zwischen hohen Bäumen',
  },
  {
    title: 'Grabenunterhaltung',
    label: 'GEWÄSSER',
    category: 'wasser',
    image: '/images/projects/ditch-maintenance.jpg',
    alt: 'Graben und Böschung nach Pflegearbeiten in einer bewaldeten Landschaft',
  },
];

export const caseStudies = [
  {
    id: 'roadside-care',
    number: '01',
    category: 'GEHÖLZPFLEGE / STRASSENRAND',
    title: 'Freistellung, die man sehen kann.',
    summary: 'Ein Vorher-Nachher-Bildpaar aus der Gehölzpflege.',
    before: '/images/comparisons/tree-care-before.jpg',
    after: '/images/comparisons/tree-care-after.jpg',
    beforeAlt: 'Dicht bewachsene Böschung vor der Gehölzpflege entlang einer Straße und eines Gehwegs',
    afterAlt: 'Freigestellte Böschung nach der Gehölzpflege, neben Straße und Gehweg',
    mediaCaption: 'Gehölzpflege an einer Straßenböschung',
    facts: [
      { label: 'Ausgangslage', detail: 'Dicht bewachsene Böschung neben Straße und Gehweg.' },
      { label: 'Maßnahme', detail: 'Gehölze auslichten und die Fläche freistellen. Anfallendes Schnittgut kann je nach Auftrag vor Ort gehäckselt oder energetisch verwertet werden.' },
      { label: 'Ergebnis', detail: 'Die Nachher-Aufnahme zeigt die freigestellte Böschung.' },
    ],
  },
  {
    id: 'biomass-processing',
    number: '02',
    category: 'BIOMASSE / AUFBEREITUNG & LOGISTIK',
    title: 'Vom Holz zur Biomasse.',
    summary: 'Das Foto zeigt Materialumschlag an der Aufbereitung.',
    image: '/images/projects/biomass-processing.jpg',
    imageAlt: 'Radlader bewegt aufbereitetes Material auf einer Lagerfläche',
    imageWidth: 1030,
    imageHeight: 579,
    mediaCaption: 'Aufbereitung und Materialumschlag',
    facts: [
      { label: 'Ausgangslage', detail: 'Frischholz, Grüngut und sperriges Strauchwerk für die weitere Nutzung aufbereiten.' },
      { label: 'Maßnahme', detail: 'Der selbstfahrende Albach-Holzhäcksler zerkleinert Holz und Strauchwerk; eigene Lkw und Schubboden ergänzen die Logistik.' },
      { label: 'Ergebnis', detail: 'Als Hackschnitzel kann das aufbereitete Material energetisch genutzt werden.' },
    ],
  },
  {
    id: 'ditch-maintenance',
    number: '03',
    category: 'GEWÄSSER / UNTERHALTUNG',
    title: 'Wasserabfluss und Ufer im Blick.',
    summary: 'Ein Einblick in die Pflege eines Grabenabschnitts.',
    image: '/images/projects/ditch-maintenance.jpg',
    imageAlt: 'Graben und Böschung nach Pflegearbeiten in einer bewaldeten Landschaft',
    imageWidth: 1030,
    imageHeight: 769,
    mediaCaption: 'Grabenunterhaltung im bewaldeten Umfeld',
    facts: [
      { label: 'Ausgangslage', detail: 'Bei der Gewässerunterhaltung zählen Wasserabfluss, Ufererhalt und ökologische Funktion.' },
      { label: 'Maßnahme', detail: 'Zum Leistungsbild gehören Grabenreinigung, Entkrautung und Entschlammung; je nach Aufgabe auch Gehölzentnahme oder Totholzeinbau.' },
      { label: 'Ergebnis', detail: 'Ziel ist ein ordnungsgemäßer Wasserabfluss bei Erhalt und Förderung der ökologischen Funktion.' },
    ],
  },
];

export const certifications = [
  { name: 'SURE', detail: 'Nachhaltigkeit land- und forstwirtschaftlicher Biomasse' },
  { name: 'RAL', detail: 'Gütezeichen Wald- und Landschaftspflege' },
  { name: 'PQ-Bau', detail: 'Präqualifizierung Bau' },
  { name: 'DB AG', detail: 'Präqualifizierung Deutsche Bahn' },
  { name: 'MVAS 99 · RSA 21', detail: 'Verkehrssicherung innerorts, außerorts und auf Autobahnen' },
  { name: 'EU-Gemeinschaftslizenz', detail: 'Lizenzierter Güterkraftverkehr in der EU' },
  { name: 'AS-Baum I + II', detail: 'Qualifikation für Arbeiten an Bäumen' },
  { name: 'SKT A + B', detail: 'Seilklettertechnik' },
  { name: '§ 53 KrWG', detail: 'Kreislaufwirtschaftsgesetz' },
];

export const jobProfiles = [
  {
    title: 'Maschinist (m/w/d)',
    detail: 'Bagger, Radlader, Schlepper, Hacker, Rückezug und Lkw; Maschinen führen, pflegen und warten.',
  },
  {
    title: 'Werkstattmitarbeiter (m/w/d)',
    detail: 'Schlosser:in, Mechaniker:in oder Werkstattleitung – Reparatur, Wartung und Instandhaltung des Fuhrparks.',
  },
  {
    title: 'Ausbildung Land- und Baumaschinenmechatroniker (m/w/d)',
    detail: 'Ausbildung in einem vielseitigen Umfeld mit moderner Land- und Baumaschinentechnik.',
  },
  {
    title: 'Teilzeitjobs (m/w/d)',
    detail: 'Flexible Mitarbeit – auch für Schüler:innen, Studierende und Rentner:innen.',
  },
];

export const benefits = [
  'Überdurchschnittliche Bezahlung',
  'Arbeitstage von Montag bis Freitag; Fahrzeiten und Überstunden werden vergütet',
  'Projektbezogene Gewinnbeteiligung',
  'Moderne Maschinen und individuelle Förderung',
  'Unbefristeter Arbeitsplatz, vermögenswirksame Leistungen und betriebliche Altersvorsorge',
  'Abwechslungsreiche Aufgaben im familiären Team',
];

export const requirements = [
  'Motivation, Freundlichkeit und gute Deutschkenntnisse',
  'Führerscheinklasse B und T; BE, C oder CE gern gesehen',
  'Interesse an Technik sowie handwerkliches Geschick',
  'Erfahrung in Maschinenpflege, Wartung oder kleineren Reparaturen ist willkommen',
  'Körperliche Fitness und Verbundenheit zur Natur',
];
