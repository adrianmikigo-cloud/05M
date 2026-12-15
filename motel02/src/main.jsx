import React, { useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import './style.css';

document.documentElement.classList.add('js');

const photos = {
  room: '/05M/motel02/images/room.jpg',
  outside: '/05M/motel02/images/exterior.jpg',
  sign: '/05M/motel02/images/sign.jpg',
};
const options = [
  { id: 'solo', title: '01 / SOLO', bed: 'JEDNA OSOBA', rate: 229, line: 'SPOKOJNA BAZA DLA JEDNEGO PODRÓŻNEGO.', details: ['ŁÓŻKO 120 CM', 'PRYWATNA ŁAZIENKA', 'BIURKO I WIFI'] },
  { id: 'double', title: '02 / DOUBLE', bed: 'DWIE OSOBY', rate: 289, line: 'WYGODNE ŁÓŻKO, DOBRA KAWA, ZERO KOMBINOWANIA.', details: ['ŁÓŻKO 160 CM', 'PRYWATNA ŁAZIENKA', 'KĄCIK KAWOWY'] },
  { id: 'family', title: '03 / FAMILY', bed: 'DO CZTERECH OSÓB', rate: 419, line: 'WIĘCEJ MIEJSCA NA LUDZI, TORBY I DOBRE PLANY.', details: ['ŁÓŻKO + SOFA', 'PRYWATNA ŁAZIENKA', 'STREFA DO SIEDZENIA'] },
];
const features = [
  ['W CENIE', 'PARKING POD DRZWIAMI', 'ZAPARKUJ BLISKO POKOJU. BEZ DODATKOWYCH OPŁAT I NOSZENIA WALIZEK PRZEZ PÓŁ OBIEKTU.'],
  ['W POKOJU', 'Czysta pościel', 'ŚWIEŻA POŚCIEL, RĘCZNIKI, PRYWATNA ŁAZIENKA I PORZĄDEK, KTÓRY WIDAĆ OD PROGU.'],
  ['ONLINE', 'SZYBKIE WI-FI', 'SPRAWDŹ TRASĘ, ODPISZ NA MAILA ALBO PO PROSTU POSŁUCHAJ CZEGOŚ PRZED SNEM.'],
  ['RANO', 'KAWA I ZESTAW ŚNIADANIOWY', 'KAWA NA START. LEKKI ZESTAW ŚNIADANIOWY MOŻNA DODAĆ PRZY ZAPYTANIU O NOCLEG.'],
];
const nearby = [
  ['10 MIN', 'OBWODNICA', 'SZYBKI POWRÓT NA TRASĘ I DALSZA DROGA BEZ PRZEBIJANIA SIĘ PRZEZ CENTRUM.'],
  ['15 MIN', 'STARE MIASTO', 'GDY MASZ JESZCZE TROCHĘ CZASU: KRÓTKI SPACER, KOLACJA I WIECZORNY WIDOK NA WODĘ.'],
  ['7 MIN', 'STACJA PALIW', 'PALIWO, PRZEKĄSKI I MAŁE ZAKUPY PRZED KOLEJNYM ODCINKIEM PODRÓŻY.'],
];
const faqs = [
  ['OD KTÓREJ MOŻNA SIĘ ZAMELDOWAĆ?', 'POKÓJ JEST GOTOWY OD 15:00. WCZEŚNIEJSZY PRZYJAZD MOŻEMY USTALIĆ, JEŚLI POKÓJ BĘDZIE DOSTĘPNY.'],
  ['DO KTÓREJ TRZEBA SIĘ WYMELDOWAĆ?', 'PROSIMY O OPUSZCZENIE POKOJU DO 11:00. JEŚLI POTRZEBUJESZ WIĘCEJ CZASU, ZAPYTAJ NAS WCZEŚNIEJ.'],
  ['CZY MOGĘ PRZYJECHAĆ PÓŹNO WIECZOREM?', 'RECEPCJA DZIAŁA DO 23:00. PÓŹNIEJSZE PRZYJAZDY WYMAGAJĄ WCZEŚNIEJSZEGO UZGODNIENIA.'],
  ['CZY PARKING JEST DODATKOWO PŁATNY?', 'NIE. PARKING DLA GOŚCI JEST WLICZONY W CENĘ POKOJU. LICZBA MIEJSC JEST OGRANICZONA.'],
  ['CZY TO JEST POTWIERDZONA REZERWACJA?', 'NIE. FORMULARZ OTWIERA WIADOMOŚĆ E-MAIL. TERMIN JEST ZAREZERWOWANY DOPIERO PO OTRZYMANIU POTWIERDZENIA OD OBSŁUGI.'],
];

function App() {
  const [room, setRoom] = useState('double');
  const [arrival, setArrival] = useState('');
  const [departure, setDeparture] = useState('');
  const [guests, setGuests] = useState('2');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [faqOpen, setFaqOpen] = useState(0);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const elements = document.querySelectorAll('.reveal');
    if (reduced || !('IntersectionObserver' in window)) {
      elements.forEach((element) => element.classList.add('in-view'));
      return;
    }
    const observer = new IntersectionObserver((entries, current) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in-view');
          current.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    elements.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);

  const minDate = new Date(Date.now() - new Date().getTimezoneOffset() * 60000).toISOString().slice(0, 10);
  const selected = options.find((item) => item.id === room) ?? options[1];
  const nights = arrival && departure ? Math.max(0, Math.ceil((new Date(`${departure}T00:00:00`) - new Date(`${arrival}T00:00:00`)) / 86400000)) : 0;
  const total = nights * selected.rate;

  function sendRequest(event) {
    event.preventDefault();
    if (!arrival || !departure || new Date(`${departure}T00:00:00`) <= new Date(`${arrival}T00:00:00`)) {
      setMessage('DATA WYJAZDU MUSI BYĆ PÓŹNIEJSZA NIŻ DATA PRZYJAZDU.');
      return;
    }
    const subject = encodeURIComponent(`MOTEL 10 / ZAPYTANIE O NOCLEG / ${selected.title}`);
    const body = encodeURIComponent(`DZIEŃ DOBRY, PROSZĘ O SPRAWDZENIE DOSTĘPNOŚCI.\n\nPOKÓJ: ${selected.title}\nPRZYJAZD: ${arrival}\nWYJAZD: ${departure}\nLICZBA NOCY: ${nights}\nGOŚCIE: ${guests}\nE-MAIL: ${email}\nORIENTACYJNA CENA: ${total} ZŁ.\n\nPROSZĘ O POTWIERDZENIE TERMINU.`);
    setMessage('OTWIERAMY WIADOMOŚĆ. POCZEKAJ NA POTWIERDZENIE OBSŁUGI.');
    window.location.href = `mailto:hello@motel10.example?subject=${subject}&body=${body}`;
  }

  return (
    <>
      <div className="utility"><span>MOTEL / 10 / GDAŃSK</span><span>POKÓJ. PARKING. PORANEK.</span><a href="tel:+48585551010">+48 585 551 010</a></div>
      <header className="masthead" id="top">
        <a className="wordmark" href="#top" aria-label="Motel 10 — strona główna"><span className="wordmark__ten">10</span><span className="wordmark__text">MOTEL<br/><b>DOBRY POSTÓJ</b></span></a>
        <nav className="main-nav" aria-label="Menu główne"><a href="#pokoje"><b>01</b> POKOJE</a><a href="#standard"><b>02</b> STANDARD</a><a href="#okolica"><b>03</b> OKOLICA</a><a href="#faq"><b>04</b> FAQ</a></nav>
        <a className="masthead__cta" href="#rezerwacja">SPRAWDŹ TERMIN <span>↗</span></a>
      </header>
      <div className="nav-rail" aria-hidden="true"><span>MENU ZAWSZE POD RĘKĄ</span><i>↓</i></div>
      <main id="main">
        <section className="hero" aria-labelledby="hero-title"><div className="hero__index">M10 <i/> 54°21′N / 18°38′E</div><div className="hero__copy"><p className="eyebrow">NIE JESTEŚ W DRODZE. JESTEŚ U SIEBIE.</p><h1 id="hero-title">DOBRY<br/><span>POSTÓJ.</span></h1><p>MAŁY MOTEL DLA LUDZI W RUCHU. PRZYJEDŹ PÓŹNO, WYŚPIJ SIĘ, RUSZ DALEJ.</p><a className="hero__button" href="#pokoje">POZNAJ POKOJE <b>↓</b></a></div><figure className="hero__photo"><img src={photos.room} alt="Jasny pokój motelowy z dużym łóżkiem i drewnianą podłogą" fetchPriority="high"/><span className="hero__photo-tag">POKÓJ 02 / DOUBLE</span><a href="https://www.pexels.com/photo/interior-design-of-hotel-room-19045884/" target="_blank" rel="noreferrer">ZDJĘCIE: LUCA LUPERTO / PEXELS ↗</a><div className="hero__stamp"><span>NO FUSS</span><b>10</b><span>JUST REST</span></div></figure><div className="hero__footer"><span>CHECK-IN OD 15:00</span><i/><span>CHECK-OUT DO 11:00</span></div></section>

        <div className="signal-bar" aria-hidden="true"><div><span>PO PROSTU DOBRY NOCLEG</span><b>✳</b><span>NAJPIERW ODPOCZYNEK</span><b>✳</b><span>POTEM DALEJ W DROGĘ</span><b>✳</b><span>PO PROSTU DOBRY NOCLEG</span><b>✳</b><span>NAJPIERW ODPOCZYNEK</span><b>✳</b><span>POTEM DALEJ W DROGĘ</span><b>✳</b></div></div>

        <section className="rooms section" id="pokoje" aria-labelledby="rooms-title"><div className="section-head reveal"><span className="section-number">01</span><div><p className="eyebrow">ZNAJDŹ SWOJĄ BAZĘ</p><h2 id="rooms-title">TRZY POKOJE.<br/><em>JEDEN DOBRY SEN.</em></h2></div><p className="section-head__aside">CZYSTA POŚCIEL, WŁASNA ŁAZIENKA I MIEJSCE NA BAGAŻ. WYBIERZ POKÓJ, KTÓRY PASUJE DO TWOJEJ TRASY.</p></div><div className="room-grid">{options.map((item, index) => <article className={`room-card room-card--${index + 1} reveal`} key={item.id}><div className="room-card__top"><span>{item.title}</span><span>0{index + 1} / 03</span></div><p className="room-card__people">{item.bed}</p><h3>{item.id === 'solo' ? 'JEDEN<br/>KLUCZ.' : item.id === 'double' ? 'DOBRZE<br/>RAZEM.' : 'CAŁA<br/>EKIPA.'}</h3><p className="room-card__line">{item.line}</p><ul>{item.details.map((detail) => <li key={detail}>{detail}</li>)}</ul><div className="room-card__bottom"><p><strong>{item.rate} ZŁ</strong><small> / NOC · CENA OD</small></p><button type="button" onClick={() => { setRoom(item.id); document.getElementById('rezerwacja')?.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }); }}>WYBIERAM <span>↗</span></button></div></article>)}</div><p className="section-footnote">WSZYSTKIE POKOJE SĄ DLA NIEPALĄCYCH. ŁÓŻECZKO TURYSTYCZNE I DODATKOWY ZESTAW RĘCZNIKÓW — NA ZAPYTANIE.</p></section>

        <section className="manifesto" id="standard"><div className="manifesto__photo reveal"><img src={photos.outside} alt="Retro motel przy drodze, klasyczny samochód i palmy — stockowe zdjęcie poglądowe" loading="lazy"/><a href="https://www.pexels.com/photo/a-hotel-with-wooden-wall-beside-the-palm-trees-7465050/" target="_blank" rel="noreferrer">ZDJĘCIE: JEFFREY CZUM / PEXELS ↗</a><span>MAŁY FORMAT.<br/>DOBRY STANDARD.</span></div><div className="manifesto__text reveal"><div className="section-kicker"><span>02</span><i/><small>CO ZNAJDZIESZ NA MIEJSCU</small></div><h2>ŻADNYCH<br/>NIESPODZIANEK.<br/><em>TYLKO DOBRE.</em></h2><p>JESTEŚMY MAŁYM MOTELEM, NIE WIELKIM HOTELEM. ZA TO WIEMY, CO JEST WAŻNE PO CAŁYM DNIU ZA KIEROWNICĄ: SPOKÓJ, CZYSTOŚĆ I ŁATWY CHECK-IN.</p><a className="line-link" href="#rezerwacja">SPRAWDŹ DOSTĘPNOŚĆ <span>↘</span></a></div></section>

        <section className="included section" aria-labelledby="included-title"><div className="section-head reveal"><span className="section-number">02</span><div><p className="eyebrow">KONKRETNA LISTA, DOBRY PLAN</p><h2 id="included-title">W CENIE<br/><em>I PO LUDZKU.</em></h2></div><p className="section-head__aside">NIE DODAJEMY OPŁAT ZA RZECZY, KTÓRE POWINNY BYĆ STANDARDEM. OTO, CO CZEKA NA CIEBIE NA MIEJSCU.</p></div><div className="feature-grid">{features.map(([tag, title, text], i) => <article className="feature reveal" key={tag}><span className="feature__number">0{i + 1}</span><span className="feature__tag">{tag}</span><h3>{title}</h3><p>{text}</p></article>)}</div><div className="extras"><span>DODATKOWO</span><p>ŚNIADANIOWY ZESTAW · ŁÓŻECZKO TURYSTYCZNE · PÓŹNIEJSZY CHECK-OUT — ZAPYTAJ PRZED PRZYJAZDEM.</p></div></section>

        <section className="route" id="okolica"><div className="route__intro reveal"><div className="section-kicker"><span>03</span><i/><small>WOKÓŁ MOTELU</small></div><p className="eyebrow">NIE TYLKO PRZYSTANEK</p><h2>JESZCZE<br/>JEST CO<br/><em>ZOBACZYĆ.</em></h2><p>MOTEL 10 STOI BLISKO TRASY, ALE GDAŃSK JEST NA WYCIĄGNIĘCIE RĘKI. JEŚLI MOŻESZ ZOSTAĆ DŁUŻEJ, ZOSTAW SAMOCHÓD I ZOBACZ COŚ WIĘCEJ NIŻ STACJĘ PALIW.</p></div><div className="route__map reveal" aria-label="Schematyczna mapa dojazdu, ilustracja poglądowa"><div className="route__grid"/><div className="route__stroke"><span>S7</span><i/><b>10</b><i/><span>GDAŃSK</span></div><span className="route__north">N<br/>↑</span><span className="route__pin">M10</span><small>SCHEMAT DOJAZDU — NIE W SKALI</small></div><div className="nearby-list">{nearby.map(([time, title, text]) => <article className="nearby reveal" key={title}><span>{time}</span><div><h3>{title}</h3><p>{text}</p></div><b>↗</b></article>)}</div></section>

        <section className="booking" id="rezerwacja"><div className="booking__left reveal"><div className="section-kicker section-kicker--light"><span>04</span><i/><small>SPRAWDŹ TERMIN</small></div><p className="eyebrow">KILKA INFORMACJI I JESTEŚMY W KONTAKCIE</p><h2>REZERWUJ<br/><em>BEZ ZGADYWANIA.</em></h2><p>WYBIERZ DATY, LICZBĘ GOŚCI I RODZAJ POKOJU. WRÓCIMY Z POTWIERDZENIEM DOSTĘPNOŚCI ORAZ OSTATECZNĄ CENĄ.</p><div className="booking__photo"><img src={photos.sign} alt="Retro motelowy szyld przy ulicy — stockowe zdjęcie poglądowe" loading="lazy"/><a href="https://www.pexels.com/photo/777-motel-in-reno-nevada-6349249/" target="_blank" rel="noreferrer">ZDJĘCIE: FEROCE CITY / PEXELS ↗</a></div></div><form className="booking-form reveal" onSubmit={sendRequest}><div className="booking-form__top"><span>ZAPYTANIE O NOCLEG</span><b>FORM / 10</b></div><label className="field field--full">POKÓJ<select value={room} onChange={(event) => setRoom(event.target.value)}>{options.map((item) => <option key={item.id} value={item.id}>{item.title} · OD {item.rate} ZŁ / NOC</option>)}</select></label><div className="field-row"><label className="field">PRZYJAZD<input type="date" min={minDate} required value={arrival} onChange={(event) => setArrival(event.target.value)}/></label><label className="field">WYJAZD<input type="date" min={arrival || minDate} required value={departure} onChange={(event) => setDeparture(event.target.value)}/></label></div><div className="field-row"><label className="field">LICZBA GOŚCI<select value={guests} onChange={(event) => setGuests(event.target.value)}><option value="1">1 OSOBA</option><option value="2">2 OSOBY</option><option value="3">3 OSOBY</option><option value="4">4 OSOBY</option></select></label><label className="field">E-MAIL<input type="email" placeholder="ADRES@EMAIL.PL" required value={email} onChange={(event) => setEmail(event.target.value)}/></label></div>{nights > 0 && <div className="booking-form__estimate"><span>WSTĘPNIE · {nights} NOC(E)</span><strong>{total} ZŁ</strong></div>}<button className="booking-form__submit" type="submit">WYŚLIJ ZAPYTANIE <span>↗</span></button><p className="booking-form__notice" aria-live="polite">{message}</p><p className="booking-form__small">FORMULARZ OTWORZY APLIKACJĘ POCZTOWĄ. REZERWACJA JEST WAŻNA DOPIERO PO POTWIERDZENIU PRZEZ OBSŁUGĘ.</p></form></section>

        <section className="practical section"><div className="section-kicker reveal"><span>05</span><i/><small>PRZED PRZYJAZDEM</small></div><div className="practical__grid"><div className="practical__heading reveal"><p className="eyebrow">KRÓTKO I NA TEMAT</p><h2>WAŻNE<br/><em>NA START.</em></h2></div><div className="practical__items"><article className="practical-item reveal"><span>01</span><div><h3>GODZINY</h3><p>DOBA HOTELowa ZACZYNA SIĘ O 15:00 I KOŃCZY O 11:00. RECEPCJA JEST CZYNNA DO 23:00.</p></div></article><article className="practical-item reveal"><span>02</span><div><h3>PŁATNOŚĆ</h3><p>MOŻESZ ZAPŁACIĆ KARTĄ LUB GOTÓWKĄ NA MIEJSCU. FAKTURĘ ZGŁOŚ PRZED WYMELDOWANIEM.</p></div></article><article className="practical-item reveal"><span>03</span><div><h3>ZWIERZAKI</h3><p>PODRÓŻUJESZ Z PSEM? DAJ NAM ZNAĆ PRZY ZAPYTANIU — USTALIMY SZCZEGÓŁY I DODATKOWE WARUNKI.</p></div></article><article className="practical-item reveal"><span>04</span><div><h3>ANULOWANIE</h3><p>ZASADY ANULOWANIA POTWIERDZIMY W ODPOWIEDZI NA TWOJE ZAPYTANIE. NICZEGO NIE BLOKUJEMY BEZ TWOJEJ ZGODY.</p></div></article></div></div></section>

        <section className="faq" id="faq"><div className="faq__heading reveal"><div className="section-kicker section-kicker--light"><span>06</span><i/><small>FAQ / NAJCZĘSTSZE PYTANIA</small></div><h2>JESZCZE<br/>COŚ <em>WIEDZIEĆ?</em></h2><p>JEŚLI NIE MA TU TWOJEGO PYTANIA, NAPISZ LUB ZADZWOŃ. ODPOWIEMY PO LUDZKU.</p><a href="mailto:hello@motel10.example">HELLO@MOTEL10.EXAMPLE ↗</a></div><div className="faq__list">{faqs.map(([question, answer], index) => <details className="faq-item reveal" key={question} open={faqOpen === index}><summary onClick={(event) => { event.preventDefault(); setFaqOpen((current) => current === index ? -1 : index); }}><span>0{index + 1}</span><b>{question}</b><i>{faqOpen === index ? '−' : '+'}</i></summary><p>{answer}</p></details>)}</div></section>
      </main>
      <footer className="footer"><a className="wordmark wordmark--footer" href="#top"><span className="wordmark__ten">10</span><span className="wordmark__text">MOTEL<br/><b>DOBRY POSTÓJ</b></span></a><p>MAŁY MOTEL.<br/><em>DUŻY ODPOCZYNEK.</em></p><div className="footer__contact"><a href="mailto:hello@motel10.example">HELLO@MOTEL10.EXAMPLE</a><a href="tel:+48585551010">+48 585 551 010</a></div><small>MOTEL 10 TO PROJEKT KONCEPCYJNY. LOKALIZACJA, KONTAKT, CENY I OPISANE USŁUGI SĄ PRZYKŁADOWE. ZDJĘCIA STOCKOWE PEXELS — ŹRÓDŁA PODANO PRZY FOTOGRAFIACH.</small><span className="footer__copyright">© 2026 / ZATRZYMAJ SIĘ NA DOBRE.</span></footer>
    </>
  );
}

createRoot(document.getElementById('root')).render(<React.StrictMode><App/></React.StrictMode>);
