import React, { useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import './style.css';

const layouts = [
  ['01', 'THE GRID', 'EDITORIAL / SPLIT'], ['02', 'WIDE LOAD', 'FULL BLEED / CINEMA'],
  ['03', 'WAYPOINTS', 'MAP / MODULAR'], ['04', 'SIGNAL RED', 'BOLD / GRAPHIC'],
  ['05', 'FIRST LIGHT', 'SOFT / OPEN'], ['06', 'HARD GOODS', 'CARDS / STACKED'],
  ['07', 'NIGHT SHIFT', 'DARK / INDUSTRIAL'], ['08', 'CITY CUT', 'PHOTO / ASYMMETRIC'],
  ['09', 'FAST LANE', 'HIGH CONTRAST / SPEED'], ['10', 'QUIET ROUTE', 'MINIMAL / TYPE'],
  ['11', 'LOAD SHEET', 'PAPER / INDEX'], ['12', 'CREW FIRST', 'PEOPLE / PARTNERSHIP'],
];
const themes = [['oxide', 'OXIDE / BONE'], ['night', 'NIGHT / SIGNAL'], ['sand', 'SAND / FOREST']];
const accents = [['orange', '#f36a3d'], ['acid', '#c6ed49'], ['blue', '#6b9af5'], ['white', '#f4f0e5']];
const initialSections = { routes: true, trace: true, steps: true, note: true };
const sampleRoutes = [['DE', 'Niemcy', '48 h'], ['PL', 'Polska', '24 h'], ['CZ', 'Czechy', '36 h'], ['NL', 'Holandia', '48 h']];
const services = [
  ['01', 'TRANSPORT DROGOWY', 'FTL I LTL', 'OD PEŁNEGO ZESTAWU PO DOBRZE ZAPLANOWANĄ PARTIĘ.'],
  ['02', 'DOSTAWY MIEJSKIE', 'OSTATNIA MILA', 'MIEJSKI ODCINEK DOPASOWANY DO OKNA DOSTAWY.'],
  ['03', 'CROSS-DOCK', 'PRZEŁADUNEK', 'MNIEJ POSTOJÓW, CZYTELNIEJSZA ZMIANA KIERUNKU.'],
  ['04', 'MAGAZYNOWANIE', 'KRÓTKI POSTÓJ', 'ELASTYCZNA PRZESTRZEŃ MIĘDZY KOLEJNYMI ETAPAMI.'],
];
const faq = [
  ['CZY RUDDER 07 TO PRAWDZIWA FIRMA?', 'NIE. RUDDER 07 TO FIKCYJNA MARKA STWORZONA NA POTRZEBY DEMONSTRACYJNEJ KONCEPCJI.'],
  ['CZY MOGĘ ŚLEDZIĆ PRAWDZIWY ŁADUNEK?', 'NIE. NUMERY GH-0701 I GH-0702 POKAZUJĄ WYŁĄCZNIE PRZYKŁADOWY WIDOK, BEZ POŁĄCZENIA Z FLOTĄ.'],
  ['CO ZROBI FORMULARZ WYCENY?', 'OTWORZY SZKIC WIADOMOŚCI W PROGRAMIE POCZTOWYM. NIE WYSYŁA ŻADNYCH DANYCH DO SERWERA.'],
];
const readPrefs = () => {
  try {
    const saved = JSON.parse(localStorage.getItem('rudder07-preferences') || '{}');
    return {
      layout: layouts.some(([id]) => id === saved.layout) ? saved.layout : '01',
      theme: themes.some(([id]) => id === saved.theme) ? saved.theme : 'oxide',
      accent: accents.some(([id]) => id === saved.accent) ? saved.accent : 'orange',
      motion: saved.motion !== false,
      sections: { ...initialSections, ...(saved.sections || {}) },
    };
  } catch { return { layout: '01', theme: 'oxide', accent: 'orange', motion: true, sections: initialSections }; }
};
const picture = `${import.meta.env.BASE_URL}images/urban-haul.jpg`;

function Arrow({ diagonal = false }) {
  return <svg className={diagonal ? 'arrow diagonal' : 'arrow'} viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12h15M13 5l7 7-7 7" /></svg>;
}
function Mark() { return <span className="brand-mark" aria-hidden="true"><i /><i /><i /></span>; }
function App() {
  const saved = readPrefs();
  const [layout, setLayout] = useState(saved.layout);
  const [theme, setTheme] = useState(saved.theme);
  const [accent, setAccent] = useState(saved.accent);
  const [motion, setMotion] = useState(saved.motion);
  const [sections, setSections] = useState(saved.sections);
  const [drawer, setDrawer] = useState(() => window.innerWidth > 1120);
  const [trackCode, setTrackCode] = useState('');
  const [trackResult, setTrackResult] = useState(null);
  const [form, setForm] = useState({ from: '', to: '', cargo: '', email: '' });
  const [notice, setNotice] = useState('');
  const current = layouts.find(([id]) => id === layout) || layouts[0];

  useEffect(() => {
    try { localStorage.setItem('rudder07-preferences', JSON.stringify({ layout, theme, accent, motion, sections })); }
    catch { /* Preferences are optional; the controls still work for this session. */ }
  }, [layout, theme, accent, motion, sections]);
  const toggleSection = (id) => setSections((previous) => ({ ...previous, [id]: !previous[id] }));
  const reset = () => { setLayout('01'); setTheme('oxide'); setAccent('orange'); setMotion(true); setSections({ ...initialSections }); };
  const lookup = (event) => {
    event.preventDefault();
    const code = trackCode.trim().toUpperCase();
    setTrackResult(code === 'GH-0701' ? 'W DRODZE DO HUBU — PRZYKŁADOWY STATUS.' : code === 'GH-0702' ? 'PRZYGOTOWANA DO ZAŁADUNKU — PRZYKŁADOWY STATUS.' : 'NIE ZNALEZIONO W DEMO. UŻYJ GH-0701 LUB GH-0702.');
  };
  const askQuote = (event) => {
    event.preventDefault();
    setNotice('SZKIC WIADOMOŚCI JEST GOTOWY. NIC NIE ZOSTAŁO WYSŁANE.');
    const subject = encodeURIComponent(`RUDDER 07 / ${form.from} — ${form.to}`);
    const body = encodeURIComponent(`Dzień dobry, proszę o kontakt w sprawie transportu.\n\nZaładunek: ${form.from}\nRozładunek: ${form.to}\nŁadunek: ${form.cargo}\nKontakt: ${form.email}\n\nWiadomość przygotowana na demonstracyjnej stronie RUDDER 07.`);
    window.location.href = `mailto:hello@rudder07.example?subject=${subject}&body=${body}`;
  };

  return <div className={`site-shell theme-${theme} accent-${accent} layout-${layout} ${motion ? 'motion-on' : 'motion-off'} ${drawer ? 'drawer-open' : ''}`} style={{ '--accent-color': accents.find(([id]) => id === accent)?.[1] || '#f36a3d' }}>
    <div className="announcement"><span><i /> PLANNING THE NEXT MILE — CONCEPT 07</span><span>DEMO STUDIO / NOT A REAL CARRIER</span></div>
    <header className="top-nav">
      <a className="brand" href="#top" aria-label="Rudder 07 — strona główna"><Mark /><span>RUDDER<small>TRANSPORT SYSTEMS / 07</small></span></a>
      <nav className="main-nav" aria-label="NAWIGACJA GŁÓWNA"><a href="#services">USŁUGI</a><a href="#routes">KIERUNKI</a><a href="#tracking">ŚLEDZENIE</a><a href="#contact">KONTAKT</a></nav>
      <div className="nav-actions"><a className="nav-quote" href="#contact">ZAPYTAJ O TRASĘ <Arrow diagonal /></a><button className="drawer-trigger" type="button" aria-expanded={drawer} aria-controls="style-drawer" onClick={() => setDrawer((open) => !open)}><span>UKŁAD + EFEKTY</span><b>{drawer ? '×' : '＋'}</b></button></div>
    </header>
    <div className={`drawer-scrim ${drawer ? 'visible' : ''}`} onClick={() => setDrawer(false)} aria-hidden="true" />
    <aside id="style-drawer" className={`style-drawer ${drawer ? 'visible' : ''}`} aria-label="BOCZNE MENU WYBORU UKŁADU I EFEKTÓW">
      <div className="drawer-top"><div><span className="eyebrow">RUDDER / INTERFACE LAB</span><h2>CHANGE<br /><em>THE ANGLE.</em></h2></div><button type="button" className="drawer-close" onClick={() => setDrawer(false)} aria-label="ZAMKNIJ MENU">×</button></div>
      <p className="drawer-intro">DWANAŚCIE KOMPOZYCJI. TWOJE USTAWIENIA ZAPISUJĄ SIĘ W TEJ PRZEGLĄDARCE.</p>
      <div className="drawer-group"><div className="group-heading"><span>01 / UKŁADY</span><b>{layout} / 12</b></div><div className="layout-options">{layouts.map(([id, name, type]) => <button key={id} className={`layout-option ${layout === id ? 'selected' : ''}`} type="button" aria-pressed={layout === id} onClick={() => setLayout(id)}><span className={`mini-layout mini-${id}`}><i /><b /><em /></span><span className="layout-name"><strong>{id} / {name}</strong><small>{type}</small></span><span className="choice-dot">{layout === id ? '●' : '↗'}</span></button>)}</div></div>
      <div className="drawer-group"><div className="group-heading"><span>02 / PALETA</span><b>{theme.toUpperCase()}</b></div><div className="theme-options">{themes.map(([id, label]) => <button key={id} type="button" className={theme === id ? 'selected' : ''} aria-pressed={theme === id} onClick={() => setTheme(id)}>{label}</button>)}</div><div className="group-heading accent-heading"><span>03 / KOLOR SYGNAŁU</span><b>ACCENT</b></div><div className="accent-options">{accents.map(([id, value]) => <button key={id} type="button" aria-label={`KOLOR ${id}`} aria-pressed={accent === id} className={accent === id ? 'selected' : ''} style={{ '--swatch': value }} onClick={() => setAccent(id)} />)}</div></div>
      <div className="drawer-group effects-group"><div className="group-heading"><span>04 / MODUŁY + EFEKTY</span><b>ON / OFF</b></div>{[['routes', 'MAPA KIERUNKÓW'], ['trace', 'DEMO STATUSU'], ['steps', 'ETAPY WSPÓŁPRACY'], ['note', 'INFORMACJA DEMO']].map(([id, label]) => <label className="effect-switch" key={id}><span>{label}</span><input type="checkbox" checked={sections[id]} onChange={() => toggleSection(id)} /><i /></label>)}<label className="effect-switch"><span>ANIMOWANE DETALE</span><input type="checkbox" checked={motion} onChange={() => setMotion((value) => !value)} /><i /></label></div>
      <div className="drawer-bottom"><button type="button" onClick={reset}>RESET USTAWIEŃ</button><span>R / 07</span></div>
    </aside>

    <main id="top" className="page-content">
      <section className="hero section-wrap"><div className="hero-text"><div className="kicker"><span>01 — 07</span><i /> TRANSPORT / ROAD / LAST MILE</div><p className="hero-overline">MIEJSCE NA RUCH.</p><h1 key={layout}>{current[1] === 'THE GRID' ? <>NIE STÓJ.<br /><em>RUSZAJ.</em></> : <>{current[1]}<br /><em>W RUCHU.</em></>}</h1><p className="hero-summary">PLANUJEMY DROGĘ DLA ŁADUNKÓW, KTÓRE NIE MOGĄ CZEKAĆ. PRZEJRZYŚCIE. PO LUDZKU. NA CZAS.</p><div className="hero-buttons"><a href="#services" className="button-primary">POZNAJ NASZ RYTM <Arrow /></a><a href="#contact" className="text-link">ZAPLANUJ PRZEWÓZ <Arrow diagonal /></a></div><div className="hero-foot"><span>EUROPE / ROAD FREIGHT</span><span>52°13' N — 21°00' E</span></div></div>
        <div className="hero-visual"><img src={picture} alt="CIĘŻARÓWKA W INDUSTRIALNYM HUBIE O ŚWICIE" /><div className="image-index"><span>R07 / FIELD NOTE</span><b>01—04</b></div><div className="circle-stamp"><span>ROUTE<br />READY</span><i>↗</i><small>MOVE WITH INTENT</small></div><div className="image-caption"><span>TRANSPORT SYSTEMS / 07</span><span>URBAN FREIGHT UNIT</span></div></div><div className="hero-side-note">THE WAY IS THE WORK — <b>07</b></div>
      </section>
      <div className="ticker" aria-label="DROGOWY / MIEJSKI / MAGAZYNOWY"><div>{Array.from({ length: 2 }, (_, i) => <span key={i}>DROGOWY <i>✳</i> MIEJSKI <i>✳</i> MAGAZYNOWY <i>✳</i> W RUCHU <i>✳</i> DROGOWY <i>✳</i> MIEJSKI <i>✳</i> MAGAZYNOWY <i>✳</i> W RUCHU <i>✳</i></span>)}</div></div>
      <section className="intro section-wrap"><span className="section-number">02 / O NAS</span><div className="intro-heading"><span className="eyebrow">NIE TYLKO KILOMETRY.</span><h2>LICZY SIĘ<br /><em>CAŁA DROGA.</em></h2></div><p>OD PIERWSZEGO TELEFONU PO OSTATNI PODPIS. DOBRA LOGISTYKA TO SZCZEGÓŁY, KTÓRE ZGADZAJĄ SIĘ PO DRODZE.</p><div className="intro-signature"><span>R / 07</span><span>SMALL TEAM.<br />CLEAR ROUTES.</span></div></section>
      <section className="services section-wrap" id="services"><div className="section-heading"><span className="section-number">03 / MOŻLIWOŚCI</span><div><span className="eyebrow">CO MOŻEMY PRZEWIEŹĆ?</span><h2>RUCH, KTÓRY<br /><em>MA SENS.</em></h2></div><p>JEDEN PUNKT KONTAKTU. KILKA DOBRZE UŁOŻONYCH MOŻLIWOŚCI.</p></div><div className="service-grid">{services.map(([num, title, tag, desc]) => <article className="service-card" key={num}><div className="service-meta"><span>{num} / SERVICE</span><Arrow diagonal /></div><h3>{title}</h3><span className="service-tag">{tag}</span><p>{desc}</p></article>)}</div><div className="section-end"><span>FOUR WAYS TO KEEP THINGS MOVING</span><a href="#contact">POROZMAWIAJMY <Arrow diagonal /></a></div></section>
      {sections.routes && <section className="routes section-wrap" id="routes"><div className="section-heading"><span className="section-number">04 / KIERUNKI</span><div><span className="eyebrow">BLISKO I DALEJ.</span><h2>MAPA<br /><em>MOŻLIWOŚCI.</em></h2></div><p>PRZYKŁADOWE KIERUNKI W MAKIETOWEJ SIECI. NIE SĄ POTWIERDZENIEM REALNEJ OBSŁUGI.</p></div><div className="route-layout"><div className="route-map"><svg viewBox="0 0 800 400" role="img" aria-label="SCHEMATYCZNA MAPA PRZYKŁADOWYCH KIERUNKÓW"><path className="map-land" d="M0 120 99 72l79 20 71-44 92 31 54-14 44 37 87-29 68 49 104-9 102 49-21 51-93 2-49 53-83-4-62 54-68-36-71 18-60-34-90 7-64-46-86-8z"/><g className="route-lines"><path d="M165 170Q380 60 610 160"/><path d="M165 170Q370 280 610 160"/><path d="M165 170Q390 190 480 310"/><path d="M610 160Q530 230 480 310"/></g>{[['PL',165,170],['DE',365,112],['NL',480,155],['CZ',480,250],['AT',390,285],['FR',285,250]].map(([code,x,y])=><g className="map-node" key={code} transform={`translate(${x} ${y})`}><circle r="8"/><circle className="node-ring" r="17"/><text y="-24" textAnchor="middle">{code}</text></g>)}</svg><div className="map-key"><span><i /> HUB / DEMO</span><span>EUROPEAN ROAD NETWORK</span></div></div><div className="route-table">{sampleRoutes.map(([code, country, time]) => <div key={code}><span className="route-code">{code}</span><span className="route-country">{country}</span><span className="route-time">OD {time}*</span><Arrow diagonal /></div>)}<small>* ORIENTACYJNE DANE WYŁĄCZNIE DO MAKIETY.</small></div></div></section>}
      <section className="manifesto"><div className="manifesto-content"><span className="eyebrow">NO SHORTCUTS. JUST GOOD ROUTES.</span><h2>TRASA TO COŚ<br />WIĘCEJ NIŻ <em>LINIA.</em></h2><p>PLAN, LUDZIE, DOBRY PRZEPŁYW INFORMACJI. TO ONE DOWOŻĄ WYNIK.</p></div><div className="manifesto-mark"><Mark /><span>RUDDER<br />07</span></div><div className="manifesto-id">FIELD NOTE / 007 <i>—</i> KEEP IT MOVING</div></section>
      {sections.trace && <section className="tracking section-wrap" id="tracking"><div className="tracking-copy"><span className="section-number">05 / STATUS</span><span className="eyebrow">NIECH NIC CIĘ NIE ZASKOCZY.</span><h2>WIESZ,<br /><em>GDZIE JEST.</em></h2><p>WPROWADŹ JEDEN Z DWÓCH PRZYKŁADOWYCH NUMERÓW. TO WIDOK DEMONSTRACYJNY — NIE ŁĄCZY SIĘ Z RZECZYWISTYM ŁADUNKIEM.</p><form className="track-form" onSubmit={lookup}><label htmlFor="tracking-code">NUMER REFERENCYJNY</label><div><input id="tracking-code" value={trackCode} onChange={(e) => setTrackCode(e.target.value)} placeholder="NP. GH-0701" /><button type="submit" aria-label="SPRAWDŹ PRZYKŁADOWY STATUS"><Arrow /></button></div></form>{trackResult && <output className="track-result" aria-live="polite">{trackResult}</output>}<small className="demo-code">DEMO: GH-0701 / GH-0702</small></div><div className="tracking-visual"><div className="track-top"><span>RUDDER / CARGO TRACE</span><span>07—01 / TEST</span></div><div className="track-route"><span className="route-dot" /><div className="route-dash" /><span className="route-dot destination" /></div><div className="track-cities"><div><small>ZAŁADUNEK / DEMO</small><b>WARSZAWA</b><span>PL / 52.2297° N</span></div><div><small>ROZŁADUNEK / DEMO</small><b>BERLIN</b><span>DE / 52.5200° N</span></div></div><div className="track-bottom"><span><i /> ROUTE STATUS / SAMPLE DATA</span><b>ON THE WAY</b></div></div></section>}
      {sections.steps && <section className="steps section-wrap"><div className="section-heading"><span className="section-number">06 / WSPÓŁPRACA</span><div><span className="eyebrow">PROSTY PLAN. DOBRY RUCH.</span><h2>JEDEN KROK<br /><em>NA RAZ.</em></h2></div><p>ŻADNYCH ZAGADEK. TAK WYGLĄDA PRZYKŁADOWY PROCES OD ZAPYTANIA DO DOSTAWY.</p></div><div className="step-grid">{[['01', 'OPISZ ŁADUNEK', 'PODSTAWOWE INFORMACJE I OKNO CZASOWE.'], ['02', 'USTALMY PLAN', 'DOBIERAMY RODZAJ TRANSPORTU I SZCZEGÓŁY.'], ['03', 'RUSZAMY W DROGĘ', 'POTWIERDZENIE I KONTAKT NA KAŻDYM ETAPIE.']].map(([n,title,desc]) => <article key={n}><span>{n}</span><h3>{title}</h3><p>{desc}</p><i>↗</i></article>)}</div></section>}
      {sections.note && <div className="fiction-note"><span><b>NOTA:</b> RUDDER 07 JEST FIKCYJNĄ KONCEPCJĄ. NAZWY, KONTAKT, TRASY, CZASY I STATUSY SĄ PRZYKŁADOWE. DEMO NIE REPREZENTUJE PRAWDZIWEGO PRZEWOŹNIKA ANI DOSTĘPNEJ USŁUGI.</span><span>DEMO / 07</span></div>}
      <section className="contact section-wrap" id="contact"><div className="contact-copy"><span className="section-number">07 / NASTĘPNY RUCH</span><span className="eyebrow">MASZ TRASĘ? MAMY PLAN.</span><h2>DAJ ZNAĆ.<br /><em>RUSZYMY.</em></h2><p>KONTAKT DEMONSTRACYJNY. FORMULARZ PRZYGOTOWUJE WIADOMOŚĆ E-MAIL, ALE NIE WYSYŁA JEJ AUTOMATYCZNIE.</p><div className="contact-details"><span>HELLO@RUDDER07.EXAMPLE</span><span>+48 000 000 007 / DANE PRZYKŁADOWE</span></div></div><form className="quote-form" onSubmit={askQuote}><div className="form-heading"><span>ROUTE REQUEST / 07</span><span>∗ POLA WYMAGANE</span></div><div className="form-row"><label>MIEJSCE ZAŁADUNKU *<input required value={form.from} onChange={(e) => setForm({ ...form, from: e.target.value })} placeholder="MIASTO LUB KOD" /></label><label>MIEJSCE DOSTAWY *<input required value={form.to} onChange={(e) => setForm({ ...form, to: e.target.value })} placeholder="MIASTO LUB KOD" /></label></div><label>CO PRZEWOZIMY?<input required value={form.cargo} onChange={(e) => setForm({ ...form, cargo: e.target.value })} placeholder="RODZAJ / WYMIARY / WAGA" /></label><label>TWÓJ E-MAIL *<input required type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder="TY@FIRMA.PL" /></label><button type="submit">PRZYGOTUJ SZKIC WIADOMOŚCI <Arrow /></button>{notice && <output className="form-notice" aria-live="polite">{notice}</output>}<small>OTWORZY SIĘ TWOJA APLIKACJA POCZTOWA. BRAK SERWERA / BRAK WYSYŁKI.</small></form></section>
    </main>
    <footer className="footer"><a className="brand footer-brand" href="#top"><Mark /><span>RUDDER<small>TRANSPORT SYSTEMS / 07</small></span></a><span>GOOD ROUTES. BETTER HANDOVERS.</span><span>CONCEPT / NOT A REAL CARRIER / © 2026</span><a className="back-top" href="#top">DO GÓRY ↑</a></footer>
  </div>;
}

createRoot(document.getElementById('root')).render(<App />);
