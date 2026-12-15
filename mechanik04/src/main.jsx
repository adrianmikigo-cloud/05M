import React, { useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import './style.css';

document.documentElement.classList.add('js');

const offers = [
  { id: 'diag', num: '01', title: 'Diagnostyka', detail: 'Elektronika, błędy, kontrolki', cost: 'od 120 zł', icon: '⌁' },
  { id: 'serwis', num: '02', title: 'Serwis bieżący', detail: 'Olej, filtry, przegląd sezonowy', cost: 'od 190 zł', icon: '↻' },
  { id: 'mechanika', num: '03', title: 'Mechanika', detail: 'Hamulce, zawieszenie, napęd', cost: 'wycena po kontroli', icon: '✳' },
  { id: 'klima', num: '04', title: 'Klimatyzacja', detail: 'Sprawdzenie, szczelność, serwis', cost: 'od 180 zł', icon: '❋' },
];
const stages = [
  ['01', 'Wjeżdżasz', 'Opowiadasz, co zauważyłeś. Wystarczy prosty opis, resztę dopytamy.'],
  ['02', 'Łapiemy trop', 'Sprawdzamy objawy i mierzymy. Zamiast wymieniać na chybił trafił, szukamy źródła.'],
  ['03', 'Wracasz na trasę', 'Omawiamy koszt, robimy ustalone prace i mówimy, co warto obserwować dalej.'],
];
const faqs = [
  ['Ile trwa pierwsza diagnoza?', 'Prosta diagnostyka zwykle zajmuje około godziny. Jeśli sprawa jest bardziej złożona, najpierw ustalimy dalszy plan.'],
  ['Czy zaczynacie naprawę bez pytania?', 'Nie. Przed każdą dodatkową pracą kontaktujemy się z tobą i podajemy koszt do akceptacji.'],
  ['Jak umówić termin?', 'Wybierz temat i zostaw kontakt w formularzu albo zadzwoń. Oddzwonimy, żeby potwierdzić dostępność.'],
];

function App() {
  const [service, setService] = useState('');
  const [car, setCar] = useState('');
  const [contact, setContact] = useState('');
  const [symptom, setSymptom] = useState('');
  const [sent, setSent] = useState(false);
  const [faq, setFaq] = useState(0);
  const [scroll, setScroll] = useState(0);

  useEffect(() => {
    const revealItems = document.querySelectorAll('.reveal');
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) {
      revealItems.forEach((item) => item.classList.add('visible'));
    } else {
      const observer = new IntersectionObserver((entries, activeObserver) => entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          activeObserver.unobserve(entry.target);
        }
      }), { threshold: 0.14 });
      revealItems.forEach((item) => observer.observe(item));
      return () => observer.disconnect();
    }
  }, []);

  useEffect(() => {
    let frame;
    const update = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
        setScroll(maxScroll > 0 ? window.scrollY / maxScroll : 0);
      });
    };
    window.addEventListener('scroll', update, { passive: true });
    update();
    return () => { window.removeEventListener('scroll', update); cancelAnimationFrame(frame); };
  }, []);

  function askAbout(id) {
    setService(id);
    document.getElementById('wizyta')?.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
  }

  function submit(event) {
    event.preventDefault();
    const selected = offers.find((item) => item.id === service)?.title || 'Konsultacja';
    const subject = encodeURIComponent(`Obrót 04 / ${selected}`);
    const body = encodeURIComponent(`Dzień dobry, proszę o kontakt w sprawie wizyty.\n\nTemat: ${selected}\nSamochód: ${car || 'do ustalenia'}\nKontakt: ${contact}\nObjaw: ${symptom || 'do omówienia'}\n\nProszę o propozycję terminu.`);
    setSent(true);
    window.location.href = `mailto:serwis@obrot04.example?subject=${subject}&body=${body}`;
  }

  return <>
    <div className="scroll-meter" style={{ transform: `scaleX(${scroll})` }} aria-hidden="true" />
    <div className="topline"><span><i className="pulse"/> OTWARTE / PON–PT 08:00–18:00</span><span className="topline__demo">PRZYKŁADOWY SERWIS · DANE FIKCYJNE</span><a href="tel:+48120004004">+48 12 000 40 04 <b>↗</b></a></div>
    <header className="header" id="top"><a className="brand" href="#top" aria-label="Obrót 04 — strona główna"><span className="brand__symbol"><i/><b/></span><span>OBRÓT<span className="brand__number">04</span><small>QUICK SERVICE / KRAKÓW</small></span></a><nav aria-label="Nawigacja główna"><a href="#serwis">Serwis</a><a href="#jak">Jak działamy</a><a href="#faq">FAQ</a><a href="#kontakt">Kontakt</a></nav><a className="header__cta" href="#wizyta">Zarezerwuj slot <span>↗</span></a></header>
    <main id="main">
      <section className="hero" aria-labelledby="hero-title"><div className="hero__backdrop" aria-hidden="true"/><div className="hero__copy"><div className="hero__eyebrow"><span className="eyebrow-dash"/> SERWIS W TWOIM RYTMIE <span className="hero__eyebrow-no">№ 04</span></div><h1 id="hero-title">Złap<br/><em>dobry</em><br/>rytm<span className="hero__period">.</span></h1><p>Sprawny serwis, jasna komunikacja i szybki powrót na drogę. Bez zbędnego postoju.</p><div className="hero__actions"><a className="pill-button" href="#wizyta">Umów wizytę <span>↗</span></a><a className="hero__more" href="#serwis">Zobacz serwis <span>↓</span></a></div><div className="hero__fine">NAJPIERW SŁUCHAMY <i/> POTEM DZIAŁAMY</div></div><div className="hero__visual"><img src="/05M/mechanik04/images/diagnostic-studio.jpg" alt="Mechanik diagnozuje samochód w nowoczesnym warsztacie" fetchPriority="high"/><div className="hero__veil"/><div className="hero__photo-top"><span>LIVE / STUDIO 04</span><span>50°03' N · 19°56' E</span></div><div className="hero__photo-bottom"><span>DIAGNOSTYKA<br/>W RUCHU</span><b>↗</b></div><div className="tachometer" aria-label="Obrót: dobry rytm serwisu"><div className="tachometer__ticks"/><div className="tachometer__labels"><span>0</span><span>2</span><span>4</span><span>6</span><span>8</span></div><i/><b/><small>OBR / MIN</small></div><div className="hero__orbit" aria-hidden="true"><i/><b>RUSZAMY<br/>Z TEMATEM</b></div></div><div className="hero__side-label">NIEZALEŻNY SERWIS · 2026</div></section>
      <div className="ticker" aria-label="Szybka diagnoza, sprawny serwis, czysta komunikacja"><div><span>SZYBKA DIAGNOZA</span><b>✳</b><span>SPRAWNY SERWIS</span><b>✳</b><span>CZYSTA KOMUNIKACJA</span><b>✳</b><span>SZYBKA DIAGNOZA</span><b>✳</b><span>SPRAWNY SERWIS</span><b>✳</b><span>CZYSTA KOMUNIKACJA</span><b>✳</b></div></div>
      <section className="services section" id="serwis"><div className="section-top reveal"><div><span className="section-index">01 / SERWIS</span><h2>Wybierz<br/><em>swój ruch.</em></h2></div><p>Od przeglądu po trudny temat z elektroniką. Wybierz zakres — a my powiemy, od czego zacząć.</p><div className="floating-gear" aria-hidden="true">✿</div></div><div className="service-list">{offers.map((item) => <article className="service-row reveal" key={item.id}><span className="service-row__number">{item.num}</span><span className="service-row__icon" aria-hidden="true">{item.icon}</span><div className="service-row__title"><h3>{item.title}</h3><p>{item.detail}</p></div><span className="service-row__cost">{item.cost}</span><button type="button" aria-label={`Zapytaj o ${item.title}`} onClick={() => askAbout(item.id)}>↗</button></article>)}</div><p className="service-disclaimer"><span>NOTE 04 /</span> Ceny orientacyjne. Zakres prac potwierdzamy po sprawdzeniu auta — przed naprawą.</p></section>
      <section className="method" id="jak"><div className="method__visual"><div className="method__rings"><i/><i/><i/><span>04</span></div><div className="method__orbit-label">ZASADA DOBREGO SERWISU · ZASADA DOBREGO SERWISU ·</div><div className="method__stamp">NO<br/>GUESS<br/><em>JUST CHECK</em></div></div><div className="method__copy"><span className="section-index">02 / PROSTY UKŁAD</span><h2>Bez czekania<br/>na <em>cud.</em></h2><p className="method__lead">Zaczynamy od rozmowy, kończymy konkretnym planem. Wiesz, co dzieje się z autem na każdym etapie.</p><div className="steps">{stages.map(([num, title, description]) => <article className="step reveal" key={num}><span>{num}</span><div><h3>{title}</h3><p>{description}</p></div><i>↗</i></article>)}</div><a className="method__link" href="#wizyta">Zaczynamy od twojego auta <b>↘</b></a></div></section>
      <section className="stat-strip"><div className="stat-strip__item"><b>0<span>×</span></b><small>NAPRAW<br/>NA ZGADYWANIE</small></div><div className="stat-strip__item"><b>1<span>/</span>1</b><small>KONTAKT<br/>Z OPIEKUNEM AUTA</small></div><div className="stat-strip__item"><b>100<span>%</span></b><small>JASNYCH<br/>USTALEŃ PRZED PRACĄ</small></div><div className="stat-strip__note"><span>JEST PLAN?</span><br/>JESTEŚMY W RUCHU.</div><div className="stat-strip__wheel" aria-hidden="true"><i/></div></section>
      <section className="booking" id="wizyta"><div className="booking__intro"><span className="section-index section-index--light">03 / ZAREZERWUJ TERMIN</span><div className="booking__kicker"><i className="pulse"/> JEDEN KROK I JEDZIEMY</div><h2>Co dziś<br/>nie <em>gra?</em></h2><p>Opowiedz nam o problemie. Wrócimy z propozycją terminu i podpowiemy, co przygotować na wizytę.</p><div className="booking__phone"><span>LINIA DO WARSZTATU</span><a href="tel:+48120004004">+48 12 000 40 04 <b>↗</b></a><small>PON–PT / 08:00–18:00</small></div><div className="booking__decor" aria-hidden="true"><span>04</span><i/></div></div><form className="booking-form" onSubmit={submit}><div className="booking-form__top"><b>BOOKING / 04</b><span>~ 30 SEK</span></div><label className="field">TEMAT<select value={service} onChange={(event) => setService(event.target.value)}><option value="">Wybierz usługę</option>{offers.map((item) => <option value={item.id} key={item.id}>{item.title}</option>)}</select></label><label className="field">AUTO<input value={car} onChange={(event) => setCar(event.target.value)} placeholder="Marka i model"/></label><label className="field">TWÓJ KONTAKT<input required value={contact} onChange={(event) => setContact(event.target.value)} placeholder="Telefon lub e-mail"/></label><label className="field">KRÓTKO O OBJAWIE<textarea rows="3" value={symptom} onChange={(event) => setSymptom(event.target.value)} placeholder="Co się dzieje i od kiedy?"/></label><button className="pill-button booking-form__submit" type="submit">Wyślij zapytanie <span>↗</span></button><p className="booking-form__status" aria-live="polite">{sent ? 'Otwieramy aplikację pocztową z przygotowaną wiadomością.' : 'Przycisk otworzy domyślną aplikację pocztową.'}</p></form></section>
      <section className="faq section" id="faq"><div className="faq__title reveal"><span className="section-index">04 / SZYBKIE ODPOWIEDZI</span><h2>Na<br/><em>starcie.</em></h2><p>Masz inne pytanie? Zadzwoń — pogadamy konkretnie.</p><a href="mailto:serwis@obrot04.example">Napisz do nas ↗</a></div><div className="faq__list">{faqs.map(([question, answer], index) => <details className="faq-item reveal" key={question} open={faq === index}><summary onClick={(event) => { event.preventDefault(); setFaq(faq === index ? -1 : index); }}><span>0{index + 1}</span><b>{question}</b><i>{faq === index ? '−' : '+'}</i></summary><p>{answer}</p></details>)}</div></section>
      <section className="contact" id="kontakt"><div className="contact__graphic"><div className="contact__radar"><i/><i/><i/><span>04</span></div><div className="contact__pin">O<span>4</span></div><small>50°03' N<br/>19°56' E</small><b>OBRÓT / KRAKÓW</b></div><div className="contact__info"><span className="section-index">05 / WARSZTAT</span><div className="contact__eyebrow">TU ŁAPIEMY DOBRY RYTM</div><h2>Wpadnij<br/>na <em>pit stop.</em></h2><div className="contact__data"><div><small>ADRES / PRZYKŁADOWY</small><p>ul. Szybkiej Drogi 4<br/>30-004 Kraków</p><a href="https://maps.google.com/?q=Krakow+Szybkiej+Drogi+4" target="_blank" rel="noreferrer">Otwórz mapę ↗</a></div><div><small>GODZINY</small><p>Pon–Pt / 08:00–18:00<br/>Sob / po umówieniu<br/>Ndz / zamknięte</p></div></div><p className="contact__demo">OBRÓT 04 TO PROJEKT DEMONSTRACYJNY. ADRES, NUMER TELEFONU I CENNIK SĄ PRZYKŁADOWE.</p></div></section>
    </main>
    <footer className="footer"><a className="brand brand--footer" href="#top"><span className="brand__symbol"><i/><b/></span><span>OBRÓT<span className="brand__number">04</span><small>QUICK SERVICE / KRAKÓW</small></span></a><p>Sprawny serwis.<br/><em>Spokojna droga.</em></p><div><a href="tel:+48120004004">+48 12 000 40 04</a><a href="mailto:serwis@obrot04.example">SERWIS@OBROT04.EXAMPLE</a></div><small>© 2026 OBRÓT 04 · PROJEKT DEMONSTRACYJNY · ZDJĘCIE WARSZTATU WYGENEROWANE CYFROWO</small></footer>
    <a className="mobile-cta" href="#wizyta">Umów serwis <span>↗</span></a>
  </>;
}

createRoot(document.getElementById('root')).render(<React.StrictMode><App /></React.StrictMode>);
