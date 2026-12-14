type View = 'gallery' | 'compact' | 'list';

const grid = document.querySelector<HTMLElement>('[data-events-grid]');
if (!grid) {
  // brak sekcji wydarzeń — nic nie robimy
} else {
  const cards = [...grid.querySelectorAll<HTMLElement>('.event-card')];
  const chips = [...document.querySelectorAll<HTMLButtonElement>('[data-filter-category]')];
  const cityButtons = [...document.querySelectorAll<HTMLButtonElement>('[data-city-filter]')];
  const searchInput = document.querySelector<HTMLInputElement>('[data-search-input]');
  const viewButtons = [...document.querySelectorAll<HTMLButtonElement>('[data-view]')];
  const resultsCount = document.querySelector<HTMLElement>('[data-results-count]');
  const emptyState = document.querySelector<HTMLElement>('[data-events-empty]');
  const resetButtons = [...document.querySelectorAll<HTMLButtonElement>('[data-reset-filters]')];
  const resultsReset = document.querySelector<HTMLElement>('.results-line .reset');

  const normalize = (value: string) =>
    value.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();

  const plural = (n: number) =>
    n === 1
      ? 'wydarzenie'
      : n % 10 >= 2 && n % 10 <= 4 && (n % 100 < 12 || n % 100 > 14)
        ? 'wydarzenia'
        : 'wydarzeń';

  const haystacks = cards.map((card) => normalize(card.dataset.search ?? ''));
  const cityKeys = cards.map((card) => normalize(card.dataset.city ?? ''));
  const categoryKeys = cards.map((card) => card.dataset.category ?? '');
  let previouslyHidden = cards.map((card) => card.classList.contains('is-hidden'));

  const state = {
    category: 'all',
    city: '',
    query: '',
    view: 'gallery' as View,
  };

  const matches = (index: number) => {
    const inCategory = state.category === 'all' || categoryKeys[index] === state.category;
    const inCity = !state.city || cityKeys[index] === normalize(state.city);
    const query = normalize(state.query.trim());
    const inQuery = !query || haystacks[index].includes(query);
    return inCategory && inCity && inQuery;
  };

  const syncChips = () => {
    chips.forEach((chip) => {
      chip.setAttribute('aria-pressed', String(chip.dataset.filterCategory === state.category));
    });
    cityButtons.forEach((button) => {
      button.setAttribute('aria-pressed', String(normalize(button.dataset.cityFilter ?? '') === normalize(state.city)));
      button.classList.toggle('is-active', normalize(button.dataset.cityFilter ?? '') === normalize(state.city));
    });
  };

  const syncView = () => {
    grid.classList.toggle('view-compact', state.view === 'compact');
    grid.classList.toggle('view-list', state.view === 'list');
    viewButtons.forEach((button) => {
      button.setAttribute('aria-pressed', String(button.dataset.view === state.view));
    });
  };

  const syncUrl = () => {
    const params = new URLSearchParams();
    if (state.category !== 'all') params.set('kategoria', state.category);
    if (state.city) params.set('miasto', state.city);
    if (state.query.trim()) params.set('q', state.query.trim());
    if (state.view !== 'gallery') params.set('widok', state.view);
    const query = params.toString();
    const url = query ? `${window.location.pathname}?${query}` : window.location.pathname;
    window.history.replaceState(null, '', url);
  };

  const applyFilters = () => {
    let shown = 0;
    cards.forEach((card, index) => {
      const ok = matches(index);
      const wasHidden = previouslyHidden[index];
      if (ok) {
        shown += 1;
        if (wasHidden) {
          card.classList.remove('is-entering');
          void card.offsetWidth;
          card.classList.add('is-entering');
        }
      } else {
        card.classList.remove('is-entering');
      }
      card.classList.toggle('is-hidden', !ok);
      previouslyHidden[index] = !ok;
    });

    if (resultsCount) {
      resultsCount.textContent =
        shown === cards.length
          ? `${cards.length} ${plural(cards.length)} w kalendarzu`
          : `Wyświetlono ${shown} z ${cards.length} ${plural(cards.length)}`;
    }
    if (emptyState) emptyState.classList.toggle('is-visible', shown === 0 && cards.length > 0);
    if (resultsReset) resultsReset.classList.toggle('is-visible', state.category !== 'all' || state.city !== '' || state.query.trim() !== '');
  };

  const resetFilters = () => {
    state.category = 'all';
    state.city = '';
    state.query = '';
    if (searchInput) searchInput.value = '';
    syncChips();
    applyFilters();
    syncUrl();
  };

  chips.forEach((chip) => {
    chip.addEventListener('click', () => {
      state.category = chip.dataset.filterCategory ?? 'all';
      syncChips();
      applyFilters();
      syncUrl();
    });
  });

  cityButtons.forEach((button) => {
    button.addEventListener('click', () => {
      const city = button.dataset.cityFilter ?? '';
      state.city = normalize(state.city) === normalize(city) ? '' : city;
      syncChips();
      applyFilters();
      syncUrl();
      document.getElementById('wydarzenia')?.scrollIntoView({
        behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth',
        block: 'start',
      });
    });
  });

  resetButtons.forEach((button) => {
    button.addEventListener('click', resetFilters);
  });

  viewButtons.forEach((button) => {
    button.addEventListener('click', () => {
      state.view = (button.dataset.view as View) || 'gallery';
      syncView();
      syncUrl();
    });
  });

  let searchTimer = 0;
  const onSearch = () => {
    window.clearTimeout(searchTimer);
    searchTimer = window.setTimeout(() => {
      state.query = searchInput?.value ?? '';
      applyFilters();
      syncUrl();
    }, 160);
  };
  searchInput?.addEventListener('input', onSearch);
  searchInput?.addEventListener('search', onSearch);

  // Stan początkowy z adresu URL (np. ?kategoria=koncerty&miasto=tczew).
  const params = new URLSearchParams(window.location.search);
  const initialCategory = params.get('kategoria');
  if (initialCategory && chips.some((chip) => chip.dataset.filterCategory === initialCategory)) {
    state.category = initialCategory;
  }
  const initialCity = params.get('miasto');
  if (initialCity) state.city = initialCity;
  const initialQuery = params.get('q');
  if (initialQuery) {
    state.query = initialQuery;
    if (searchInput) searchInput.value = initialQuery;
  }
  const initialView = params.get('widok');
  if (initialView === 'compact' || initialView === 'list' || initialView === 'gallery') {
    state.view = initialView;
  }

  syncChips();
  syncView();
  applyFilters();
}
