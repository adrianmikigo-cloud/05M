import React, { useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import './style.css';

document.documentElement.classList.add('js');

const layouts = [
  { id: '01', name: 'Pit lane', style: 'Split / dynamiczny' },
  { id: '02', name: 'Atelier', style: 'Jasny / elegancki' },
  { id: '03', name: 'Night shift', style: 'Ciemny / neon' },
  { id: '04', name: 'Blueprint', style: 'Techniczny / chłodny' },
  { id: '05', name: 'Rally', style: 'Energia / kontrast' },
  { id: '06', name: 'Soft studio', style: 'Pastel / miękki' },
  { id: '07', name: 'Mono', style: 'Monochrom / ostro' },
  { id: '08', name: 'Clean', style: 'Minimal / lekki' },
];
const slides = [
  { src: '/05M/mechanik05/images/slide-garage.jpg', alt: 'Mechanik pracuje przy aucie w warsztacie', label: 'SERWIS / WARSZTAT', title: <>Dobry serwis.<br/><em>Dobry kierunek.</em></> },
  { src: '/05M/mechanik05/images/slide-workshop.jpg', alt: 'Samochód w jasnym warsztacie samochodowym', label: 'OBSŁUGA / NA CO DZIEŃ', title: <>Twoje auto.<br/><em>Nasz temat.</em></> },
  { src: '/05M/mechanik05/images/slide-diagnostic.jpg', alt: 'Diagnostyka samochodu przy użyciu komputera', label: 'DIAGNOSTYKA / PLAN', title: <>Zanim ruszysz.<br/><em>Sprawdzimy.</em></> },
];
const services = [
  ['01', 'Diagnostyka', 'Kontrolka, dziwny dźwięk, brak mocy? Szukamy przyczyny, nie zgadujemy.', 'od 130 zł', '⌁'],
  ['02', 'Serwis olejowy', 'Olej, filtry i kontrola podstawowych układów. Dobra rutyna dla auta.', 'od 190 zł', '↻'],
  ['03', 'Hamulce i zawieszenie', 'Sprawdzamy bezpieczeństwo, wyjaśniamy zakres i dopiero wtedy naprawiamy.', 'od 160 zł', '✳'],
  ['04', 'Klimatyzacja', 'Kontrola, szczelność i serwis układu. Bez nabijania w ciemno.', 'od 180 zł', '❋'],
];
const faqs = [
  ['Czy mogę sam wybrać układ strony?', 'Tak. Panel po lewej pozwala przełączać osiem wersji wizualnych — zmiana obejmuje całą stronę od samej góry. Górny pasek nawigacji pozostaje przypięty.'],
  ['Czy slider i galeria muszą być włączone?', 'Nie. W panelu możesz niezależnie włączyć slider główny, boczny slider, efekt taśmy filmowej i dodatkową galerię.'],
  ['Czy podane ceny są ostateczne?', 'Nie — to przykładowe ceny. Zakres i koszt potwierdzamy po sprawdzeniu samochodu, przed rozpoczęciem prac.'],
];

function App() {
  const [layout, setLayout] = useState('01');
  const [drawerOpen, setDrawerOpen] = useState(() => window.innerWidth > 760);
  const [options, setOptions] = useState({ heroSlider: true, sideSlider: false, filmstrip: false, gallery: false, largeType: true });
  const [activeSlide, setActiveSlide] = useState(0);
  const [sideSlide, setSideSlide] = useState(1);
  const [faqOpen, setFaqOpen] = useState(0);
  const [service, setService] = useState('');
  const [car, setCar] = useState('');
  const [contact, setContact] = useState('');
  const [details, setDetails] = useState('');
  const [notice, setNotice] = useState('');

  useEffect(() => {
    const items = document.querySelectorAll('.reveal');
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) {
      items.forEach((item) => item.classList.add('in-view'));
      return;
    }
    const observer = new IntersectionObserver((entries, activeObserver) => entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in-view');
        activeObserver.unobserve(entry.target);
      }
    }), { threshold: 0.12 });
    items.forEach((item) => observer.observe(item));
    return () => observer.disconnect();
  }, [layout, options.filmstrip, options.gallery]);

  useEffect(() => {
    if (!options.heroSlider || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    const timer = window.setInterval(() => setActiveSlide((current) => (current + 1) % slides.length), 6200);
    return () => window.clearInterval(timer);
  }, [options.heroSlider]);

  function toggleOption(key) {
    setOptions((current) => ({ ...current, [key]: !current[key] }));
  }
  function moveSlide(direction) {
    setActiveSlide((current) => (current + direction + slides.length) % slides.length);
  }
  function moveSideSlide(direction) {
    setSideSlide((current) => (current + direction + slides.length) % slides.length);
  }
  function pickService(name) {
    setService(name);
    document.getElementById('termin')?.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
  }
  function sendRequest(event) {
    event.preventDefault();
    const subject = encodeURIComponent(`Warsztat 05 — ${service || 'zapytanie o wizytę'}`);
    const body = encodeURIComponent(`Dzień dobry, proszę o kontakt w sprawie wizyty.\n\nUsługa: ${service || 'do ustalenia'}\nSamochód: ${car || 'do ustalenia'}\nKontakt: ${contact}\nOpis: ${details || 'do omówienia'}\n\nProszę o propozycję terminu.`);
    setNotice('Otwieramy aplikację pocztową z gotowym zapytaniem. Termin potwierdzimy po kontakcie.');
    window.location.href = `mailto:serwis@warsztat05.example?subject=${subject}&body=${body}`;
  }
  const active = slides[activeSlide];
  const preview = slides[sideSlide];
  const optionControls = [
    ['heroSlider', 'Slider główny', 'Automatyczna zmiana slajdów'],
    ['sideSlider', 'Slider boczny', 'Pływający mini-podgląd'],
    ['filmstrip', 'Taśma filmowa', 'Ruchomy pasek zdjęć'],
    ['gallery', 'Dodatkowa galeria', 'Sekcja zdjęć warsztatu'],
  ];

  return <div className={`demo-shell layout-${layout} ${options.largeType ? 'large-type' : ''} ${drawerOpen ? 'drawer-open' : ''}`}>
    <header className="topbar" id="top"><button className="menu-toggle" type="button" aria-expanded={drawerOpen} aria-controls="layout-panel" onClick={() => setDrawerOpen((open) => !open)}><span className="menu-toggle__icon">{drawerOpen ? '×' : '☰'}</span><span className="menu-toggle__label">UKŁADY <b>08</b></span></button><a className="topbar__brand" href="#top"><span className="topbar__mark">W<span>05</span></span><span>WARSZTAT<small>SERWIS SAMOCHODOWY</small></span></a><nav className="topbar__nav" aria-label="Menu główne"><a href="#uslugi">Usługi</a><a href="#podejscie">Podejście</a><a href="#kontakt">Kontakt</a></nav><a className="topbar__cta" href="#termin">Umów serwis <span>↗</span></a></header>
    <div className={`drawer-scrim ${drawerOpen ? 'is-open' : ''}`} onClick={() => setDrawerOpen(false)} aria-hidden="true"/>
    <aside className={`layout-panel ${drawerOpen ? 'is-open' : ''}`} id="layout-panel" aria-label="Ustawienia wyglądu strony"><div className="panel-heading"><div><span className="panel-kicker">KONFIGURATOR / W05</span><h2>Wybierz<br/><em>swój układ.</em></h2></div><button className="panel-close" type="button" aria-label="Zamknij panel" onClick={() => setDrawerOpen(false)}>×</button></div><div className="layout-picker"><div className="panel-section-title"><span>01</span> UKŁADY WIZUALNE <small>{layout} / 08</small></div><div className="layout-grid">{layouts.map((item) => <button className={`layout-choice ${layout === item.id ? 'selected' : ''}`} key={item.id} type="button" aria-pressed={layout === item.id} onClick={() => setLayout(item.id)}><span className={`layout-thumb layout-thumb--${item.id}`}><i/><b/><em/></span><span className="layout-choice__name">{item.id} / {item.name}</span><small>{item.style}</small></button>)}</div></div><div className="panel-options"><div className="panel-section-title"><span>02</span> DODATKOWE ELEMENTY</div>{optionControls.map(([key, label, helper]) => <label className="switch-row" key={key}><span><b>{label}</b><small>{helper}</small></span><input type="checkbox" checked={options[key]} onChange={() => toggleOption(key)}/><i aria-hidden="true"/></label>)}<div className="font-control"><div><b>Większa czcionka</b><small>Rozmiar treści i nagłówków</small></div><button type="button" className={`font-toggle ${options.largeType ? 'is-on' : ''}`} aria-pressed={options.largeType} onClick={() => toggleOption('largeType')}><span>A−</span><i/><b>A+</b></button></div></div><div className="panel-foot"><span>WARSZTAT 05</span><span>PROJEKT / 2026</span></div></aside>
    <main className="page-main" id="main">
      <section className={`hero ${options.heroSlider ? 'hero--slider' : ''}`} aria-label="Warsztat samochodowy"><div className="hero__copy"><div className="hero__eyebrow"><span className="live-dot"/> SERWIS WARSZAWA <i/> DOBRY RUCH ZACZYNA SIĘ TU</div><p className="hero__serial">WARSZTAT / 05 <span>·</span> AUTO CARE</p><h1 key={`title-${activeSlide}`}>{options.heroSlider ? active.title : <>Dbamy<br/><em>o dobry</em><br/>ruch.</>}</h1><p className="hero__intro">{options.heroSlider ? <>Sprawdzamy, tłumaczymy i naprawiamy. <strong>Bez niespodzianek po drodze.</strong></> : <>Konkretny serwis samochodowy, ludzka rozmowa i naprawa dopiero po twojej zgodzie.</>}</p><div className="hero__actions"><a className="button button--accent" href="#termin">Umów wizytę <span>↗</span></a><a className="hero__link" href="#uslugi">Poznaj usługi <span>↓</span></a></div>{options.heroSlider && <div className="hero-controls"><button type="button" aria-label="Poprzedni slajd" onClick={() => moveSlide(-1)}>←</button><div className="hero-dots" aria-label={`Slajd ${activeSlide + 1} z ${slides.length}`}>{slides.map((slide, index) => <button key={slide.src} type="button" className={index === activeSlide ? 'active' : ''} aria-label={`Pokaż slajd ${index + 1}`} aria-pressed={index === activeSlide} onClick={() => setActiveSlide(index)}/>)}</div><span>0{activeSlide + 1} / 0{slides.length}</span><button type="button" aria-label="Następny slajd" onClick={() => moveSlide(1)}>→</button></div>}<div className="hero__tagline"><span>01</span><i/> UCZCIWA DIAGNOZA, DOBRA DROGA</div></div><div className="hero__media"><img key={active.src} src={active.src} alt={active.alt} fetchPriority="high"/><div className="hero__overlay"/><span className="hero__media-label">{options.heroSlider ? active.label : 'WARSZTAT / SPRAWDZAMY ZANIM WYMIENIAMY'}</span><div className="hero__seal"><span>NAPRAWIAMY<br/>Z GŁOWĄ</span><b>W05</b></div><div className="hero__media-index">{options.heroSlider ? `0${activeSlide + 1}` : '05'} <i/> GARAGE / STUDIO</div></div><div className="hero__orbit" aria-hidden="true"><span> DOBRY SERWIS · DOBRY SERWIS · </span></div></section>
      <div className="trustbar"><span>SPRAWDZAMY <b>✳</b></span><span>TŁUMACZYMY <b>✳</b></span><span>NAPRAWIAMY <b>✳</b></span><span>ODDAJEMY NA CZAS <b>✳</b></span></div>
      {options.filmstrip && <section className="filmstrip" aria-label="Taśma filmowa z warsztatu"><div className="filmstrip__label"><span>ROLL 01</span><b>WARSZTAT OD KUCHNI</b><span>35 MM / W05</span></div><div className="filmstrip__track">{[...slides, ...slides].map((slide, index) => <div className="film-frame" key={`${slide.src}-${index}`}><img src={slide.src} alt="" loading="lazy"/><span>W05 / 0{index % 3 + 1}</span></div>)}</div></section>}
      <section className="services section" id="uslugi"><div className="section-heading reveal"><div className="section-index">01 / ZAKRES PRAC</div><div><p className="eyebrow">DOBIERAMY SERWIS DO TWOJEGO AUTA</p><h2>Od szybkiego<br/><em>przeglądu po temat.</em></h2></div><p className="section-heading__aside">Powiedz, czego potrzebujesz. Jeśli nie wiesz — zaczniemy od spokojnej diagnozy.</p></div><div className="service-grid">{services.map(([number, name, description, price, icon]) => <article className="service-card reveal" key={number}><div className="service-card__top"><span>{number} / 04</span><b aria-hidden="true">{icon}</b></div><h3>{name}</h3><p>{description}</p><div className="service-card__bottom"><span>{price}</span><button type="button" aria-label={`Zapytaj o ${name}`} onClick={() => pickService(name)}>↗</button></div></article>)}</div><p className="service-note">CENY SĄ PRZYKŁADOWE. POTWIERDZIMY ZAKRES I KOSZT PRZED ROZPOCZĘCIEM NAPRAWY.</p></section>
      <section className="approach" id="podejscie"><div className="approach__visual"><div className="approach__dial"><span>W05</span><i/><b>CHECK / FIX / GO</b></div><div className="approach__floating">NO<br/>GUESS<br/><em>WORK</em></div></div><div className="approach__copy"><span className="section-index">02 / NASZ SPOSÓB</span><p className="eyebrow">PROSTY PLAN, DOBRA WSPÓŁPRACA</p><h2>Auto w dobrych<br/><em>rękach.</em></h2><p className="approach__intro">Najpierw słuchamy, potem sprawdzamy i wracamy z jasnym planem. Bez wymiany części na próbę.</p><div className="steps">{[['01','Mówisz, co się dzieje','Opis objawów, nawet tych trudnych do nazwania.'],['02','My sprawdzamy','Oględziny i pomiary, które pomagają znaleźć źródło problemu.'],['03','Ty podejmujesz decyzję','Znasz zakres i koszt, zanim zaczniemy naprawę.']].map(([n,title,copy]) => <article className="step reveal" key={n}><span>{n}</span><div><h3>{title}</h3><p>{copy}</p></div><i>↗</i></article>)}</div></div></section>
      {options.gallery && <section className="gallery section" aria-labelledby="gallery-title"><div className="section-heading reveal"><div className="section-index">03 / DODATKOWA GALERIA</div><div><p className="eyebrow">KILKA KADRÓW Z SERWISU</p><h2 id="gallery-title">Praca, która<br/><em>idzie w ruch.</em></h2></div><p className="section-heading__aside">Galeria jest opcjonalna — możesz ją włączyć lub wyłączyć w panelu układów.</p></div><div className="gallery-grid">{slides.map((slide, index) => <figure className={`gallery-card gallery-card--${index + 1} reveal`} key={slide.src}><img src={slide.src} alt={slide.alt} loading="lazy"/><figcaption><span>W05 / 0{index + 1}</span><b>{slide.label}</b></figcaption></figure>)}</div></section>}
      <section className="booking" id="termin"><div className="booking__copy"><span className="section-index section-index--light">04 / ZAPLANUJ WIZYTĘ</span><p className="eyebrow">KILKA SZCZEGÓŁÓW I RUSZAMY</p><h2>Jaki jest<br/>twój <em>temat?</em></h2><p>Podaj markę auta i napisz, co się dzieje. Wrócimy z terminem oraz odpowiedzią, od czego zacząć.</p><div className="booking__phone"><span>MOŻESZ TEŻ ZADZWONIĆ</span><a href="tel:+48220005005">+48 22 000 50 05 <b>↗</b></a><small>PON–PT / 08:00–17:00</small></div></div><form className="booking-form" onSubmit={sendRequest}><div className="booking-form__heading"><b>FORMULARZ WIZYTY</b><span>W05 / 04</span></div><label className="field">USŁUGA<select value={service} onChange={(event) => setService(event.target.value)}><option value="">Wybierz lub zostaw puste</option>{services.map(([, name]) => <option value={name} key={name}>{name}</option>)}</select></label><label className="field">MARKA I MODEL<input value={car} onChange={(event) => setCar(event.target.value)} placeholder="np. Skoda Octavia"/></label><label className="field">KONTAKT DO CIEBIE<input required value={contact} onChange={(event) => setContact(event.target.value)} placeholder="Telefon lub e-mail"/></label><label className="field">CO SIĘ DZIEJE?<textarea rows="3" value={details} onChange={(event) => setDetails(event.target.value)} placeholder="Objaw, kontrolka, od kiedy…"/></label><button className="button button--accent booking-form__submit" type="submit">Przygotuj zapytanie <span>↗</span></button><p className="booking-form__notice" aria-live="polite">{notice || 'Formularz otworzy aplikację pocztową z gotową wiadomością.'}</p></form></section>
      <section className="faq section" id="faq"><div className="faq__heading reveal"><span className="section-index">05 / NA START</span><p className="eyebrow">DOBRZE WIEDZIEĆ</p><h2>Masz<br/><em>pytanie?</em></h2><p>Nie ma go na liście? Zadzwoń, chętnie porozmawiamy.</p><a href="mailto:serwis@warsztat05.example">Napisz do serwisu ↗</a></div><div className="faq__list">{faqs.map(([question, answer], index) => <details className="faq-item reveal" key={question} open={faqOpen === index}><summary onClick={(event) => { event.preventDefault(); setFaqOpen(faqOpen === index ? -1 : index); }}><span>0{index + 1}</span><b>{question}</b><i>{faqOpen === index ? '−' : '+'}</i></summary><p>{answer}</p></details>)}</div></section>
      <section className="contact" id="kontakt"><div className="contact__map"><div className="map-grid"/><span className="map-road map-road--one"/><span className="map-road map-road--two"/><span className="map-road map-road--three"/><div className="map-pin"><b>W</b><small>05</small></div><span className="map__label">WARSZTAT 05 / WARSZAWA</span><span className="map__coords">52°13' N<br/>21°00' E</span></div><div className="contact__info"><span className="section-index">06 / WARSZTAT</span><p className="eyebrow">DOBRY RUCH, DOBRY ADRES</p><h2>Wpadnij<br/>do <em>nas.</em></h2><div className="contact__data"><div><small>ADRES / PRZYKŁADOWY</small><p>ul. Warsztatowa 5<br/>00-005 Warszawa</p><a href="https://maps.google.com/?q=Warszawa+Warsztatowa+5" target="_blank" rel="noreferrer">Otwórz mapę ↗</a></div><div><small>GODZINY</small><p>Pon–Pt / 08:00–17:00<br/>Sob / po umówieniu<br/>Ndz / zamknięte</p></div></div><p className="contact__disclaimer">WARSZTAT 05 TO PROJEKT DEMONSTRACYJNY. ADRES, TELEFON I CENNIK SĄ PRZYKŁADOWE.</p></div></section>
      <footer className="footer"><a className="topbar__brand footer__brand" href="#top"><span className="topbar__mark">W<span>05</span></span><span>WARSZTAT<small>SERWIS SAMOCHODOWY</small></span></a><p>Sprawdzamy.<br/><em>Tłumaczymy. Naprawiamy.</em></p><div><a href="tel:+48220005005">+48 22 000 50 05</a><a href="mailto:serwis@warsztat05.example">SERWIS@WARSZTAT05.EXAMPLE</a></div><small>© 2026 WARSZTAT 05 · MAKIETA SERWISU · FOTOGRAFIE WARSZTATOWE WYGENEROWANE CYFROWO</small></footer>
    </main>
    {options.sideSlider && <aside className="side-slider" aria-label="Boczny slider zdjęć"><div className="side-slider__top"><span>MINI<br/>SLIDER</span><button type="button" onClick={() => toggleOption('sideSlider')} aria-label="Zamknij boczny slider">×</button></div><img src={preview.src} alt={preview.alt} key={`side-${sideSlide}`} loading="lazy"/><div className="side-slider__bottom"><span>0{sideSlide + 1} / 03</span><div><button type="button" aria-label="Poprzednie zdjęcie" onClick={() => moveSideSlide(-1)}>←</button><button type="button" aria-label="Następne zdjęcie" onClick={() => moveSideSlide(1)}>→</button></div></div></aside>}
  </div>;
}

createRoot(document.getElementById('root')).render(<React.StrictMode><App /></React.StrictMode>);
