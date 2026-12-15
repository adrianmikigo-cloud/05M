/**
 * Wszystkie dane konkretnego sklepu. Przy tworzeniu kolejnej strony zmień tylko ten plik.
 * Numer telefonu w phoneHref zapisz w formacie międzynarodowym, bez spacji.
 */
export const shop = {
  name: '„Różana” Kwiaciarnia',
  owner: 'Anna Kwiatkowska',
  street: 'ul. Kwiatowa 7',
  city: '00-001 Warszawa',
  phone: '+48 600 111 222',
  phoneHref: '+48600111222',
  email: 'buro@rozana.pl',
  nip: '000-000-00-00',
  regon: '000000000',
  lat: 52.2297,
  lng: 21.0122,
  hours: 'pon–pt 8–19, sob 8–15',
  founded: 2012,
} as const;

export const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${shop.lat},${shop.lng}`;
