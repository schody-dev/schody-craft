# Schody Craft

Nowa wersja strony klubokawiarni Schody (Plac Solny 13, Wrocław).
Next.js App Router + TypeScript, Vercel Blob jako magazyn menu
i rezerwacji, panel admina pod `/admin` (hasło w `MENU_ADMIN_PIN`),
PWA instalowalna na Androidzie.

## Zarządzanie z telefonu
1. Wejdź na `/admin`, zaloguj się hasłem.
2. Edytuj menu (nazwa, opis, cena, kategoria, dostępność) i zapisz.
3. Przeglądaj rezerwacje z formularza.

Hasło ustawiasz w Vercelu: projekt → Settings → Environment Variables
→ `MENU_ADMIN_PIN` (Production + Preview), potem redeploy.
