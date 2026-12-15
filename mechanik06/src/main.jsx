import React, { useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import './style.css';

document.documentElement.classList.add('js');

const layoutOptions = [
  ['01', 'Pitlane', 'Split · dynamiczny'], ['02', 'Atelier', 'Jasny · elegancki'], ['03', 'Night shift', 'Neon · pełne zdjęcie'],
  ['04', 'Blueprint', 'Centrowany · techniczny'], ['05', 'Rally', 'Kontrast · blok koloru'], ['06', 'Soft studio', 'Miękki · zaokrąglony'],
  ['07', 'Mono', 'Czarno-biały · mocny'], ['08', 'Clean', 'Lekki · minimalistyczny'], ['09', 'Orbit', 'Okręgi · układ w ruchu'],
  ['10', 'Retro fit', 'Ciepły · klasyczny'], ['11', 'Editorial', 'Magazyn · asymetria'], ['12', 'Full power', 'Plakat · odważny'],
];
const slides = [
  { src: '/05M/mechanik06/images/action-bay.jpg', alt: 'Mechanik diagnozuje auto na podnośniku', eyebrow: 'SERWIS / BEZ ZGADYWANIA', title: <>Ruszaj<br/><em>spokojnie.</em></> },
  { src: '/05M/mechanik06/images/gallery-workshop.jpg', alt: 'Mechanik pracuje przy aucie w jasnym warsztacie', eyebrow: 'MECHANIKA / DOBRY PLAN', title: <>Ty mówisz.<br/><em>My sprawdzamy.</em></> },
  { src: '/05M/mechanik06/images/gallery-diagnostics.jpg', alt: 'Diagnostyka samochodu w nowoczesnym warsztacie', eyebrow: 'DIAGNOSTYKA / KONKRET', title: <>Najpierw<br/><em>przyczyna.</em></> },
];
const serviceList = [
  { id: 'diagnostyka', no: '01', title: 'Diagnostyka', copy: 'Kontrolki, błędy i usterki, których nie widać na pierwszy rzut oka.', price: 'od 130 zł', icon: '⌁' },
  { id: 'serwis', no: '02', title: 'Serwis okresowy', copy: 'Olej, filtry i kontrola podstawowych układów. Dobra rutyna dla auta.', price: 'od 190 zł', icon: '↻' },
  { id: 'hamulce', no: '03', title: 'Hamulce i zawieszenie', copy: 'Sprawdzimy luzy, zużycie i bezpieczeństwo. Najpierw wynik, potem plan.', price: 'od 160 zł', icon: '✳' },
  { id: 'klimatyzacja', no: '04', title: 'Klimatyzacja', copy: 'Kontrola szczelności i wydajności, zanim zaczniemy cokolwiek uzupełniać.', price: 'od 180 zł', icon: '❋' },
  { id: 'opony', no: '05', title: 'Koła i opony', copy: 'Wymiana, wyważanie i szybka ocena stanu ogumienia przed sezonem.', price: 'od 110 zł', icon: '◎' },
  { id: 'silnik', no: '06', title: 'Silnik i osprzęt', copy: 'Szukamy źródła problemu i przedstawiamy zakres prac przed naprawą.', price: 'wycena po kontroli', icon: '◉' },
];
const process = [
  ['01', 'Opowiadasz', 'Wystarczą objawy: kiedy się pojawiają, co słychać albo co pokazuje kontrolka.'],
  ['02', 'Sprawdzamy', 'Oględziny, pomiary i diagnostyka — dobieramy test do problemu.'],
  ['03', 'Ustalamy', 'Dostajesz jasny zakres i cenę. Ty decydujesz, czy ruszamy dalej.'],
];
const questions = [
  ['Czy muszę znać nazwę usterki?', 'Nie. Opisz objawy własnymi słowami, a my dopytamy o szczegóły i sprawdzimy samochód.'],
  ['Czy cena w formularzu jest ostateczna?', 'Nie, kwoty są orientacyjne i przykładowe. Ostateczny koszt potwierdzamy po sprawdzeniu auta, przed rozpoczęciem prac.'],
  ['Czy można wyłączyć dodatkowe sekcje?', 'Tak. Panel pozwala niezależnie włączać i wyłączać galerie, cennik, pasek filmowy, etapy serwisu i FAQ.'],
  ['Jak szybko odpowiadacie?', 'Skontaktujemy się po sprawdzeniu dostępności warsztatu. Termin uznajemy za ustalony dopiero po potwierdzeniu.'],
];
const defaultOptions = { backgroundMotion: true, heroSlider: true, sideSlider: false, filmstrip: false, gallery: false, pricing: false, highlights: true, process: true, faq: true, floatingCall: true };
const optionRows = [
  ['backgroundMotion', 'Animowane tło', 'Dryfujące światła i techniczne detale'],
  ['heroSlider', 'Slider główny', 'Automatyczna zmiana treści i zdjęć'],
  ['sideSlider', 'Slider boczny', 'Pływający podgląd zdjęć'],
  ['filmstrip', 'Efekt taśmy filmowej', 'Przesuwany pasek kadrów'],
  ['gallery', 'Dodatkowa galeria', 'Trzy zdjęcia warsztatu'],
  ['pricing', 'Rozszerzony cennik', 'Osobna tabela usług'],
  ['highlights', 'Pasek korzyści', 'Skrót zasad serwisu'],
  ['process', 'Etapy współpracy', 'Sekcja krok po kroku'],
  ['faq', 'Najczęstsze pytania', 'Rozwijana sekcja FAQ'],
  ['floatingCall', 'Pływający kontakt', 'Szybki telefon przy przewijaniu'],
];
function readPreferences() {
  try {
    const stored = JSON.parse(window.localStorage.getItem('forma06-settings') || '{}');
    return { layout: layoutOptions.some(([id]) => id === stored.layout) ? stored.layout : '01', options: { ...defaultOptions, ...(stored.options || {}) }, fontSize: ['small', 'medium', 'large'].includes(stored.fontSize) ? stored.fontSize : 'large', speed: ['slow', 'normal', 'fast'].includes(stored.speed) ? stored.speed : 'normal' };
  } catch { return { layout: '01', options: defaultOptions, fontSize: 'large', speed: 'normal' }; }
}

function App() {
  const initial = readPreferences();
  const [layout, setLayout] = useState(initial.layout);
  const [options, setOptions] = useState(initial.options);
  const [fontSize, setFontSize] = useState(initial.fontSize);
  const [speed, setSpeed] = useState(initial.speed);
  const [panelOpen, setPanelOpen] = useState(() => window.innerWidth > 800);
  const [slide, setSlide] = useState(0);
  const [sideSlide, setSideSlide] = useState(1);
  const [openFaq, setOpenFaq] = useState(0);
  const [selectedService, setSelectedService] = useState('');
  const [car, setCar] = useState('');
  const [contact, setContact] = useState('');
  const [message, setMessage] = useState('');
  const [formMessage, setFormMessage] = useState('');

  useEffect(() => {
    try { window.localStorage.setItem('forma06-settings', JSON.stringify({ layout, options, fontSize, speed })); } catch { /* Settings remain usable when storage is unavailable. */ }
  }, [layout, options, fontSize, speed]);

  useEffect(() => {
    const blocks = document.querySelectorAll('.reveal');
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) {
      blocks.forEach((block) => block.classList.add('in-view'));
      return undefined;
    }
    const observer = new IntersectionObserver((entries, current) => entries.forEach((entry) => {
      if (entry.isIntersecting) { entry.target.classList.add('in-view'); current.unobserve(entry.target); }
    }), { threshold: 0.1 });
    blocks.forEach((block) => observer.observe(block));
    return () => observer.disconnect();
  }, [layout, options.filmstrip, options.gallery, options.pricing, options.process, options.faq]);

  useEffect(() => {
    if (!options.heroSlider || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    const timer = window.setInterval(() => setSlide((current) => (current + 1) % slides.length), speed === 'fast' ? 3600 : speed === 'slow' ? 8200 : 5800);
    return () => window.clearInterval(timer);
  }, [options.heroSlider, speed]);

  function toggle(key) { setOptions((current) => ({ ...current, [key]: !current[key] })); }
  function reset() { setLayout('01'); setOptions(defaultOptions); setFontSize('large'); setSpeed('normal'); }
  function changeSlide(direction) { setSlide((current) => (current + direction + slides.length) % slides.length); }
  function changeSideSlide(direction) { setSideSlide((current) => (current + direction + slides.length) % slides.length); }
  function chooseService(name) { setSelectedService(name); document.getElementById('book')?.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }); }
  function submit(event) {
    event.preventDefault();
    const subject = encodeURIComponent(`Forma 06 / ${selectedService || 'zapytanie o wizytę'}`);
    const body = encodeURIComponent(`Dzień dobry, proszę o kontakt w sprawie wizyty.\n\nUsługa: ${selectedService || 'do ustalenia'}\nSamochód: ${car || 'do ustalenia'}\nKontakt: ${contact}\nOpis: ${message || 'do omówienia'}\n\nProszę o propozycję terminu.`);
    setFormMessage('Otwieramy aplikację pocztową z przygotowaną wiadomością.');
    window.location.href = `mailto:serwis@forma06.example?subject=${subject}&body=${body}`;
  }
  const activeSlide = slides[slide];
  const sideActive = slides[sideSlide];

  return <div className={`config-site layout-${layout} font-${fontSize} speed-${speed} ${options.backgroundMotion ? 'motion-on' : 'motion-off'} ${panelOpen ? 'panel-open' : ''}`}>
    <header className="fixed-header" id="top"><button className="panel-trigger" type="button" aria-expanded={panelOpen} aria-controls="control-panel" onClick={() => setPanelOpen((value) => !value)}><span>{panelOpen ? '×' : '☰'}</span> UKŁADY <b>12</b></button><a className="fixed-brand" href="#top"><span className="fixed-brand__symbol">F<span>06</span></span><span>FORMA / AUTO SERWIS<small>KONFIGURATOR WWW</small></span></a><nav aria-label="Menu główne"><a href="#services">Usługi</a><a href="#process">Podejście</a><a href="#contact">Kontakt</a></nav><a className="fixed-cta" href="#book">Umów wizytę <span>↗</span></a></header>
    <div className="ambient" aria-hidden="true"><i className="ambient__orb ambient__orb--one"/><i className="ambient__orb ambient__orb--two"/><i className="ambient__ring ambient__ring--one"/><i className="ambient__ring ambient__ring--two"/><i className="ambient__spark ambient__spark--one">✳</i><i className="ambient__spark ambient__spark--two">✦</i><i className="ambient__dash ambient__dash--one"/><i className="ambient__dash ambient__dash--two"/></div>
    <div className={`panel-scrim ${panelOpen ? 'show' : ''}`} onClick={() => setPanelOpen(false)} aria-hidden="true"/>
    <aside className={`control-panel ${panelOpen ? 'open' : ''}`} id="control-panel" aria-label="Panel konfiguracji wyglądu"><div className="control-panel__head"><div><span className="panel-kicker">PANEL WYBORU / F06</span><h1>Ułóż to<br/><em>po swojemu.</em></h1><p>Zmiany widzisz od samej góry strony.</p></div><button type="button" className="panel-x" aria-label="Zamknij panel" onClick={() => setPanelOpen(false)}>×</button></div><section className="control-block"><div className="control-heading"><span>01</span> WYBIERZ UKŁAD <small>{layout} / 12</small></div><div className="preset-grid">{layoutOptions.map(([id, name, desc]) => <button type="button" key={id} className={`preset ${layout === id ? 'active' : ''}`} aria-pressed={layout === id} onClick={() => setLayout(id)}><span className={`preset__thumb preset__thumb--${id}`}><i/><b/><em/></span><span className="preset__label">{id} · {name}</span><small>{desc}</small></button>)}</div></section><section className="control-block control-block--options"><div className="control-heading"><span>02</span> ELEMENTY STRONY <small>10 OPCJI</small></div>{optionRows.map(([key, label, help]) => <label className="option-row" key={key}><span><b>{label}</b><small>{help}</small></span><input type="checkbox" checked={options[key]} onChange={() => toggle(key)}/><i aria-hidden="true"/></label>)}</section><section className="control-block typography-control"><div className="control-heading"><span>03</span> TYPOGRAFIA</div><div className="control-row"><div><b>Rozmiar głównej czcionki</b><small>Domyślnie większy</small></div><div className="font-choices">{[['small','A−'],['medium','A'],['large','A+']].map(([value, label]) => <button type="button" key={value} className={fontSize === value ? 'active' : ''} aria-pressed={fontSize === value} aria-label={`Ustaw rozmiar ${value}`} onClick={() => setFontSize(value)}>{label}</button>)}</div></div><div className="control-row"><div><b>Tempo animacji</b><small>Automatyczne przejścia</small></div><select value={speed} onChange={(event) => setSpeed(event.target.value)} aria-label="Tempo animacji"><option value="slow">Spokojne</option><option value="normal">Normalne</option><option value="fast">Szybkie</option></select></div></section><div className="panel-bottom"><button type="button" onClick={reset}>Przywróć ustawienia domyślne</button><span>FORMA 06 · 2026</span></div></aside>
    <main className="site-main" id="main">
      <section className="hero" aria-label="Warsztat samochodowy"><div className="hero__copy"><div className="hero__eyebrow"><i/> SERWIS SAMOCHODOWY <span>·</span> WARSZAWA</div><span className="hero__issue">F06 / DOBRY RUCH ZACZYNA SIĘ OD DIAGNOZY</span><h2 key={`hero-${slide}`}>{options.heroSlider ? activeSlide.title : <>Dobra<br/><em>forma.</em><br/>Dobre auto.</>}</h2><p>{options.heroSlider ? <>Zadbamy o sprawny powrót na drogę. <strong>Najpierw sprawdzamy, potem wyceniamy.</strong></> : 'Rzetelny serwis, jasny plan i naprawa dopiero po twojej zgodzie.'}</p><div className="hero__actions"><a className="action-button" href="#book">Umów wizytę <span>↗</span></a><a className="hero__text-link" href="#services">Poznaj zakres ↓</a></div>{options.heroSlider && <div className="hero-controls"><button type="button" aria-label="Poprzedni slajd" onClick={() => changeSlide(-1)}>←</button><div className="hero-dots">{slides.map((item, index) => <button type="button" key={item.src} className={slide === index ? 'active' : ''} aria-label={`Slajd ${index + 1}`} aria-pressed={slide === index} onClick={() => setSlide(index)}/>)}</div><span>0{slide + 1} / 0{slides.length}</span><button type="button" aria-label="Następny slajd" onClick={() => changeSlide(1)}>→</button></div>}<div className="hero__micro"><span>F06 / 01</span><i/> KONKRETNIE. PO LUDZKU.</div></div><div className="hero__picture"><img key={activeSlide.src} src={activeSlide.src} alt={activeSlide.alt} fetchPriority="high"/><div className="hero__shade"/><span className="hero__picture-tag">{options.heroSlider ? activeSlide.eyebrow : 'WARSZTAT / NAJPIERW SPRAWDZAMY'}</span><div className="hero__picture-copy"><span>WARSZTAT F06</span><b>CHECK <i>·</i> FIX <i>·</i> GO</b></div><div className="hero__badge"><span>NAJPIERW<br/>DIAGNOZA</span><b>F06</b></div><div className="hero__radar" aria-hidden="true"><i/><b>06</b></div></div></section>
      {options.highlights && <div className="highlight-bar"><span>JASNA DIAGNOZA <b>✳</b></span><span>KOSZT PRZED PRACĄ <b>✳</b></span><span>NAPRAWA PO TWOJEJ ZGODZIE <b>✳</b></span><span>JASNA DIAGNOZA <b>✳</b></span></div>}
      {options.filmstrip && <section className="film-strip" aria-label="Filmowy pasek zdjęć"><div className="film-strip__heading"><span>REEL / 35 MM</span><b>RZUT OKA NA WARSZTAT</b><span>FRAME 01—04</span></div><div className="film-strip__track">{[...slides,...slides].map((item,index)=><div className="film-frame" key={`${item.src}-${index}`}><img src={item.src} alt="" loading="lazy"/><span>F06 / 0{index%3+1}</span></div>)}</div></section>}
      <section className="services section" id="services"><div className="section-heading reveal"><span className="section-index">01 / CO ROBIMY</span><div><p className="eyebrow">WYBIERZ TEMAT — ALBO ZAPYTAJ</p><h2>Serwis w dobrym<br/><em>układzie.</em></h2></div><p className="section-intro">Nie wiesz, od czego zacząć? Opowiedz, co się dzieje. Znajdziemy właściwy pierwszy krok.</p></div><div className="service-grid">{serviceList.map((item)=><article className="service-card reveal" key={item.id}><div className="service-card__head"><span>{item.no} / 06</span><b>{item.icon}</b></div><h3>{item.title}</h3><p>{item.copy}</p><div className="service-card__foot"><span>{item.price}</span><button type="button" aria-label={`Wybierz usługę ${item.title}`} onClick={()=>chooseService(item.title)}>↗</button></div></article>)}</div><p className="price-note"><span>INFORMACJA /</span> Ceny są przykładowe. Dokładny koszt potwierdzamy po sprawdzeniu auta.</p></section>
      {options.pricing && <section className="pricing section" aria-labelledby="pricing-title"><div className="section-heading reveal"><span className="section-index">02 / ORIENTACYJNIE</span><div><p className="eyebrow">ZANIM PRZYJEDZIESZ</p><h2 id="pricing-title">Cennik bez<br/><em>niedomówień.</em></h2></div><p className="section-intro">Punkt odniesienia na start. Wycena zawsze zależy od modelu auta i zakresu prac.</p></div><div className="price-table">{serviceList.slice(0,5).map((item)=><div className="price-row" key={item.id}><span>{item.no}</span><b>{item.title}</b><small>{item.copy}</small><strong>{item.price}</strong><button type="button" aria-label={`Zapytaj o ${item.title}`} onClick={()=>chooseService(item.title)}>↗</button></div>)}</div><p className="price-note">Wszystkie ceny w tej makiecie są orientacyjne i przykładowe.</p></section>}
      {options.process && <section className="process-section" id="process"><div className="process__visual"><div className="process-wheel"><span>F06</span><i/><i/><b>JASNY PLAN / DOBRY RUCH</b></div><div className="process-sticker">NO<br/>GUESS<br/><em>WORK</em></div></div><div className="process__copy"><span className="section-index">03 / JAK PRACUJEMY</span><p className="eyebrow">NIC NA PRÓBĘ</p><h2>Sprawdźmy<br/><em>razem.</em></h2><p className="process__intro">Od pierwszego telefonu do odbioru auta wiesz, na jakim jesteśmy etapie. Żadnych dodatkowych prac bez uzgodnienia.</p><div className="process-list">{process.map(([n,title,copy])=><article className="process-row reveal" key={n}><span>{n}</span><div><h3>{title}</h3><p>{copy}</p></div><i>↗</i></article>)}</div></div></section>}
      {options.gallery && <section className="gallery section" aria-labelledby="gallery-title"><div className="section-heading reveal"><span className="section-index">04 / GALERIA</span><div><p className="eyebrow">WARSZTAT W KILKU KADRACH</p><h2 id="gallery-title">Zajrzyj<br/><em>do środka.</em></h2></div><p className="section-intro">Sekcja galerii włącza się i wyłącza jednym kliknięciem w panelu.</p></div><div className="gallery-grid">{slides.map((item,index)=><figure className={`gallery-card gallery-card--${index+1} reveal`} key={item.src}><img src={item.src} alt={item.alt} loading="lazy"/><figcaption><span>F06 / 0{index+1}</span><b>{item.eyebrow}</b></figcaption></figure>)}</div></section>}
      <section className="booking" id="book"><div className="booking__copy"><span className="section-index section-index--light">05 / KONTAKT</span><p className="eyebrow">COŚ STUKA? KONTROLKA SIĘ ŚWIECI?</p><h2>Powiedz,<br/>co <em>nie gra.</em></h2><p>Krótki opis wystarczy, żeby zacząć. Odpowiemy z propozycją terminu i pierwszymi wskazówkami.</p><div className="booking__phone"><span>WOLISZ ZADZWONIĆ?</span><a href="tel:+48555006006">+48 555 006 006 <b>↗</b></a><small>PON–PT / 08:00–17:00</small></div></div><form className="booking-form" onSubmit={submit}><div className="booking-form__head"><b>FORMULARZ WIZYTY</b><span>F06 / 05</span></div><label className="field">USŁUGA<select value={selectedService} onChange={(event)=>setSelectedService(event.target.value)}><option value="">Wybierz temat</option>{serviceList.map((item)=><option value={item.title} key={item.id}>{item.title}</option>)}</select></label><label className="field">MARKA I MODEL<input value={car} onChange={(event)=>setCar(event.target.value)} placeholder="np. Mazda 3"/></label><label className="field">TWÓJ KONTAKT<input required value={contact} onChange={(event)=>setContact(event.target.value)} placeholder="Telefon lub e-mail"/></label><label className="field">OPIS OBJAWU<textarea rows="3" value={message} onChange={(event)=>setMessage(event.target.value)} placeholder="Co zauważyłeś? Od kiedy?"/></label><button className="action-button booking-form__submit" type="submit">Przygotuj zapytanie <span>↗</span></button><p className="booking-form__notice" aria-live="polite">{formMessage||'Formularz otworzy wiadomość w aplikacji pocztowej.'}</p></form></section>
      {options.faq && <section className="faq section" id="faq"><div className="faq__heading reveal"><span className="section-index">06 / FAQ</span><p className="eyebrow">DOBRZE WIEDZIEĆ</p><h2>Proste<br/><em>odpowiedzi.</em></h2><p>Jeśli nie widzisz tu swojego pytania, po prostu do nas napisz.</p><a href="mailto:serwis@forma06.example">Napisz do serwisu ↗</a></div><div className="faq__list">{questions.map(([question,answer],index)=><details className="faq-item reveal" key={question} open={openFaq===index}><summary onClick={(event)=>{event.preventDefault();setOpenFaq(openFaq===index?-1:index);}}><span>0{index+1}</span><b>{question}</b><i>{openFaq===index?'−':'+'}</i></summary><p>{answer}</p></details>)}</div></section>}
      <section className="contact" id="contact"><div className="contact__map"><div className="map-grid"/><span className="map-line map-line--one"/><span className="map-line map-line--two"/><span className="map-line map-line--three"/><div className="map-marker"><b>F</b><small>06</small></div><span className="map-label">FORMA 06 / WARSZAWA</span><span className="map-coords">52°13' N<br/>21°00' E</span></div><div className="contact__info"><span className="section-index">07 / WARSZTAT</span><p className="eyebrow">W DRODZE? WPADNIJ.</p><h2>Serwis<br/><em>blisko.</em></h2><div className="contact__data"><div><small>ADRES / PRZYKŁADOWY</small><p>ul. Ruchu 6<br/>00-006 Warszawa</p><a href="https://maps.google.com/?q=Warszawa+ul+Ruchu+6" target="_blank" rel="noreferrer">Otwórz mapę ↗</a></div><div><small>GODZINY</small><p>Pon–Pt / 08:00–17:00<br/>Sob / po umówieniu<br/>Ndz / zamknięte</p></div></div><p className="contact__disclaimer">FORMA 06 TO PROJEKT DEMONSTRACYJNY. TELEFON, ADRES I CENY SĄ PRZYKŁADOWE.</p></div></section>
      <footer className="footer"><a className="footer-brand" href="#top"><span>F<span>06</span></span> FORMA / AUTO SERWIS</a><p>Sprawdzamy.<br/><em>Naprawiamy z głową.</em></p><div><a href="tel:+48555006006">+48 555 006 006</a><a href="mailto:serwis@forma06.example">SERWIS@FORMA06.EXAMPLE</a></div><small>© 2026 FORMA 06 · KONCEPCJA STRONY SERWISU · ZDJĘCIA WARSZTATOWE WYGENEROWANE CYFROWO</small></footer>
    </main>
    {options.sideSlider&&<aside className="side-slider" aria-label="Boczny slider warsztatu"><div className="side-slider__head"><span>F06 / KADR {sideSlide+1}</span><button type="button" aria-label="Zamknij boczny slider" onClick={()=>toggle('sideSlider')}>×</button></div><img key={sideActive.src} src={sideActive.src} alt={sideActive.alt} loading="lazy"/><div className="side-slider__foot"><span>0{sideSlide+1} / 03</span><div><button type="button" aria-label="Poprzedni kadr" onClick={()=>changeSideSlide(-1)}>←</button><button type="button" aria-label="Następny kadr" onClick={()=>changeSideSlide(1)}>→</button></div></div></aside>}
    {options.floatingCall&&<a className="floating-call" href="tel:+48555006006"><span className="floating-call__pulse"/> Zadzwoń do warsztatu <b>↗</b></a>}
  </div>;
}

createRoot(document.getElementById('root')).render(<React.StrictMode><App/></React.StrictMode>);
