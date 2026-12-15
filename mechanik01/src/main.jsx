import React, { useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import './style.css';

document.documentElement.classList.add('js');

const photo = '/05M/mechanik01/images/mechanic.jpg';
const services = [
  { id: 'przeglad', number: '01', name: 'Serwis olejowy', category: 'PODSTAWOWA OBSŁUGA', price: 'od 180 zł', time: 'ok. 1 godz.', description: 'Olej, filtry i szybki przegląd najważniejszych punktów auta.' },
  { id: 'hamulce', number: '02', name: 'Hamulce i zawieszenie', category: 'BEZPIECZEŃSTWO', price: 'wycena po kontroli', time: 'po diagnozie', description: 'Sprawdzimy luzy, klocki, tarcze i powiemy, co wymaga uwagi.' },
  { id: 'diagnostyka', number: '03', name: 'Diagnostyka komputerowa', category: 'KONTROLKI I BŁĘDY', price: 'od 120 zł', time: 'ok. 45 min', description: 'Odczyt błędów, test podstawowych parametrów i jasne omówienie wyniku.' },
  { id: 'klimatyzacja', number: '04', name: 'Klimatyzacja', category: 'KOMFORT', price: 'od 180 zł', time: 'ok. 1 godz.', description: 'Kontrola układu, szczelności i wydajności. Zakres potwierdzimy przed startem.' },
  { id: 'opony', number: '05', name: 'Opony i geometria', category: 'SEZONOWO', price: 'od 100 zł', time: 'zależnie od auta', description: 'Wymiana kół, wyważanie oraz sprawdzenie ustawienia zawieszenia.' },
  { id: 'silnik', number: '06', name: 'Silnik i rozrząd', category: 'NAPRAWA', price: 'wycena po diagnozie', time: 'ustalamy razem', description: 'Najpierw szukamy przyczyny. Potem przedstawiamy plan i koszt naprawy.' },
];
const steps = [
  ['01', 'Mówisz, co się dzieje', 'Opisz objawy przez telefon lub w formularzu. Nie musisz znać fachowych nazw.'],
  ['02', 'Sprawdzamy i wyceniamy', 'Oglądamy auto, wyjaśniamy wynik i podajemy koszt przed rozpoczęciem prac.'],
  ['03', 'Decydujesz', 'Naprawiamy dopiero po twojej zgodzie. Po odbiorze omawiamy, co zostało zrobione.'],
];
const faqs = [
  ['Czy diagnoza od razu oznacza naprawę?', 'Nie. Najpierw ustalamy przyczynę i przedstawiamy koszt. Pracę zaczynamy dopiero po twojej akceptacji.'],
  ['Czy mogę poczekać na miejscu?', 'Przy krótkich usługach możemy umówić konkretną godzinę. Przy dłuższych naprawach ustalimy odbiór auta indywidualnie.'],
  ['Czy obsługujecie każdą markę?', 'Serwisujemy popularne samochody osobowe i dostawcze. Przy nietypowym modelu potwierdzimy zakres przed wizytą.'],
  ['Czy ceny na stronie są ostateczne?', 'Nie — są orientacyjne i przykładowe. Ostateczna wycena zależy od modelu, części i zakresu prac.'],
];

function App() {
  const [selectedService, setSelectedService] = useState('');
  const [make, setMake] = useState('');
  const [model, setModel] = useState('');
  const [date, setDate] = useState('');
  const [contact, setContact] = useState('');
  const [details, setDetails] = useState('');
  const [status, setStatus] = useState('');
  const [openFaq, setOpenFaq] = useState(0);
  const minDate = new Date(Date.now() - new Date().getTimezoneOffset() * 60000).toISOString().slice(0, 10);

  useEffect(() => {
    const elements = document.querySelectorAll('.reveal');
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) {
      elements.forEach((element) => element.classList.add('in-view'));
      return;
    }
    const observer = new IntersectionObserver((entries, instance) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in-view');
          instance.unobserve(entry.target);
        }
      });
    }, { threshold: 0.13 });
    elements.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);

  function chooseService(id) {
    setSelectedService(id);
    document.getElementById('termin')?.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
  }

  function sendRequest(event) {
    event.preventDefault();
    const service = services.find((item) => item.id === selectedService)?.name ?? 'Konsultacja / dobór usługi';
    const subject = encodeURIComponent(`Punkt Mechanika · ${service}`);
    const body = encodeURIComponent(`Dzień dobry, proszę o kontakt w sprawie wizyty.\n\nUsługa: ${service}\nSamochód: ${make} ${model}\nPreferowany termin: ${date || 'do ustalenia'}\nKontakt: ${contact}\nOpis: ${details || 'do omówienia telefonicznie'}\n\nProszę o potwierdzenie terminu i orientacyjnej wyceny.`);
    setStatus('Otwieramy wiadomość. Termin potwierdzimy po sprawdzeniu dostępności.');
    window.location.href = `mailto:serwis@punktmechanika.example?subject=${subject}&body=${body}`;
  }

  return (
    <>
      <div className="utility"><span>PUNKT MECHANIKA <i>·</i> SERWIS BEZ ZGADYWANIA</span><a href="tel:+48585550101">+48 585 550 101</a><span className="utility__hours">PN–PT 08:00–17:00</span></div>
      <header className="header" id="top"><a className="brand" href="#top" aria-label="Punkt Mechanika — początek"><span className="brand__icon">P<span>01</span></span><span>PUNKT<br/><b>MECHANIKA</b></span></a><nav aria-label="Nawigacja główna"><a href="#uslugi">Usługi</a><a href="#proces">Jak pracujemy</a><a href="#warsztat">Warsztat</a><a href="#kontakt">Kontakt</a></nav><a className="header__cta" href="#termin">Umów wizytę <span>↗</span></a></header>
      <main id="main">
        <section className="hero" aria-labelledby="hero-title"><div className="hero__copy"><p className="eyebrow"><span className="status-dot"/>WARSZTAT · GDAŃSK · ZAPISY OTWARTE</p><h1 id="hero-title">Auto<br/>mówi.<br/><em>My słuchamy.</em></h1><p className="hero__lead">Rzetelna diagnoza, konkretna wycena i naprawa dopiero po twojej zgodzie.</p><a className="button button--orange" href="#termin">Opowiedz, co się dzieje <b>↘</b></a><div className="hero__proof"><span>01 <small>NAJPIERW DIAGNOZA</small></span><i/><span>02 <small>POTEM WYCENA</small></span><i/><span>03 <small>TY DECYDUJESZ</small></span></div></div><figure className="hero__photo"><img src={photo} alt="Mechanik sprawdza samochód podniesiony na podnośniku w warsztacie" fetchPriority="high"/><span className="hero__tag">SERWIS Z GŁOWĄ</span><a href="https://www.pexels.com/photo/a-mechanic-inspecting-a-vehicle-8986070/" target="_blank" rel="noreferrer">Artem Podrez / Pexels ↗</a><div className="hero__disc">DOBRA<br/>ROBOta<span>01</span></div></figure><span className="hero__side">ZANIM COŚ WYMIENIMY — SPRAWDZIMY.</span></section>

        <div className="ticker" aria-hidden="true"><div><span>jasna diagnoza</span><b>✳</b><span>uczciwa wycena</span><b>✳</b><span>naprawa po twojej zgodzie</span><b>✳</b><span>jasna diagnoza</span><b>✳</b><span>uczciwa wycena</span><b>✳</b><span>naprawa po twojej zgodzie</span><b>✳</b></div></div>

        <section className="services section" id="uslugi" aria-labelledby="services-title"><div className="section-head reveal"><span className="section-number">01</span><div><p className="eyebrow">CO MOŻEMY SPRAWDZIĆ?</p><h2 id="services-title">Serwis, który<br/><em>ma sens.</em></h2></div><p className="section-head__aside">OD SZYBKIEGO PRZEGLĄDU PO SZUKANIE TRUDNEJ USTERKI. MÓWIMY, CO WARTO ZROBIĆ TERAZ, A CO MOŻE POCZEKAĆ.</p></div><div className="service-grid">{services.map((service) => <article className="service-card reveal" key={service.id}><div className="service-card__top"><span>{service.number}</span><small>{service.category}</small></div><h3>{service.name}</h3><p>{service.description}</p><div className="service-card__meta"><span>{service.time}</span><strong>{service.price}</strong></div><button type="button" onClick={() => chooseService(service.id)}>Zapytaj o usługę <b>↗</b></button></article>)}</div><p className="services__note">CENY I CZASY SĄ ORIENTACYJNE. POTWIERDZIMY JE PO SPRAWDZENIU MARKI, MODELU I ZAKRESU PRAC.</p></section>

        <section className="promise" id="proces"><div className="promise__intro reveal"><p className="eyebrow">02 / BEZ ZGADYWANIA</p><h2>Najpierw<br/>rozumiemy.<br/><em>Potem naprawiamy.</em></h2><p>Nie lubimy wymieniać części na próbę. Zaczynamy od rozmowy, oględzin i pomiarów. Jeśli coś wyjdzie poza ustalony zakres — najpierw dzwonimy.</p><a className="line-link" href="#termin">Zadaj pytanie <span>↘</span></a></div><div className="steps">{steps.map(([number, title, text]) => <article className="step reveal" key={number}><span>{number}</span><div><h3>{title}</h3><p>{text}</p></div><i>↗</i></article>)}</div></section>

        <section className="workshop" id="warsztat"><div className="workshop__photo reveal"><img src={photo} alt="Mechanik kontroluje podwozie auta na podnośniku" loading="lazy"/><a href="https://www.pexels.com/photo/a-mechanic-inspecting-a-vehicle-8986070/" target="_blank" rel="noreferrer">Zdjęcie poglądowe · Artem Podrez / Pexels ↗</a><span>PATRZYMY NA CAŁE AUTO,<br/>NIE TYLKO NA KONTROLKĘ.</span></div><div className="workshop__copy reveal"><div className="section-kicker"><span>03</span><i/><small>NASZE ZASADY</small></div><p className="eyebrow">MAŁY WARSZTAT. NORMALNE ROZMOWY.</p><h2>Bez skrótów.<br/><em>Bez stresu.</em></h2><p>Pokazujemy, co znaleźliśmy, tłumaczymy po ludzku i rozdzielamy rzeczy pilne od tych, które można zaplanować. Nie musisz znać się na samochodach, żeby wiedzieć, na co się zgadzasz.</p><div className="workshop__facts"><div><b>01</b><span>WYJAŚNIAMY ZANIM ZACZNIEMY</span></div><div><b>02</b><span>USTALAMY KOSZT PRZED NAPRAWĄ</span></div><div><b>03</b><span>ODDAJEMY WYMIENIONE CZĘŚCI NA ŻYCZENIE</span></div></div></div></section>

        <section className="appointment" id="termin"><div className="appointment__intro reveal"><div className="section-kicker section-kicker--light"><span>04</span><i/><small>UMÓW ROZMOWĘ LUB WIZYTĘ</small></div><p className="eyebrow">NIE WIESZ, JAK NAZWAĆ USTERKĘ?</p><h2>Opisz<br/>objaw.<br/><em>Resztę sprawdzimy.</em></h2><p>Podaj markę i model, napisz, co zauważyłeś. Oddzwonimy lub odpiszemy, żeby ustalić kolejny krok.</p><div className="appointment__contact"><span>WOLISZ ZADZWONIĆ?</span><a href="tel:+48585550101">+48 585 550 101 <b>↗</b></a></div></div><form className="appointment-form reveal" onSubmit={sendRequest}><div className="appointment-form__head"><span>KRÓTKIE ZAPYTANIE</span><b>PM / 01</b></div><label className="field field--full">CZEGO POTRZEBUJESZ?<select value={selectedService} onChange={(event) => setSelectedService(event.target.value)}><option value="">Wybierz usługę lub konsultację</option>{services.map((service) => <option value={service.id} key={service.id}>{service.name}</option>)}</select></label><div className="field-row"><label className="field">MARKA<input type="text" placeholder="NP. TOYOTA" value={make} onChange={(event) => setMake(event.target.value)}/></label><label className="field">MODEL<input type="text" placeholder="NP. COROLLA" value={model} onChange={(event) => setModel(event.target.value)}/></label></div><div className="field-row"><label className="field">PREFEROWANY TERMIN<input type="date" min={minDate} value={date} onChange={(event) => setDate(event.target.value)}/></label><label className="field">TELEFON LUB E-MAIL<input type="text" required placeholder="JAK SIĘ Z TOBĄ SKONTAKTOWAĆ?" value={contact} onChange={(event) => setContact(event.target.value)}/></label></div><label className="field field--full">CO SIĘ DZIEJE? <textarea rows="3" placeholder="KIEDY POJAWIŁ SIĘ OBJAW? CZY ŚWIECI SIĘ KONTROLKA?" value={details} onChange={(event) => setDetails(event.target.value)} /></label><button className="appointment-form__submit" type="submit">Wyślij zapytanie <span>↗</span></button><p className="appointment-form__status" aria-live="polite">{status}</p><p className="appointment-form__fineprint">Formularz otworzy aplikację pocztową. Termin ustalimy po potwierdzeniu.</p></form></section>

        <section className="faq section" id="kontakt"><div className="faq__head reveal"><p className="eyebrow">05 / ZANIM PRZYJEDZIESZ</p><h2>Najczęstsze<br/><em>pytania.</em></h2><p>Jeśli nie ma tu odpowiedzi, zadzwoń. Krótka rozmowa często wystarczy, żeby wiedzieć, od czego zacząć.</p><a className="line-link" href="mailto:serwis@punktmechanika.example">Napisz do warsztatu <span>↗</span></a></div><div className="faq__list">{faqs.map(([question, answer], index) => <details className="faq-item reveal" key={question} open={openFaq === index}><summary onClick={(event) => { event.preventDefault(); setOpenFaq((current) => current === index ? -1 : index); }}><span>0{index + 1}</span><b>{question}</b><i>{openFaq === index ? '−' : '+'}</i></summary><p>{answer}</p></details>)}</div></section>

        <section className="contact"><div className="contact__map" aria-hidden="true"><div/><span className="map__road map__road--one"/><span className="map__road map__road--two"/><b>PM</b><small>MAPA POGLĄDOWA</small></div><div className="contact__info reveal"><div className="section-kicker"><span>06</span><i/><small>WARSZTAT / DOJAZD</small></div><p className="eyebrow">JESTEŚMY NA MIEJSCU</p><h2>Wpadnij.<br/><em>Sprawdzimy.</em></h2><div className="contact__details"><div><small>ADRES</small><p>ul. Warsztatowa 8<br/>80-001 Gdańsk</p><a href="https://maps.google.com/?q=Gdansk+Warsztatowa+8" target="_blank" rel="noreferrer">Otwórz mapę ↗</a></div><div><small>GODZINY</small><p>Pon–Pt · 08:00–17:00<br/>Sobota · po umówieniu<br/>Niedziela · nieczynne</p></div></div><p className="contact__disclaimer">PUNKT MECHANIKA TO PROJEKT DEMONSTRACYJNY. ADRES, TELEFON, GODZINY I CENNIK SĄ PRZYKŁADOWE.</p></div></section>
      </main>
      <footer className="footer"><a className="brand brand--footer" href="#top"><span className="brand__icon">P<span>01</span></span><span>PUNKT<br/><b>MECHANIKA</b></span></a><p>Najpierw diagnoza.<br/><em>Potem dobra droga.</em></p><div><a href="mailto:serwis@punktmechanika.example">SERWIS@PUNKTMECHANIKA.EXAMPLE</a><a href="tel:+48585550101">+48 585 550 101</a></div><small>Zdjęcie warsztatu: Artem Podrez / Pexels. Projekt koncepcyjny · © 2026 Punkt Mechanika.</small></footer>
      <a className="mobile-call" href="tel:+48585550101">Zadzwoń do warsztatu <span>↗</span></a>
    </>
  );
}

createRoot(document.getElementById('root')).render(<React.StrictMode><App/></React.StrictMode>);
