const form = document.querySelector<HTMLFormElement>('[data-newsletter]');
if (!form) {
  // brak formularza — nic nie robimy
} else {
  const input = form.querySelector<HTMLInputElement>('[data-newsletter-input]');
  const errorEl = form.parentElement?.querySelector<HTMLElement>('[data-newsletter-error]') ?? null;
  const successEl = form.parentElement?.querySelector<HTMLElement>('[data-newsletter-success]') ?? null;

  const emailPattern = /^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i;

  const showError = (message: string) => {
    if (errorEl) {
      errorEl.textContent = message;
      errorEl.classList.add('is-visible');
    }
    input?.classList.add('is-invalid');
    input?.focus();
  };

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const value = input?.value.trim() ?? '';

    if (!emailPattern.test(value)) {
      showError('Podaj poprawny adres e-mail, np. imie@example.com.');
      return;
    }

    if (errorEl) errorEl.classList.remove('is-visible');
    input?.classList.remove('is-invalid');

    // Wdrożenie produkcyjne: podmień poniższy blok na wysłanie żądania do
    // własnego endpointu, np.:
    //   await fetch('/api/subscribe', { method: 'POST', headers: {...}, body: JSON.stringify({ email: value }) });
    // i pokaż ekran sukcesu dopiero po odpowiedzi serwera.
    form.classList.add('is-hidden');
    successEl?.classList.add('is-visible');
    successEl?.focus();
  });

  input?.addEventListener('input', () => {
    if (!emailPattern.test(input.value.trim())) return;
    input.classList.remove('is-invalid');
    if (errorEl) errorEl.classList.remove('is-visible');
  });
}
