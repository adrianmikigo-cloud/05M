import React, { useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import './style.css';

document.documentElement.classList.add('js');

const photos = {
  room: '/05M/motel01/images/room.jpg',
  outside: '/05M/motel01/images/exterior.jpg',
  sign: '/05M/motel01/images/sign.jpg',
};

const roomOptions = [
  { id: 'solo', name: 'Pokój solo', price: 219, guests: '1 osoba', note: 'Mały, cichy, tylko dla Ciebie', features: ['Łóżko 120 cm', 'Prysznic', 'Biurko'], tone: 'coral' },
  { id: 'double', name: 'Pokój double', price: 269, guests: '2 osoby', note: 'Dwa kubki, jedno dobre łóżko', features: ['Łóżko 160 cm', 'Prysznic', 'Kącik do kawy'], tone: 'blue' },
  { id: 'family', name: 'Pokój rodzinny', price: 389, guests: 'do 4 osób', note: 'Więcej miejsca na wspólną trasę', features: ['Łóżko + sofa', 'Prysznic', 'Dodatkowa przestrzeń'], tone: 'yellow' },
];

const amenities = [
  { number: '01', title: 'Pod samymi drzwiami', text: 'Parking dla gości w cenie noclegu. Rozpakuj bagaż bez maratonu przez lobby.', icon: 'P' },
  { number: '02', title: 'Łatwy późny przyjazd', text: 'Recepcja do 23:00. Daj znać, jeśli droga się przeciągnie — pomożemy z check-inem.', icon: '↗' },
  { number: '03', title: 'Prosto i czysto', text: 'Świeża pościel, własna łazienka, szybkie Wi-Fi i gniazdka tam, gdzie ich szukasz.', icon: '✳' },
  { number: '04', title: 'Kawa przed drogą', text: 'Poranny zestaw śniadaniowy można domówić dzień wcześniej. Kawa już czeka.', icon: '☕' },
];

function Icon({ name }) {
  return <span className="amenity-icon" aria-hidden="true">{name}</span>;
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [room, setRoom] = useState('double');
  const [arrival, setArrival] = useState('');
  const [departure, setDeparture] = useState('');
  const [guests, setGuests] = useState('2');
  const [email, setEmail] = useState('');
  const [notice, setNotice] = useState('');

  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const revealEls = document.querySelectorAll('.reveal');
    if (reducedMotion || !('IntersectionObserver' in window)) {
      revealEls.forEach((element) => element.classList.add('in-view'));
      return;
    }
    const observer = new IntersectionObserver((entries, currentObserver) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in-view');
          currentObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    revealEls.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const closeOnEscape = (event) => { if (event.key === 'Escape') setMenuOpen(false); };
    window.addEventListener('keydown', closeOnEscape);
    return () => window.removeEventListener('keydown', closeOnEscape);
  }, []);

  const minDate = new Date(Date.now() - new Date().getTimezoneOffset() * 60000).toISOString().slice(0, 10);
  const selectedRoom = roomOptions.find((option) => option.id === room) ?? roomOptions[1];
  const nights = arrival && departure ? Math.max(0, Math.ceil((new Date(`${departure}T00:00:00`) - new Date(`${arrival}T00:00:00`)) / 86400000)) : 0;
  const estimatedPrice = nights * selectedRoom.price;

  function closeMenu() { setMenuOpen(false); }

  function submitBooking(event) {
    event.preventDefault();
    if (!arrival || !departure || new Date(`${departure}T00:00:00`) <= new Date(`${arrival}T00:00:00`)) {
      setNotice('Wybierz datę wyjazdu późniejszą niż datę przyjazdu.');
      return;
    }
    const subject = encodeURIComponent(`Zapytanie o nocleg · ${selectedRoom.name}`);
    const body = encodeURIComponent([
      `Dzień dobry, proszę o sprawdzenie dostępności:`,
      `Pokój: ${selectedRoom.name}`,
      `Przyjazd: ${arrival}`,
      `Wyjazd: ${departure} (${nights} ${nights === 1 ? 'noc' : 'noce'})`,
      `Liczba gości: ${guests}`,
      `E-mail kontaktowy: ${email}`,
      `Szacunkowa cena: ${estimatedPrice} zł (przed potwierdzeniem dostępności).`,
    ].join('\n'));
    setNotice('Otwieramy wiadomość e-mail. Rezerwacja jest ważna dopiero po potwierdzeniu przez motel.');
    window.location.href = `mailto:rezerwacje@motelpunkt.example?subject=${subject}&body=${body}`;
  }

  return (
    <>
      <div className="top-strip"><span>MAŁY MOTEL. DUŻY ODDECH.</span><span>GDAŃSK · ZJAZD 09 <i>✳</i> RECEPCJA 07:00—23:00</span></div>
      <header className="header" id="top">
        <a className="brand" href="#top" aria-label="Motel Punkt 09 — początek strony"><span className="brand__mark">P<span>09</span></span><span className="brand__word">MOTEL<br/><b>PUNKT</b></span></a>
        <nav className="nav" aria-label="Nawigacja główna"><a href="#pokoje">Pokoje</a><a href="#udogodnienia">U nas</a><a href="#droga">Jak trafić</a></nav>
        <a className="nav-book" href="#rezerwacja">Sprawdź termin <span>↗</span></a>
        <button className="menu-toggle" type="button" aria-expanded={menuOpen} aria-controls="mobile-nav" aria-label={menuOpen ? 'Zamknij menu' : 'Otwórz menu'} onClick={() => setMenuOpen((open) => !open)}><span/><span/></button>
      </header>
      <nav className={`mobile-nav ${menuOpen ? 'is-open' : ''}`} id="mobile-nav" aria-label="Menu mobilne" inert={!menuOpen}>
        <a href="#pokoje" onClick={closeMenu}>Pokoje <small>01</small></a><a href="#udogodnienia" onClick={closeMenu}>U nas <small>02</small></a><a href="#droga" onClick={closeMenu}>Jak trafić <small>03</small></a><a className="mobile-nav__book" href="#rezerwacja" onClick={closeMenu}>Sprawdź termin ↗</a>
      </nav>

      <main id="main">
        <section className="hero" aria-labelledby="hero-title">
          <div className="hero__copy"><p className="eyebrow"><span className="eyebrow__dot"/>POSTÓJ, KTÓRY DOBRZE ROBI</p><h1 id="hero-title">Zjedź.<br/><em>Zostań.</em></h1><p className="hero__description">Mały motel przy trasie.<br/>Czysta pościel. Spokojna noc.<br/>Rano ruszasz dalej.</p><a className="button button--navy" href="#rezerwacja">Znajdź swój pokój <b>↓</b></a><div className="hero__stats"><div><strong>14</strong><span>POKOI</span></div><i/><div><strong>0</strong><span>POŚPIECHU</span></div><i/><div><strong>24</strong><span>H DROGI</span></div></div></div>
          <figure className="hero__image"><img src={photos.room} alt="Jasny pokój motelowy z łóżkiem, drewnianą podłogą i ciepłym oświetleniem" fetchPriority="high"/><span className="hero__image-label">DOBRY SEN, PROSTY PLAN</span><a href="https://www.pexels.com/photo/interior-design-of-hotel-room-19045884/" target="_blank" rel="noreferrer">Luca Luperto / Pexels ↗</a><div className="hero__seal"><span>DROP IN</span><b>✳</b><span>SLEEP WELL</span></div></figure>
          <span className="hero__side">NOCLEG PO DRODZE · OD SERCA</span><a className="hero__scroll" href="#pokoje" aria-label="Przewiń do pokoi">↓</a>
        </section>

        <div className="roadline" aria-hidden="true"><div className="roadline__track"><span>JEDŹ SPOKOJNIE</span><b>✳</b><span>ZATRZYMAJ SIĘ</span><b>✳</b><span>RUSZAJ WYSPANY</span><b>✳</b><span>JEDŹ SPOKOJNIE</span><b>✳</b><span>ZATRZYMAJ SIĘ</span><b>✳</b><span>RUSZAJ WYSPANY</span><b>✳</b></div></div>

        <section className="rooms section-wrap" id="pokoje" aria-labelledby="rooms-title"><div className="section-kicker reveal"><span>01</span><i/><small>WYBIERZ SWÓJ PRZYSTANEK</small></div><div className="rooms__heading reveal"><div><p className="eyebrow">NA JEDNĄ NOC LUB KILKA</p><h2 id="rooms-title">Dobrze<br/><em>się śpi.</em></h2></div><p>Bez złotych klamek. Za to z porządnym materacem, czystą łazienką i miejscem, żeby naprawdę odetchnąć.</p></div><div className="room-grid">{roomOptions.map((option, index) => <article className={`room-card room-card--${option.tone} reveal`} key={option.id}><div className="room-card__top"><span>POKÓJ 0{index + 1}</span><span className="room-card__icon" aria-hidden="true">{index === 0 ? '↗' : index === 1 ? '✳' : '⌂'}</span></div><p className="room-card__guests">{option.guests}</p><h3>{option.name}</h3><p className="room-card__note">{option.note}</p><ul>{option.features.map((feature) => <li key={feature}>{feature}</li>)}</ul><div className="room-card__bottom"><p><strong>{option.price} zł</strong><small> / noc · cena od</small></p><button type="button" onClick={() => { setRoom(option.id); document.getElementById('rezerwacja')?.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }); }}>Wybieram <span>↗</span></button></div></article>)}</div><p className="rooms__fineprint">Ceny poglądowe za pokój, za noc. Śniadaniowy zestaw można dodać do zapytania.</p></section>

        <section className="amenities" id="udogodnienia" aria-labelledby="amenities-title"><div className="amenities__intro reveal"><div className="section-kicker section-kicker--light"><span>02</span><i/><small>MAŁE RZECZY, DUŻA RÓŻNICA</small></div><h2 id="amenities-title">W trasie<br/>liczy się <em>proste.</em></h2><p>Jesteśmy niewielkim motelem, dlatego zadbaliśmy o to, co naprawdę ułatwia podróż.</p><a className="underlink" href="#rezerwacja">Sprawdź wolny termin <b>↘</b></a></div><div className="amenities__list">{amenities.map((item) => <article className="amenity reveal" key={item.number}><span className="amenity__number">{item.number}</span><Icon name={item.icon}/><div><h3>{item.title}</h3><p>{item.text}</p></div></article>)}</div></section>

        <section className="gallery" aria-label="Galeria motelu"><figure className="gallery__large reveal"><img src={photos.outside} alt="Niewielki retro motel przy drodze, drzewa palmowe i klasyczne auto — stockowe zdjęcie poglądowe" loading="lazy"/><span>PO DRODZE TEŻ MOŻE BYĆ FAJNIE.</span><a href="https://www.pexels.com/photo/a-hotel-with-wooden-wall-beside-the-palm-trees-7465050/" target="_blank" rel="noreferrer">Jeffrey Czum / Pexels ↗</a></figure><figure className="gallery__small reveal"><img src={photos.sign} alt="Retro motelowy szyld przy ulicy — zdjęcie poglądowe" loading="lazy"/><a href="https://www.pexels.com/photo/777-motel-in-reno-nevada-6349249/" target="_blank" rel="noreferrer">Feroce City / Pexels ↗</a><div className="gallery__note"><span>GOOD STOP</span><b>✳</b><span>GOOD SLEEP</span></div></figure></section>

        <section className="booking" id="rezerwacja" aria-labelledby="booking-title"><div className="booking__intro"><div className="section-kicker"><span>03</span><i/><small>PLAN NA NOC</small></div><p className="eyebrow">WYSTARCZY KILKA SZCZEGÓŁÓW</p><h2 id="booking-title">Złap<br/>wolne <em>łóżko.</em></h2><p>Wyślij zapytanie, a my sprawdzimy dostępność i wrócimy do Ciebie. To niewielki motel, więc najlepiej odezwać się z wyprzedzeniem.</p><div className="booking__assurance"><span>✳</span><p><b>Bez przedpłaty na tym etapie.</b><br/>Rezerwacja będzie ważna dopiero po potwierdzeniu z motelu.</p></div></div><form className="booking-form" onSubmit={submitBooking}><div className="booking-form__heading"><span>FORMULARZ ZAPYTANIA</span><i>09</i></div><label className="field field--full">Rodzaj pokoju<select value={room} onChange={(event) => setRoom(event.target.value)}>{roomOptions.map((option) => <option value={option.id} key={option.id}>{option.name} · od {option.price} zł / noc</option>)}</select></label><div className="field-row"><label className="field">Przyjazd<input type="date" min={minDate} required value={arrival} onChange={(event) => setArrival(event.target.value)}/></label><label className="field">Wyjazd<input type="date" min={arrival || minDate} required value={departure} onChange={(event) => setDeparture(event.target.value)}/></label></div><div className="field-row"><label className="field">Goście<select value={guests} onChange={(event) => setGuests(event.target.value)}><option value="1">1 osoba</option><option value="2">2 osoby</option><option value="3">3 osoby</option><option value="4">4 osoby</option></select></label><label className="field">Twój e-mail<input type="email" placeholder="adres@email.pl" required value={email} onChange={(event) => setEmail(event.target.value)}/></label></div>{nights > 0 && <div className="estimate"><span>Wstępna cena za {nights} {nights === 1 ? 'noc' : nights < 5 ? 'noce' : 'nocy'}</span><strong>ok. {estimatedPrice} zł</strong></div>}<button className="booking-form__submit" type="submit">Wyślij zapytanie <span>↗</span></button><p className="booking-form__legal">Formularz otworzy aplikację pocztową — nie blokujemy terminu automatycznie.</p><p className="form-notice" aria-live="polite">{notice}</p></form></section>

        <section className="location" id="droga" aria-labelledby="location-title"><div className="location__map" aria-hidden="true"><div className="map__grid"/><div className="map__route"><span>TRASA S7</span><i/><b>09</b><i/><span>GDAŃSK</span></div><div className="map__pin">P</div><span className="map__compass">N ↑</span></div><div className="location__copy"><div className="section-kicker"><span>04</span><i/><small>WYSTARCZY ZJECHAĆ</small></div><p className="eyebrow">ŁATWY DOJAZD, PROSTY POWRÓT NA TRASĘ</p><h2 id="location-title">Tuż za<br/><em>zakrętem.</em></h2><div className="location__details"><div><small>GDZIE</small><p>Okolice Gdańska<br/>przy trasie S7 · zjazd 09</p></div><div><small>PRZYJAZD</small><p>Recepcja: 07:00–23:00<br/>Późny check-in po uzgodnieniu</p></div></div><a className="underlink" href="mailto:rezerwacje@motelpunkt.example?subject=Jak%20dojechac%20do%20Motelu%20Punkt%2009">Zapytaj o dojazd <b>↗</b></a></div></section>
      </main>

      <footer className="footer"><a className="brand brand--footer" href="#top"><span className="brand__mark">P<span>09</span></span><span className="brand__word">MOTEL<br/><b>PUNKT</b></span></a><p>Mały motel.<br/><em>Dobry przystanek.</em></p><div className="footer__contact"><a href="mailto:rezerwacje@motelpunkt.example">rezerwacje@motelpunkt.example</a><a href="tel:+48585550909">+48 585 550 909</a></div><small>Motel Punkt 09 jest projektem koncepcyjnym. Lokalizacja, ceny, kontakt i udogodnienia są przykładowe. Zdjęcia stockowe Pexels — źródła przy fotografiach.</small><span className="footer__copyright">© 2026 · WOLNIEJ TEŻ MOŻNA</span></footer>
    </>
  );
}

createRoot(document.getElementById('root')).render(<React.StrictMode><App/></React.StrictMode>);
