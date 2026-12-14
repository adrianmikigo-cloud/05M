import type { EventItem } from '../data/events';
import { categoryMeta } from '../data/events';
import { dayNumber, formatDateLong, monthShort, weekdayName } from '../utils/format';

const rawEvents = (window as unknown as { __EVENTS__?: EventItem[] }).__EVENTS__;
const events: EventItem[] = Array.isArray(rawEvents) ? rawEvents : [];

const dialog = document.querySelector<HTMLDialogElement>('#event-modal');
if (!dialog) {
  // brak modala — nic nie robimy
} else {
  const heroEl = document.getElementById('modal-hero');
  const dayEl = document.getElementById('modal-day');
  const monthEl = document.getElementById('modal-month');
  const weekdayEl = document.getElementById('modal-weekday');
  const kickerEl = document.getElementById('modal-kicker');
  const titleEl = document.getElementById('modal-title');
  const metaEl = document.getElementById('modal-meta');
  const descEl = document.getElementById('modal-desc');
  const noteEl = document.getElementById('modal-note');
  const sourceEl = document.getElementById('modal-source') as HTMLAnchorElement | null;
  const icsButton = document.getElementById('modal-ics') as HTMLButtonElement | null;

  let current: EventItem | null = null;
  let closeTimer = 0;

  const pad = (value: number) => String(value).padStart(2, '0');

  const priceLabel = (event: EventItem) => {
    if (event.free) return 'Wstęp wolny';
    if (event.price) return `Bilet: ${event.price}`;
    return 'Cena: brak informacji — sprawdź u organizatora';
  };

  const fillMeta = (event: EventItem) => {
    metaEl.innerHTML = '';
    const rows: [string, string][] = [
      ['Data', formatDateLong(event.date)],
      ['Godzina', event.time ? event.time : 'do ustalenia'],
      ['Miasto', event.city],
      ['Miejsce', event.venue],
      ['Bilet', priceLabel(event)],
    ];
    rows.forEach(([key, value]) => {
      const li = document.createElement('li');
      const k = document.createElement('span');
      k.className = 'k';
      k.textContent = key;
      const v = document.createElement('span');
      v.className = 'v';
      v.textContent = value;
      li.append(k, v);
      metaEl.append(li);
    });
  };

  const open = (event: EventItem) => {
    const meta = categoryMeta(event.category);
    current = event;
    heroEl?.style.setProperty('--p1', meta.p1);
    heroEl?.style.setProperty('--p2', meta.p2);
    if (heroEl) {
      heroEl.classList.toggle('has-image', Boolean(event.image));
      heroEl.style.setProperty('--modal-image', event.image ? `url('/05M/${event.image}')` : 'none');
    }
    if (dayEl) dayEl.textContent = dayNumber(event.date);
    if (monthEl) monthEl.textContent = monthShort(event.date);
    if (weekdayEl) weekdayEl.textContent = weekdayName(event.date);
    if (kickerEl) kickerEl.textContent = meta.label;
    if (titleEl) titleEl.textContent = event.title;
    fillMeta(event);
    if (descEl) descEl.textContent = event.description;
    if (noteEl) {
      noteEl.hidden = !event.note;
      noteEl.textContent = event.note ?? '';
    }
    if (sourceEl) sourceEl.href = event.sourceUrl;
    dialog.classList.remove('is-closing');
    if (typeof dialog.showModal === 'function') {
      dialog.showModal();
    } else {
      dialog.setAttribute('open', '');
    }
    document.body.classList.add('modal-open');
    dialog.querySelector<HTMLElement>('.modal-close')?.focus();
  };

  const close = () => {
    if (!dialog.open) return;
    dialog.classList.add('is-closing');
    window.clearTimeout(closeTimer);
    closeTimer = window.setTimeout(() => {
      if (typeof dialog.close === 'function') dialog.close();
      else dialog.removeAttribute('open');
      document.body.classList.remove('modal-open');
      dialog.classList.remove('is-closing');
      current = null;
    }, 220);
  };

  dialog.addEventListener('close', () => {
    document.body.classList.remove('modal-open');
    dialog.classList.remove('is-closing');
    current = null;
  });

  dialog.addEventListener('cancel', (event) => {
    event.preventDefault();
    close();
  });

  dialog.addEventListener('click', (event) => {
    if (event.target === dialog) close();
  });

  document.addEventListener('click', (event) => {
    const trigger = (event.target as Element | null)?.closest?.('[data-open-event]');
    if (!trigger) return;
    const id = trigger.getAttribute('data-open-event');
    const found = events.find((item) => item.id === id);
    if (found) open(found);
  });

  /* --- eksport do kalendarza (.ics) --- */

  const escapeText = (value: string) =>
    value
      .replace(/\\/g, '\\\\')
      .replace(/;/g, '\\;')
      .replace(/,/g, '\\,')
      .replace(/\n/g, '\\n');

  const localStamp = (date: Date) =>
    `${date.getFullYear()}${pad(date.getMonth() + 1)}${pad(date.getDate())}T${pad(date.getHours())}${pad(date.getMinutes())}00`;

  const icsFor = (event: EventItem) => {
    const start = new Date(`${event.date}T${event.time || '00:00'}:00`);
    const end = new Date(start.getTime() + 2 * 60 * 60 * 1000);
    const stamp = new Date();
    const stampValue = `${stamp.getUTCFullYear()}${pad(stamp.getUTCMonth() + 1)}${pad(stamp.getUTCDate())}T${pad(stamp.getUTCHours())}${pad(stamp.getUTCMinutes())}${pad(stamp.getUTCSeconds())}Z`;
    return [
      'BEGIN:VCALENDAR',
      'VERSION:2.0',
      'PRODID:-//Kociewie Live//Kalendarz wydarzeń//PL',
      'CALSCALE:GREGORIAN',
      'BEGIN:VEVENT',
      `UID:${event.id}@kociewie-live`,
      `DTSTAMP:${stampValue}`,
      `DTSTART:${localStamp(start)}`,
      `DTEND:${localStamp(end)}`,
      `SUMMARY:${escapeText(event.title)}`,
      `LOCATION:${escapeText(event.city + (event.venue ? ', ' + event.venue : ''))}`,
      `DESCRIPTION:${escapeText(event.description)}`,
      `URL:${event.sourceUrl}`,
      'END:VEVENT',
      'END:VCALENDAR',
    ].join('\r\n');
  };

  icsButton?.addEventListener('click', () => {
    if (!current) return;
    const blob = new Blob([icsFor(current)], { type: 'text/calendar;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${current.id}.ics`;
    document.body.append(link);
    link.click();
    link.remove();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  });
}
