# Dog fetch – 10 s stickman video (B1 Minimal Line Art)

- `preview.mp4` – podgląd 16:9, 10 s (status: technical preview, czeka na zatwierdzenie).
- `project.json` – projekt B1 z repozytorium kaomei/stickman-video-director (skill `directing-stickman-videos`).
- `narration.wav` – lektor (EN), `preview.srt` – napisy.
- `art/` – grafiki psa i piłki (`make_art.py`).
- `ambience.wav` – generowane tło dźwiękowe.
- `music.mp3` – „Carefree” (CC BY 4.0) z biblioteki skilla. **Wymaga podania autorstwa w publikacji.**

Render pełny: `node scripts/autopilot.mjs render project.json` po zatwierdzeniu podglądu.

## Status końcowy
- Zatwierdzone przez użytkownika: `dog-fetch-10s-final.mp4` (kopia `preview.mp4`, 10 s, 16:9).
- Uwaga: niezależna recenzja wymagana przez skill (`--visual-review`) nie została wykonana, więc pełny render przez `autopilot.mjs render` nie został uruchomiony.
