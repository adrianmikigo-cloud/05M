import React, { useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import './style.css';

document.documentElement.classList.add('js');

const services = [
  { id: 'diagnostyka', num: '01', title: 'Diagnostyka komputerowa', tag: 'ODCZYT + TESTY', price: 'od 140 zł', icon: '⌁', copy: 'Odczytujemy błędy i sprawdzamy parametry. Dostajesz przyczynę, nie listę domysłów.' },
  { id: 'mechanika', num: '02', title: 'Mechanika pojazdowa', tag: 'NAPRAWA', price: 'wycena po oględzinach', icon: '↗', copy: 'Silnik, układ hamulcowy, zawieszenie i napęd. Zakres ustalamy przed rozpoczęciem pracy.' },
  { id: 'przeglad', num: '03', title: 'Serwis okresowy', tag: 'OLEJ + FILTRY', price: 'od 220 zł', icon: '◉', copy: 'Wymiana oleju i filtrów wraz z kontrolą podstawowych układów samochodu.' },
  { id: 'klima', num: '04', title: 'Klimatyzacja', tag: 'KOMFORT', price: 'od 190 zł', icon: '❋', copy: 'Kontrola i serwis klimatyzacji. Najpierw sprawdzamy szczelność i stan układu.' },
];
const steps = [
  { n: '01', title: 'Zbieramy objawy', text: 'Krótka rozmowa daje nam kontekst. Co, kiedy i w jakich warunkach słychać?' },
  { n: '02', title: 'Mierzymy, sprawdzamy', text: 'Łączymy diagnostykę z oględzinami. Każdy test ma pomóc znaleźć konkretną przyczynę.' },
  { n: '03', title: 'Ustalamy plan', text: 'Omawiamy priorytety i koszt. Bez twojego potwierdzenia nie dokładamy prac.' },
];
const faqs = [
  ['Jak szybko dostanę wycenę?', 'Po wstępnej rozmowie podamy orientacyjny zakres. Dokładny koszt potwierdzimy po sprawdzeniu samochodu.'],
  ['Czy naprawiacie auta wszystkich marek?', 'Obsługujemy większość popularnych samochodów osobowych. Przy nietypowym modelu potwierdzimy dostępność przed wizytą.'],
  ['Czy mogę przyjechać bez rezerwacji?', 'Najlepiej wcześniej zadzwonić. Dzięki temu sprawdzimy dostępność stanowiska i przygotujemy się na twoją wizytę.'],
];

function App() {
  const [selected, setSelected] = useState('');
  const [contact, setContact] = useState('');
  const [car, setCar] = useState('');
  const [message, setMessage] = useState('');
  const [sent, setSent] = useState(false);
  const [faqOpen, setFaqOpen] = useState(0);

  useEffect(() => {
    const nodes = document.querySelectorAll('.reveal');
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) {
      nodes.forEach((node) => node.classList.add('is-visible'));
      return;
    }
    const observer = new IntersectionObserver((entries, instance) => entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        instance.unobserve(entry.target);
      }
    }), { threshold: 0.12 });
    nodes.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, []);

  function selectService(id) {
    setSelected(id);
    document.querySelector('#rezerwacja')?.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
  }

  function submitRequest(event) {
    event.preventDefault();
    const name = services.find((service) => service.id === selected)?.title || 'Konsultacja';
    const subject = encodeURIComponent(`Stacja 02 — ${name}`);
    const body = encodeURIComponent(`Dzień dobry, proszę o kontakt w sprawie wizyty.\n\nUsługa: ${name}\nSamochód: ${car || 'do ustalenia'}\nKontakt: ${contact}\nOpis: ${message || 'do omówienia'}\n\nProszę o potwierdzenie terminu i orientacyjnego kosztu.`);
    setSent(true);
    window.location.href = `mailto:kontakt@stacja02.example?subject=${subject}&body=${body}`;
  }

  return <>
    <div className="notice"><span><i className="live-dot"/> SERWIS OTWARTY · WARSZAWA</span><span className="notice__sample">MAKIETA — DANE KONTAKTOWE SĄ PRZYKŁADOWE</span><a href="tel:+48220000202">+48 22 000 02 02 <b>↗</b></a></div>
    <header className="site-header" id="top">
      <a className="logo" href="#top" aria-label="Stacja 02 — strona główna"><span className="logo__mark"><svg viewBox="0 0 32 32" aria-hidden="true"><path d="M18 3 5 18h10l-2 11 15-18H18z"/></svg></span><span className="logo__type">STACJA <b>02</b><small>WARSZTAT SAMOCHODOWY</small></span></a>
      <nav aria-label="Menu główne"><a href="#serwis">Serwis</a><a href="#metoda">Nasza metoda</a><a href="#faq">FAQ</a><a href="#kontakt">Kontakt</a></nav>
      <a className="header-button" href="#rezerwacja">Umów wizytę <span>↗</span></a>
    </header>
    <main id="main">
      <section className="hero" aria-labelledby="hero-title">
        <div className="hero__image"><img src="/05M/mechanik02/images/garage-night.jpg" alt="Mechanik diagnozuje samochód w nowoczesnym warsztacie" fetchPriority="high"/><div className="hero__image-shade"/><div className="image-label"><span className="image-label__dot"/> STACJA 02 / SERWIS WARSZAWA</div><div className="image-counter"><span>01</span> / 04</div></div>
        <div className="hero__content"><p className="eyebrow"><span>PRECYZJA ZAMIAST PRZYPUSZCZEŃ</span><i/></p><h1 id="hero-title">Najpierw<br/><span>pomiar.</span><br/>Potem<br/><span>naprawa.</span></h1><p className="hero__intro">Nowoczesny serwis, który szuka przyczyny, zanim sięgnie po części. Ty wiesz, co robimy — i za ile.</p><div className="hero__actions"><a className="button button--lime" href="#rezerwacja">Umów diagnostykę <span>↗</span></a><a className="text-link" href="#serwis">Zobacz zakres <span>↓</span></a></div><div className="hero__bottom"><span>01 / 03</span><div className="hero__progress"><i/></div><span>NAJPIERW SŁUCHAMY</span></div></div>
      </section>
      <div className="marquee" aria-label="Diagnozujemy, tłumaczymy, naprawiamy"><div><span>DIAGNOZUJEMY</span><b>✳</b><span>TŁUMACZYMY</span><b>✳</b><span>NAPRAWIAMY</span><b>✳</b><span>DIAGNOZUJEMY</span><b>✳</b><span>TŁUMACZYMY</span><b>✳</b><span>NAPRAWIAMY</span><b>✳</b></div></div>
      <section className="services section-wrap" id="serwis">
        <div className="section-title reveal"><div className="section-title__meta"><span>01</span><i/> CO ROBIMY</div><div className="section-title__main"><h2>Konkretny serwis.<br/><em>Bez niespodzianek.</em></h2><p>Przejrzysty zakres, rzetelna robota i informacja, co jest naprawdę pilne.</p></div></div>
        <div className="service-grid">{services.map((service) => <article className="service-card reveal" key={service.id}><div className="service-card__head"><span>{service.num} / 04</span><span className="service-card__icon" aria-hidden="true">{service.icon}</span></div><p className="service-card__tag">{service.tag}</p><h3>{service.title}</h3><p className="service-card__copy">{service.copy}</p><div className="service-card__bottom"><span>{service.price}</span><button type="button" aria-label={`Zapytaj o: ${service.title}`} onClick={() => selectService(service.id)}>↗</button></div></article>)}</div>
        <p className="price-note"><span>INFO / 01</span> Podane ceny są orientacyjne. Przed naprawą zawsze akceptujesz koszt.</p>
      </section>
      <section className="method" id="metoda"><div className="method__side"><span className="vertical-label">NASZ PROCES / 3 ETAPY</span><div className="method__badge"><svg viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="47"/><path d="M56 12 30 53h19l-5 35 28-47H51z"/></svg><b>NO<br/>GUESS<br/>WORK</b></div></div><div className="method__content"><div className="section-title__meta section-title__meta--light"><span>02</span><i/> JAK PRACUJEMY</div><h2>Więcej danych.<br/><em>Mniej zgadywania.</em></h2><p className="method__lead">Nie wymieniamy na próbę. Sprawdzamy kilka tropów, rozmawiamy o wyniku i dopiero wtedy rekomendujemy kolejny krok.</p><div className="steps">{steps.map((step) => <article className="step reveal" key={step.n}><span>{step.n}</span><div><h3>{step.title}</h3><p>{step.text}</p></div><i>↗</i></article>)}</div><a className="outline-link" href="#rezerwacja">Poznajmy objawy twojego auta <span>↗</span></a></div></section>
      <section className="numbers" aria-label="Zasady serwisu"><div><b>00</b><span>NAPRAW<br/>W CIEMNO</span></div><div><b>100<span>%</span></b><span>JASNEJ<br/>WYCENY</span></div><div><b>1:1</b><span>KONTAKT Z<br/>MECHANIKIEM</span></div><p>BEZ TWOJEJ ZGODY<br/>NIE RUSZAMY DALEJ.</p></section>
      <section className="booking" id="rezerwacja"><div className="booking__intro"><div className="section-title__meta section-title__meta--light"><span>03</span><i/> NASTĘPNY KROK</div><p className="eyebrow">POWIEDZ NAM, CO SŁYCHAĆ</p><h2>Jedna rozmowa<br/>może oszczędzić<br/><em>sporo części.</em></h2><p className="booking__lead">Zostaw kontakt i kilka słów o samochodzie. Wrócimy z propozycją pierwszego kroku.</p><div className="booking__direct"><span>WOLISZ ZADZWONIĆ?</span><a href="tel:+48220000202">+48 22 000 02 02 <b>↗</b></a><small>PN–PT · 08:00–18:00</small></div></div><form className="booking-form" onSubmit={submitRequest}><div className="booking-form__heading"><b>FORMULARZ WIZYTY</b><span>ST / 02</span></div><label className="form-field">WYBIERZ USŁUGĘ<select value={selected} onChange={(event) => setSelected(event.target.value)}><option value="">Wybierz temat rozmowy</option>{services.map((service) => <option value={service.id} key={service.id}>{service.title}</option>)}</select></label><label className="form-field">MARKA I MODEL<input value={car} onChange={(event) => setCar(event.target.value)} placeholder="np. Volvo V60"/></label><label className="form-field">JAK SIĘ SKONTAKTOWAĆ?<input required value={contact} onChange={(event) => setContact(event.target.value)} placeholder="Telefon lub e-mail"/></label><label className="form-field">CO ZAUWAŻYŁEŚ?<textarea rows="3" value={message} onChange={(event) => setMessage(event.target.value)} placeholder="Objaw, kontrolka, nietypowy dźwięk…"/></label><button className="button button--lime booking-form__submit" type="submit">Przygotuj zapytanie <span>↗</span></button><p className="booking-form__note" aria-live="polite">{sent ? 'Otwieramy aplikację pocztową. Wiadomość wyślesz po sprawdzeniu jej treści.' : 'Kliknięcie otworzy twoją aplikację pocztową z przygotowaną wiadomością.'}</p></form></section>
      <section className="faq section-wrap" id="faq"><div className="faq__top reveal"><div className="section-title__meta"><span>04</span><i/> DOBRZE WIEDZIEĆ</div><div className="faq__title"><h2>Jasne zasady.<br/><em>Proste odpowiedzi.</em></h2><p>Masz inne pytanie? Chętnie porozmawiamy.</p></div></div><div className="faq__list">{faqs.map(([question, answer], index) => <details className="faq-item reveal" key={question} open={faqOpen === index}><summary onClick={(event) => { event.preventDefault(); setFaqOpen(faqOpen === index ? -1 : index); }}><span>0{index + 1}</span><b>{question}</b><i>{faqOpen === index ? '−' : '+'}</i></summary><p>{answer}</p></details>)}</div></section>
      <section className="contact" id="kontakt"><div className="contact__graphic"><div className="contact__grid"/><div className="contact__pin"><svg viewBox="0 0 40 40" aria-hidden="true"><path d="M20 3 5 34h12l-2 7 20-25H23l4-13z"/></svg></div><span className="contact__coords">52°13' N<br/>21°00' E</span><span className="contact__address">STACJA 02<br/>WARSZAWA · PL</span><div className="contact__orbit"/></div><div className="contact__details"><div className="section-title__meta"><span>05</span><i/> TU NAS ZNAJDZIESZ</div><p className="eyebrow">WARSZTAT / WARSZAWA</p><h2>Wpadnij<br/>na <em>stację.</em></h2><div className="contact__columns"><div><small>ADRES</small><p>ul. Przykładowa 24<br/>00-001 Warszawa</p><a href="https://maps.google.com/?q=Warszawa+ul+Przykladowa+24" target="_blank" rel="noreferrer">Otwórz mapę ↗</a></div><div><small>GODZINY</small><p>Pon–Pt · 08:00–18:00<br/>Sob · 09:00–13:00<br/>Ndz · zamknięte</p></div></div><p className="sample-warning">PROJEKT DEMONSTRACYJNY · ADRES, TELEFON, GODZINY I CENY SĄ FIKCYJNE.</p></div></section>
    </main>
    <footer className="footer"><a className="logo logo--footer" href="#top"><span className="logo__mark"><svg viewBox="0 0 32 32" aria-hidden="true"><path d="M18 3 5 18h10l-2 11 15-18H18z"/></svg></span><span className="logo__type">STACJA <b>02</b><small>WARSZTAT SAMOCHODOWY</small></span></a><p>Rozumiemy maszyny.<br/><em>Szanujemy twój czas.</em></p><a className="footer__mail" href="mailto:kontakt@stacja02.example">KONTAKT@STACJA02.EXAMPLE ↗</a><small>© 2026 STACJA 02 · MAKIETA SERWISU · WIZUALIZACJA WARSZTATU WYGENEROWANA CYFROWO</small></footer>
    <a className="mobile-booking" href="#rezerwacja">Umów wizytę <span>↗</span></a>
  </>;
}

createRoot(document.getElementById('root')).render(<React.StrictMode><App /></React.StrictMode>);
