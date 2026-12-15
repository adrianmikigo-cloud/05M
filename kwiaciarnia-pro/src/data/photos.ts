/**
 * Darmowe zdjęcia stockowe z Pexels. Ładowane bezpośrednio z CDN Pexels
 * w dużej rozdzielczości; source prowadzi do strony zdjęcia.
 */
const pexelsImage = (id: number, width = 3000) =>
  `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=${width}`;

export const photos = {
  hero: {
    src: pexelsImage(5927281, 3000),
    alt: 'Florystka układa różowo-biały bukiet na stole pełnym świeżych kwiatów',
    source: 'https://www.pexels.com/photo/hands-arranging-flower-bouquet-4238353/',
    sourceName: 'Pexels · praca florystki',
  },
  florist: {
    src: pexelsImage(5894100, 3000),
    alt: 'Ręce florystki wiążą bukiet w kameralnej pracowni',
    source: 'https://www.pexels.com/photo/hands-arranging-flower-bouquet-4238353/',
    sourceName: 'Pexels · bukiet układany ręcznie',
  },
  assortment: [
    {
      title: 'Bukiety na dobry dzień',
      category: 'BUKIETY',
      text: 'Kolorowe, lekkie, zupełnie po Twojemu. Powiedz nam, komu chcesz je podarować — resztę dobierzemy razem.',
      src: pexelsImage(32675189, 3000),
      alt: 'Różowe róże w szklanym wazonie, w miękkim świetle',
      source: 'https://www.pexels.com/photo/elegant-pink-roses-in-modern-glass-vase-32675189/',
      number: '01',
    },
    {
      title: 'Kwiaty do domu',
      category: 'KOMPOZYCJE',
      text: 'Do ulubionego wazonu, na stół albo po prostu tam, gdzie przyda się trochę koloru.',
      src: pexelsImage(12511442, 3000),
      alt: 'Pełny bukiet różowych róż ustawiony w przezroczystym wazonie',
      source: 'https://www.pexels.com/photo/vibrant-bouquet-of-pink-and-red-roses-in-vase-31748182/',
      number: '02',
    },
    {
      title: 'Dekoracje na ważne chwile',
      category: 'OPRAWA KWIATOWA',
      text: 'Ślub, kolacja, rodzinne spotkanie. Stworzymy oprawę, która nie zagłusza chwili — tylko pięknie ją dopełnia.',
      src: pexelsImage(29040932, 3000),
      alt: 'Jasna dekoracja kwiatowa na nakrytym stole weselnym',
      source: 'https://www.pexels.com/photo/elegant-wedding-table-decoration-with-floral-centerpiece-29040932/',
      number: '03',
    },
  ],
  gallery: [
    { title: 'Kolor, który poprawia dzień', src: pexelsImage(5927281, 3000), alt: 'Florystka przygotowuje kolorowy bukiet', source: 'https://www.pexels.com/photo/hands-arranging-flower-bouquet-4238353/' },
    { title: 'Róże w porannym świetle', src: pexelsImage(32675189, 3000), alt: 'Różowe róże w szklanym wazonie', source: 'https://www.pexels.com/photo/elegant-pink-roses-in-modern-glass-vase-32675189/' },
    { title: 'Kwiaty na wspólny stół', src: pexelsImage(29040932, 3000), alt: 'Świeże kwiaty dekorują stół na przyjęcie', source: 'https://www.pexels.com/photo/elegant-wedding-table-decoration-with-floral-centerpiece-29040932/' },
    { title: 'Chwila układania', src: pexelsImage(5894100, 3000), alt: 'Florystka przycina łodygi i układa bukiet', source: 'https://www.pexels.com/photo/hands-arranging-flower-bouquet-4238353/' },
    { title: 'Różany akcent', src: pexelsImage(3910065, 3000), alt: 'Różane kwiaty w szklanym wazonie na drewnianym stole', source: 'https://www.pexels.com/photo/a-beautiful-arrangement-of-pink-roses-in-a-clear-glass-vase-on-a-wooden-surface-indoors-3910065/' },
    { title: 'Biel i zieleń', src: pexelsImage(17001749, 3000), alt: 'Jasna kompozycja kwiatowa na stole weselnym', source: 'https://www.pexels.com/photo/elegant-floral-centerpiece-for-wedding-decoration-35353588/' },
    { title: 'Mały bukiet, wielka radość', src: pexelsImage(6022845, 3000), alt: 'Pastelowy bukiet trzymany w dłoniach', source: 'https://www.pexels.com/photo/florist-arranging-vibrant-floral-bouquet-32069252/' },
    { title: 'Na wyjątkowy wieczór', src: pexelsImage(12511442, 3000), alt: 'Różowy bukiet róż w eleganckim wazonie', source: 'https://www.pexels.com/photo/vibrant-bouquet-of-pink-and-red-roses-in-vase-31748182/' },
  ],
};
