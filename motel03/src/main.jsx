import React, { useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import './style.css';

document.documentElement.classList.add('js');

const roomImage = '/05M/motel03/images/quiet-room.jpg';
const coastImage = '/05M/motel03/images/sea-view.jpg';
const rooms = [
  { id: 'solo', name: 'mały pokój', guests: 'dla 1–2 osób', price: 239, description: 'na spokojny sen i wczesny spacer. wszystko, czego potrzeba. nic ponad to.', detail: 'łóżko 140 cm · prywatna łazienka' },
  { id: 'double', name: 'pokój z oddechem', guests: 'dla 2 osób', price: 299, description: 'więcej światła, widok na niebo i miejsce, żeby nie spieszyć się rano.', detail: 'łóżko 160 cm · kącik do kawy' },
  { id: 'family', name: 'pokój razem', guests: 'do 4 osób', price: 419, description: 'dla małej rodziny albo przyjaciół, którzy chcą zostać dzień dłużej.', detail: 'łóżko + sofa · dodatkowa przestrzeń' },
];
const rituals = [
  ['01', 'poranna kawa', 'dobra kawa w kuchni wspólnej. pierwszy kubek jest na nas.'],
  ['02', 'blisko plaży', 'weź ręcznik, idź przed siebie. nad wodę jest krótki spacer.'],
  ['03', 'lekko i lokalnie', 'mały koszyk śniadaniowy można domówić dzień wcześniej.'],
  ['04', 'bez pośpiechu', 'parking, własna łazienka i cisza, która zostaje do rana.'],
];
const questions = [
  ['o której zaczyna się doba?', 'zameldowanie od 15:00, wymeldowanie do 11:00. jeśli potrzebujesz innej pory, daj nam znać.'],
  ['czy można przyjechać z psem?', 'tak, po wcześniejszym uzgodnieniu. napisz, z kim przyjeżdżasz — przygotujemy pokój.'],
  ['czy śniadanie jest w cenie?', 'lekki koszyk śniadaniowy jest opcjonalny. dodaj informację w wiadomości, a potwierdzimy szczegóły.'],
  ['czy od razu mam rezerwację?', 'nie. formularz przygotowuje wiadomość e-mail. termin potwierdzimy osobiście, po sprawdzeniu dostępności.'],
];

function App() {
  const [roomId, setRoomId] = useState('double');
  const [arrival, setArrival] = useState('');
  const [departure, setDeparture] = useState('');
  const [guests, setGuests] = useState('2');
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState('');
  const [openQuestion, setOpenQuestion] = useState(0);
  const selectedRoom = rooms.find((room) => room.id === roomId) ?? rooms[1];
  const nights = arrival && departure ? Math.max(0, Math.ceil((new Date(`${departure}T00:00:00`) - new Date(`${arrival}T00:00:00`)) / 86400000)) : 0;
  const total = nights * selectedRoom.price;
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

  function submit(event) {
    event.preventDefault();
    if (!arrival || !departure || new Date(`${departure}T00:00:00`) <= new Date(`${arrival}T00:00:00`)) {
      setStatus('wyjazd powinien być później niż przyjazd.');
      return;
    }
    const subject = encodeURIComponent(`motel 11 / zapytanie o pobyt / ${selectedRoom.name}`);
    const body = encodeURIComponent(`cześć! proszę o sprawdzenie dostępności.\n\npokój: ${selectedRoom.name}\nprzyjazd: ${arrival}\nwyjazd: ${departure}\nliczba nocy: ${nights}\ngoście: ${guests}\ne-mail: ${email}\nszacunkowo: ${total} zł.\n\ndajcie znać, czy termin jest wolny.`);
    setStatus('otwieramy wiadomość. poczekaj na nasze potwierdzenie.');
    window.location.href = `mailto:hej@motel11.example?subject=${subject}&body=${body}`;
  }

  return (
    <>
      <header className="header" id="top"><a className="brand" href="#top" aria-label="motel 11 — początek"><span className="brand__symbol">~</span><span>motel <b>11</b><small>mały pobyt nad wodą</small></span></a><nav aria-label="menu główne"><a href="#pokoje">pokoje</a><a href="#nasz-rytm">nasz rytm</a><a href="#okolica">okolica</a><a href="#pytania">pytania</a></nav><a className="header__cta" href="#rezerwacja">zapytaj o pobyt <span>↗</span></a></header>
      <main id="main">
        <section className="hero" aria-labelledby="hero-title"><div className="hero__eyebrow"><span className="hero__dot"/>mały motel · bałtycki brzeg · 54°N</div><div className="hero__grid"><div className="hero__copy"><p className="eyebrow">czasem wystarczy zjechać z drogi</p><h1 id="hero-title">zostań<br/><em>przy brzegu.</em></h1><p className="hero__lead">mało pokoi. miękkie światło. poranki, które nie każą się spieszyć.</p><a className="button" href="#pokoje">poznaj motel <span>↓</span></a><div className="hero__foot"><span>11 POKOI</span><i/><span>OD 15:00</span><i/><span>BLISKO MORZA</span></div></div><figure className="hero__photo"><img src={coastImage} alt="Jasny pokój hotelowy z otwartym balkonem i widokiem na Bałtyk" fetchPriority="high"/><span className="hero__photo-label">pokój z widokiem · zdjęcie poglądowe</span><a href="https://www.pexels.com/photo/coastal-hotel-room-overlooking-the-sea-35857662/" target="_blank" rel="noreferrer">zdjęcie: christoph sixt / pexels ↗</a><span className="hero__photo-sticker">wolniej<br/>też dobrze</span></figure></div><span className="hero__side-note">zostaw trochę miejsca na nic</span><a className="hero__scroll" href="#nasz-rytm" aria-label="przewiń niżej"><span>↓</span></a></section>

        <div className="soft-ticker" aria-hidden="true"><div><span>morze jest blisko</span><i>✳</i><span>czas też może płynąć wolniej</span><i>✳</i><span>motel 11</span><i>✳</i><span>morze jest blisko</span><i>✳</i><span>czas też może płynąć wolniej</span><i>✳</i></div></div>

        <section className="intro section" id="nasz-rytm"><div className="intro__index reveal"><span>01</span><i/><small>nasz mały kawałek spokoju</small></div><div className="intro__body reveal"><p className="eyebrow">bez wielkich planów</p><h2>mniej planu.<br/><em>więcej powietrza.</em></h2><p>motel 11 to kameralny przystanek w nadmorskiej okolicy. nie obiecujemy złotych klamek. obiecujemy dobrą pościel, łatwy przyjazd i odrobinę ciszy, której czasem brakuje.</p><p>zostaw samochód, przewietrz głowę i zobacz, jak wygląda dzień, kiedy nigdzie nie trzeba być na czas.</p><a className="text-link" href="#okolica">poznaj okolicę <span>↘</span></a></div><div className="intro__orb" aria-hidden="true"><span>morze</span><b>~</b><span>oddech</span></div></section>

        <section className="rooms section" id="pokoje" aria-labelledby="rooms-title"><div className="rooms__header reveal"><div><p className="eyebrow">02 / wybierz swój pokój</p><h2 id="rooms-title">dobrze<br/><em>się śpi.</em></h2></div><p>każdy pokój ma własną łazienkę, świeżą pościel i porządne zasłony. wybierz taki, który pasuje do twojego tempa.</p></div><div className="room-list">{rooms.map((room, index) => <article className="room-item reveal" key={room.id}><span className="room-item__number">0{index + 1}</span><div className="room-item__name"><small>{room.guests}</small><h3>{room.name}</h3><p>{room.description}</p></div><span className="room-item__detail">{room.detail}</span><div className="room-item__price"><strong>{room.price} zł</strong><small>/ noc, od</small></div><button type="button" aria-label={`wybierz ${room.name}`} onClick={() => { setRoomId(room.id); document.getElementById('rezerwacja')?.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }); }}>↗</button></article>)}</div><p className="rooms__note">ceny są przykładowe. ostateczną kwotę potwierdzimy razem z dostępnością i wybranym terminem.</p></section>

        <section className="rituals" aria-labelledby="rituals-title"><div className="rituals__top"><div className="rituals__photo reveal"><img src={roomImage} alt="Spokojny pokój z drewnianą podłogą i miękkim, jasnym łóżkiem" loading="lazy"/><a href="https://www.pexels.com/photo/interior-design-of-hotel-room-19045884/" target="_blank" rel="noreferrer">zdjęcie: luca luperto / pexels ↗</a></div><div className="rituals__heading reveal"><p className="eyebrow">03 / małe rytuały</p><h2 id="rituals-title">dzień<br/>zaczyna<br/><em>się sam.</em></h2><p>nie ustawiamy budzika. zamiast tego zostawiamy kawę, otwarte okno i drogę na plażę.</p></div></div><div className="ritual-grid">{rituals.map(([number, title, text]) => <article className="ritual reveal" key={number}><span>{number}</span><h3>{title}</h3><p>{text}</p></article>)}</div></section>

        <section className="coast" id="okolica"><div className="coast__copy reveal"><p className="eyebrow">04 / tuż obok</p><h2>trochę<br/>morza.<br/><em>trochę lasu.</em></h2><p>przyjedź na weekend, zostań na spacerze. w okolicy znajdziesz szeroką plażę, ścieżki przez sosnowy las i małe miejsca na coś ciepłego.</p><a className="text-link" href="mailto:hej@motel11.example?subject=co%20warto%20zobaczyc">poproś o nasze wskazówki <span>↗</span></a></div><div className="coast__illustration reveal" aria-label="Ilustracja nadmorskiej okolicy"><div className="coast__sun"/><div className="coast__horizon coast__horizon--one"/><div className="coast__horizon coast__horizon--two"/><div className="coast__horizon coast__horizon--three"/><span className="coast__label">bałtyk / blisko / cicho</span><span className="coast__pin">11</span><span className="coast__compass">N ↑</span></div></section>

        <section className="booking" id="rezerwacja"><div className="booking__intro reveal"><p className="eyebrow">05 / twój spokojny termin</p><h2>kiedy<br/><em>przyjeżdżasz?</em></h2><p>wyślij nam kilka informacji. sprawdzimy, czy mamy wolny pokój i wrócimy do ciebie z potwierdzeniem.</p><div className="booking__note"><span>✳</span><p>bez płatności online.<br/>najpierw spokojnie ustalamy szczegóły.</p></div></div><form className="booking-form reveal" onSubmit={submit}><div className="booking-form__top"><span>zapytanie o pobyt</span><b>m.11</b></div><label className="field field--full">wybierz pokój<select value={roomId} onChange={(event) => setRoomId(event.target.value)}>{rooms.map((room) => <option value={room.id} key={room.id}>{room.name} · od {room.price} zł / noc</option>)}</select></label><div className="field-row"><label className="field">przyjazd<input type="date" min={minDate} required value={arrival} onChange={(event) => setArrival(event.target.value)}/></label><label className="field">wyjazd<input type="date" min={arrival || minDate} required value={departure} onChange={(event) => setDeparture(event.target.value)}/></label></div><div className="field-row"><label className="field">goście<select value={guests} onChange={(event) => setGuests(event.target.value)}><option value="1">1 osoba</option><option value="2">2 osoby</option><option value="3">3 osoby</option><option value="4">4 osoby</option></select></label><label className="field">twój e-mail<input type="email" placeholder="adres@email.pl" required value={email} onChange={(event) => setEmail(event.target.value)}/></label></div>{nights > 0 && <div className="booking-form__estimate"><span>wstępnie · {nights} {nights === 1 ? 'noc' : nights < 5 ? 'noce' : 'nocy'}</span><strong>{total} zł</strong></div>}<button className="booking-form__submit" type="submit">wyślij zapytanie <span>↗</span></button><p className="booking-form__status" aria-live="polite">{status}</p><p className="booking-form__fineprint">formularz otwiera aplikację pocztową. termin jest zarezerwowany dopiero po naszym potwierdzeniu.</p></form></section>

        <section className="faq section" id="pytania"><div className="faq__heading reveal"><p className="eyebrow">06 / najczęstsze pytania</p><h2>zanim<br/><em>przyjedziesz.</em></h2><p>małe odpowiedzi na małe pytania.</p></div><div className="faq__list">{questions.map(([question, answer], index) => <details className="faq-item reveal" key={question} open={openQuestion === index}><summary onClick={(event) => { event.preventDefault(); setOpenQuestion((current) => current === index ? -1 : index); }}><span>0{index + 1}</span><b>{question}</b><i>{openQuestion === index ? '−' : '+'}</i></summary><p>{answer}</p></details>)}</div></section>
      </main>
      <footer className="footer"><a className="brand brand--footer" href="#top"><span className="brand__symbol">~</span><span>motel <b>11</b><small>mały pobyt nad wodą</small></span></a><p>zostań odrobinę<br/><em>dłużej.</em></p><div><a href="mailto:hej@motel11.example">hej@motel11.example</a><a href="tel:+48585551111">+48 585 551 111</a></div><small>motel 11 to projekt koncepcyjny. lokalizacja, ceny, kontakt i udogodnienia są przykładowe. zdjęcia poglądowe: pexels — źródła przy fotografiach.</small><span className="footer__mark">© 2026 · łagodniej też można</span></footer>
    </>
  );
}

createRoot(document.getElementById('root')).render(<React.StrictMode><App/></React.StrictMode>);
