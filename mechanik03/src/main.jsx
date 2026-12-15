import React, { useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import './style.css';

document.documentElement.classList.add('js');

const services = [
  { id: 'przeglad', no: '01', icon: '◉', name: 'Przegląd i olej', short: 'Mały serwis, duży spokój.', copy: 'Olej, filtry, płyny i szybki przegląd auta przed trasą albo po prostu na czas.', price: 'od 190 zł' },
  { id: 'hamulce', no: '02', icon: '✳', name: 'Hamulce', short: 'Tu nie ma miejsca na „chyba”.', copy: 'Sprawdzimy klocki, tarcze i cały układ. Powiemy, co wymienić teraz, a co może poczekać.', price: 'od 150 zł' },
  { id: 'diagnostyka', no: '03', icon: '⌁', name: 'Diagnostyka', short: 'Kontrolka? Zajmiemy się tym.', copy: 'Odczyt błędów połączony z oględzinami i testem. Szukamy przyczyny, nie zgadujemy.', price: 'od 130 zł' },
  { id: 'zawieszenie', no: '04', icon: '↕', name: 'Zawieszenie', short: 'Mniej stuków, więcej drogi.', copy: 'Sprawdzamy luzy i zużycie elementów. Po kontroli dostajesz plan i wycenę.', price: 'wycena po kontroli' },
  { id: 'klimatyzacja', no: '05', icon: '❋', name: 'Klimatyzacja', short: 'Świeży chłód, bez ściemy.', copy: 'Kontrola szczelności i serwis układu. Najpierw sprawdzamy, co naprawdę jest potrzebne.', price: 'od 190 zł' },
  { id: 'opony', no: '06', icon: '◎', name: 'Koła i opony', short: 'Gotowe na zmianę sezonu.', copy: 'Wymiana, wyważanie i kontrola stanu opon. Rezerwujemy godzinę, żebyś nie czekał.', price: 'od 100 zł' },
];
const processSteps = [
  { id: '01', title: 'Opowiadasz', copy: 'Co stuka, kiedy świeci i od jak dawna? Zwykłe słowa wystarczą.' },
  { id: '02', title: 'Sprawdzamy', copy: 'Zaglądamy, mierzymy i pokazujemy, co znaleźliśmy. Bez wróżenia z fusów.' },
  { id: '03', title: 'Ustalamy', copy: 'Dostajesz zakres i koszt. Ty mówisz „robimy” — my bierzemy się do pracy.' },
];
const questions = [
  ['Czy muszę wiedzieć, co dokładnie jest zepsute?', 'Nie. Opisz objawy własnymi słowami, a my sprawdzimy samochód i wyjaśnimy, co się dzieje.'],
  ['Czy mogę poczekać na miejscu?', 'Przy krótkich usługach możemy umówić konkretną godzinę. Przy większej naprawie ustalimy wygodny termin odbioru.'],
  ['Czy podane ceny są ostateczne?', 'To przykładowe ceny startowe. Przed pracą potwierdzimy koszt po sprawdzeniu modelu auta i zakresu naprawy.'],
  ['Jak umówić wizytę?', 'Zadzwoń albo wypełnij krótkie zapytanie. Wrócimy z propozycją terminu i potwierdzimy szczegóły.'],
];

function App() {
  const [selected, setSelected] = useState('');
  const [vehicle, setVehicle] = useState('');
  const [contact, setContact] = useState('');
  const [issue, setIssue] = useState('');
  const [notice, setNotice] = useState('');
  const [activeQuestion, setActiveQuestion] = useState(0);

  useEffect(() => {
    const blocks = document.querySelectorAll('.reveal');
    if (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      blocks.forEach((block) => block.classList.add('shown'));
      return;
    }
    const observer = new IntersectionObserver((entries, currentObserver) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('shown');
          currentObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    blocks.forEach((block) => observer.observe(block));
    return () => observer.disconnect();
  }, []);

  function pickService(id) {
    setSelected(id);
    document.getElementById('umow')?.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
  }

  function sendRequest(event) {
    event.preventDefault();
    const serviceName = services.find((service) => service.id === selected)?.name || 'Konsultacja';
    const subject = encodeURIComponent(`Dobra Robota — ${serviceName}`);
    const body = encodeURIComponent(`Cześć! Proszę o kontakt w sprawie wizyty.\n\nUsługa: ${serviceName}\nSamochód: ${vehicle || 'do ustalenia'}\nKontakt: ${contact}\nCo się dzieje: ${issue || 'opowiem przez telefon'}\n\nProszę o propozycję terminu.`);
    setNotice('Otwieramy pocztę z gotowym zapytaniem. Termin potwierdzimy po rozmowie.');
    window.location.href = `mailto:czesc@dobrarobota.example?subject=${subject}&body=${body}`;
  }

  return <>
    <div className="topline"><span>DR / 03 <b>·</b> SERWIS Z DOBRĄ ENERGIĄ</span><span className="topline__sample">PROJEKT PRZYKŁADOWY · DANE FIKCYJNE</span><a href="tel:+48120003003">Zadzwoń: 12 000 30 03 <i>↗</i></a></div>
    <header className="header" id="top"><a className="wordmark" href="#top" aria-label="Dobra Robota, strona główna"><span className="wordmark__badge">DR<span>03</span></span><span>DOBRA<br/><b>ROBOTA</b></span></a><nav aria-label="Nawigacja główna"><a href="#uslugi">Co robimy</a><a href="#zasady">Nasze zasady</a><a href="#pytania">Pytania</a><a href="#adres">Gdzie jesteśmy</a></nav><a className="header__button" href="#umow">Umów wizytę <span>↗</span></a></header>
    <main id="main">
      <section className="hero" aria-labelledby="title"><div className="hero__copy"><div className="hero__eyebrow"><span className="spark">✳</span> NIEZALEŻNY SERWIS / KRAKÓW</div><h1 id="title">Dobra<br/><i>robota.</i><br/>Dobre<br/>auto.</h1><p>Bez wielkich słów. Mówimy, co znaleźliśmy, ustalamy koszt i robimy to porządnie.</p><div className="hero__buttons"><a className="button button--yellow" href="#umow">Umów wizytę <span>↘</span></a><a className="hero__phone" href="tel:+48120003003">Albo zadzwoń <b>↗</b></a></div><div className="hero__sticker"><span>NAPRAWIAMY<br/>Z GŁOWĄ</span><b>DR</b><small>SERWIS 03</small></div><div className="hero__index"><span>03</span><i/> MECHANIKA PO LUDZKU</div></div><div className="hero__visual"><img src="/05M/mechanik03/images/workshop-day.jpg" alt="Mechanik serwisuje samochód w jasnym warsztacie" fetchPriority="high"/><div className="hero__photo-tag">WARSZTAT / DZIEŃ DOBRY</div><span className="hero__vertical">NIEZALEŻNY SERWIS SAMOCHODOWY</span><div className="hero__caption">DOBRE AUTO<br/>TO SPOKOJNA GŁOWA<span>✳</span></div></div></section>
      <div className="ribbon" aria-label="Mówimy wprost, naprawiamy porządnie"><div><span>MÓWIMY WPROST</span><b>✳</b><span>NAPRAWIAMY PORZĄDNIE</span><b>✳</b><span>ODDAJEMY NA CZAS</span><b>✳</b><span>MÓWIMY WPROST</span><b>✳</b><span>NAPRAWIAMY PORZĄDNIE</span><b>✳</b><span>ODDAJEMY NA CZAS</span><b>✳</b></div></div>
      <section className="services section" id="uslugi"><div className="section-heading reveal"><div className="heading-mark">01 <span> / NASZ WARSZTAT</span></div><div><p className="kicker">CO MOŻEMY ZROBIĆ?</p><h2>Małe rzeczy.<br/><em>Duży spokój.</em></h2></div><p className="section-heading__text">Od szybkiej wymiany oleju po szukanie usterki, która nie daje ci spokoju. Zaczynamy od sprawdzenia.</p></div><div className="service-grid">{services.map((service) => <article className="service-card reveal" key={service.id}><div className="service-card__head"><span>{service.no} / 06</span><b aria-hidden="true">{service.icon}</b></div><p className="service-card__tag">{service.short}</p><h3>{service.name}</h3><p className="service-card__copy">{service.copy}</p><div className="service-card__foot"><span>{service.price}</span><button type="button" aria-label={`Zapytaj o ${service.name}`} onClick={() => pickService(service.id)}>↗</button></div></article>)}</div><p className="service-note"><span>WARTO WIEDZIEĆ</span> Cennik jest przykładowy. Przed rozpoczęciem pracy zawsze zatwierdzasz koszt.</p></section>
      <section className="manifesto" id="zasady"><div className="manifesto__top"><span className="heading-mark">02 <span> / PO NASZEMU</span></span><span className="manifesto__seal">✳</span></div><div className="manifesto__main"><div><p className="kicker">DOBRA ROBOTA TO NIE PRZYPADEK</p><h2>Najpierw<br/>człowiek.<br/><em>Potem klucz.</em></h2><p className="manifesto__lead">Możesz nie wiedzieć, co stuka. Od tego jesteśmy my. Słuchamy, sprawdzamy i tłumaczymy bez mechanicznego żargonu.</p><a className="manifesto__link" href="#umow">Opowiedz, co się dzieje <b>↘</b></a></div><div className="process">{processSteps.map((step) => <article className="process-card reveal" key={step.id}><span>{step.id}</span><div><h3>{step.title}</h3><p>{step.copy}</p></div><i>✳</i></article>)}<div className="process__note">NASZA ZASADA NR 1 <b>RZECZY USTALONE = RZECZY ZROBIONE.</b></div></div></div></section>
      <section className="quote-band"><div className="quote-band__symbol">„</div><p>Samochód to nie zagadka.<br/><em>Znajdźmy, co mu dolega.</em></p><span>DOBRA ROBOTA / ZASADA 03</span></section>
      <section className="booking" id="umow"><div className="booking__intro"><span className="heading-mark heading-mark--light">03 <span> / ZACZNIJMY OD ROZMOWY</span></span><p className="kicker">NIE MUSISZ ZNAĆ NAZWY CZĘŚCI</p><h2>Powiedz,<br/>co <em>słyszysz.</em></h2><p>Stuk, kontrolka, dziwny zapach? Zostaw kontakt i opisz sprawę. Resztę ustalimy razem.</p><div className="booking__call"><span>WOLISZ ZADZWONIĆ?</span><a href="tel:+48120003003">12 000 30 03 <b>↗</b></a><small>PON–PT / 08:00–17:00</small></div></div><form className="booking-form" onSubmit={sendRequest}><div className="booking-form__heading"><span>SZYBKIE ZAPYTANIE</span><b>DR / 03</b></div><label className="field">JAKI SERWIS CIĘ INTERESUJE?<select value={selected} onChange={(event) => setSelected(event.target.value)}><option value="">Wybierz temat (lub konsultację)</option>{services.map((service) => <option value={service.id} key={service.id}>{service.name}</option>)}</select></label><label className="field">AUTO<input value={vehicle} onChange={(event) => setVehicle(event.target.value)} placeholder="Marka i model"/></label><label className="field">TWÓJ TELEFON LUB E-MAIL<input required value={contact} onChange={(event) => setContact(event.target.value)} placeholder="Gdzie mamy odpisać?"/></label><label className="field">CO SIĘ DZIEJE?<textarea rows="3" value={issue} onChange={(event) => setIssue(event.target.value)} placeholder="Opisz objaw, kiedy się pojawia…"/></label><button className="button button--yellow booking-form__submit" type="submit">Przygotuj wiadomość <span>↗</span></button><p className="booking-form__notice" aria-live="polite">{notice || 'Otworzymy aplikację pocztową z gotowym zapytaniem.'}</p></form></section>
      <section className="faq section" id="pytania"><div className="faq__heading reveal"><span className="heading-mark">04 <span> / SZYBKIE ODPOWIEDZI</span></span><p className="kicker">JESZCZE COŚ?</p><h2>To <em>proste.</em></h2><p>Jeżeli nie znalazłeś odpowiedzi — jesteśmy pod telefonem.</p><a href="mailto:czesc@dobrarobota.example">Napisz do nas ↗</a></div><div className="faq__list">{questions.map(([question, answer], index) => <details className="faq-item reveal" key={question} open={activeQuestion === index}><summary onClick={(event) => { event.preventDefault(); setActiveQuestion(activeQuestion === index ? -1 : index); }}><span>0{index + 1}</span><b>{question}</b><i>{activeQuestion === index ? '−' : '+'}</i></summary><p>{answer}</p></details>)}</div></section>
      <section className="contact" id="adres"><div className="contact__map" aria-hidden="true"><div className="map-grid"/><span className="map-street map-street--one"/><span className="map-street map-street--two"/><span className="map-block map-block--one"/><span className="map-block map-block--two"/><div className="map-pin">DR<small>03</small></div><span className="map-label">UL. DOBREJ ROBOTY</span><span className="map-coords">50.0614° N<br/>19.9366° E</span><div className="map-sign">TUTAJ<br/>SKRĘĆ <b>↘</b></div></div><div className="contact__info"><span className="heading-mark">05 <span> / CZEKAMY NA CIEBIE</span></span><p className="kicker">WARSZTAT / KRAKÓW</p><h2>Wpadnij.<br/><em>Pogadamy.</em></h2><div className="contact__columns"><div><small>ADRES</small><p>ul. Przykładowa 3<br/>30-001 Kraków</p><a href="https://maps.google.com/?q=Krakow+ul+Przykladowa+3" target="_blank" rel="noreferrer">Zobacz mapę ↗</a></div><div><small>GODZINY</small><p>Pon–Pt / 08:00–17:00<br/>Sobota / po umówieniu<br/>Niedziela / odpoczywamy</p></div></div><p className="contact__disclaimer">DOBRA ROBOTA TO PROJEKT DEMONSTRACYJNY. DANE ADRESOWE, TELEFON, GODZINY I CENY SĄ PRZYKŁADOWE.</p></div></section>
    </main>
    <footer className="footer"><a className="wordmark wordmark--footer" href="#top"><span className="wordmark__badge">DR<span>03</span></span><span>DOBRA<br/><b>ROBOTA</b></span></a><p>Dobra robota.<br/><em>Spokojna droga.</em></p><div><a href="tel:+48120003003">12 000 30 03</a><a href="mailto:czesc@dobrarobota.example">CZESC@DOBRAROBOTA.EXAMPLE</a></div><small>© 2026 DOBRA ROBOTA · MAKIETA SERWISU · ZDJĘCIE WARSZTATU WYGENEROWANE CYFROWO</small></footer>
    <a className="mobile-cta" href="#umow">Umów wizytę <span>↗</span></a>
  </>;
}

createRoot(document.getElementById('root')).render(<React.StrictMode><App /></React.StrictMode>);
