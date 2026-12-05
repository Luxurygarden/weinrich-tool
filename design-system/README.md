# Edenova LABS — Design System

Marka ogrodów premium zamieniona w system: ekspercka (nie dekoracyjna), ciepła, ciemna, precyzyjna. Miedź i kość słoniowa na głębokiej, ciepłej czerni. Jedna myśl na kadr.

> Źródło: artefakt „Edenova LABS — Design System” (claude.ai, stan z 3.12.2026). Ten folder to jego kopia w repo.

## Co jest w środku

| Plik | Do czego |
| --- | --- |
| `tokens.json` | **Jedyne źródło prawdy.** Kolory (2 motywy), typografia, odstępy, promienie, poświaty. Każdy token ma opis użycia. |
| `tokens.css` | Zmienne CSS wygenerowane z `tokens.json`. Nie edytuj ręcznie. |
| `scripts/build-tokens.mjs` | Generator `tokens.css` (Node 18+, bez zależności). |
| `components/components.css` | Klasy komponentów: przycisk, karta, hero, znacznik AI. |
| `components/*.html` | Osobne podglądy: `button.html`, `card.html`, `hero.html`, `ai-badge.html`. |
| `components/sunburst.js` | Wzór „sunburst” (spirala kropek) do hero. |
| `assets/brand/`, `assets/motion/` | Banner 2000×500, kadr z liściem i logo, animacja miedzianej linii (7 s, 1080p). |
| `index.html` | Galeria całości z przełącznikiem motywu. |

## Szybki start

```html
<link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,500;1,500&family=Cinzel&family=Jost:wght@300;400;500&family=IBM+Plex+Mono&display=swap" rel="stylesheet">
<link rel="stylesheet" href="design-system/tokens.css">
<link rel="stylesheet" href="design-system/components/components.css">

<body class="eden-body">            <!-- ciemny motyw marki domyślnie -->
<html data-theme="light">           <!-- jasny motyw: dokumenty, audyty, checklisty -->
```

Podgląd lokalnie: `npx serve design-system` albo `python3 -m http.server -d design-system`, potem otwórz `index.html`.

Zmiana tokenu: edytuj `tokens.json` → `node design-system/scripts/build-tokens.mjs` → commit obu plików.

## Kolory

| Token | Ciemny (marka) | Jasny (dokumenty) | Użycie |
| --- | --- | --- | --- |
| `ground` | `#0a0807` | `#f6efe4` | Tło strony. |
| `surface` | `#14100d` | `#fbf7f0` | Karty, panele, wiersze tabel. |
| `surface-raised` | `#1e1813` | `#ffffff` | Karty podniesione, pola formularzy. |
| `ink` | `#f9eee0` | `#17110d` | Nagłówki i tekst główny. |
| `ink-muted` | `#a3988c` | `#6b5f52` | Tekst drugorzędny, podpisy. |
| `champagne` | `#edc595` | `#7a5a22` | Kursywna druga linia nagłówka, wyróżnienia. |
| `copper` | `#c98a5c` | `#8a5333` | Akcent: tekst i wypełnienie przycisku głównego. |
| `on-copper` | `#0a0807` | `#fbf7f0` | Tekst na wypełnieniu `copper`. |
| `copper-core` | `#a86c48` | `#a86c48` | Linia liścia z logo. Tylko znaki i linie, **nigdy tekst**. |
| `copper-glow` | `#d8a878` | `#c98a5c` | Kropki sunburst, odblask linii. Dekoracja. |
| `hairline` | `#8a6446` | `#9c7658` | Ramki 1px niosące znaczenie (≥3:1). |
| `hairline-soft` | `#3a2c20` | `#d9c9b4` | Ciche podziałki w kartach. Tylko dekoracja. |
| `focus` | `#edc595` | `#7a4527` | Pierścień fokusu 2px. |

## Typografia

| Klasa | Krój | Rozmiar | Użycie |
| --- | --- | --- | --- |
| `.t-display-xl` | Cormorant Garamond 500 | 72/72 | Pierwsza linia hero, w `ink`. |
| `.t-display-xl-italic` | Cormorant Garamond 500 italic | 72/72 | Druga linia hero, w `champagne`. |
| `.t-display-l` | Cormorant Garamond 500 | 48/52 | Tytuły sekcji. |
| `.t-display-m` | Cormorant Garamond 500 | 32/38 | Tytuły kart, hooki w reklamach. |
| `.t-wordmark` | Cinzel, tracking 0,32em | 32/40 | EDENOVA wersalikami. |
| `.t-wordmark-sub` | Jost, tracking 0,28em | 12/16 | „LABS” po wordmarku. |
| `.t-lead` | Jost 300 | 20/30 | Wstęp pod nagłówkiem, `ink-muted`. |
| `.t-body` | Jost 400 | 16/26 | Tekst domyślny. |
| `.t-body-sm` | Jost 400 | 14/22 | Podpisy, tabele, notatki. |
| `.t-eyebrow` | IBM Plex Mono, tracking 0,2em | 12/16 | Linia etykiet WERSALIKAMI. |
| `.t-code` | IBM Plex Mono | 13/20 | Shot listy, JSON, SOP. |

Kroje są dobrane do bannera „na oko” (Google Fonts). Przed drukiem potwierdź.

## Odstępy, promienie, poświaty

- Odstępy: `space-1` 4px · `space-2` 8 · `space-3` 12 · `space-4` 16 · `space-6` 24 · `space-8` 32 · `space-12` 48 · `space-16` 64 · `space-24` 96.
- Promienie: `radius-none` 0 (bloki, zdjęcia, tabele) · `radius-sm` 2px (przyciski, pola, znaczniki) · `radius-md` 6px (karty) · `radius-round` 50% (tylko pierścień i kropki).
- Poświaty: `glow-copper` (linia liścia, hover przycisku głównego), `glow-dot` (kropka sunburst). Tylko na ciemnym tle. Żadnych zwykłych cieni.

## Komponenty

### Przycisk — `.eden-btn`
- `--primary`: wypełnienie `copper`, tekst `on-copper`. **Jeden na widok.** Hover dodaje `glow-copper`.
- `--secondary`: przezroczysty, ramka `hairline`, tekst `ink`.
- `--text`: `copper`, podkreślony, bez ramki.
- Etykieta: krótki tryb rozkazujący, PL lub DE, zdanie zwykłe, bez emoji. W reklamie musi zgadzać się z landing page.
- Nie: dwa główne obok siebie, wypełnienie `copper-core` (tylko 4,4:1), zaokrąglone „pigułki”.

### Karta — `.eden-card`
- Tło `surface`, ramka `hairline-soft`, `radius-md`, padding `space-8`. Wariant `--raised` na `surface-raised`.
- Elementy: `__eyebrow` (mono, wersaliki), `__title` (`display-m`, kursywa w `<em>` = `champagne`), `__body`, `__rule`, `__meta`, `__actions`.
- Karta nie była zdefiniowana w artefakcie. To **propozycja** złożona z tokenów — zatwierdź albo popraw.

### Hero — `.eden-hero`
- Kompozycja bannera Edenova LABS: wordmark, dwuliniowy nagłówek (druga linia kursywą w `champagne`), linia etykiet, po prawej sunburst w pierścieniu `hairline`.
- Do nagłówków LinkedIn/WWW (banner 4:1) i kart tytułowych oferty B2B.
- Dajesz: nagłówek w dwóch częściach, opcjonalnie do 5 etykiet rozdzielonych ` · `.
- Nie: zdjęcia za tekstem, dodatkowe kolory, więcej niż jeden wzór.

### Znacznik AI — `.eden-ai-badge`
- Obowiązkowy na każdym filmie, zdjęciu i reklamie z realistycznym awatarem AI Piotra (AI Act art. 50 ust. 4): w pierwszej sekundzie i ponownie przy CTA.
- Tekst stały: `AI` (także w wersjach DE). W wideo w rogu (lewy górny, w strefie bezpiecznej); pod zdjęciem z linią „Mój cyfrowy sobowtór. Wiedza – prawdziwa.”
- Min. 5% wysokości kadru, nie mniej niż 24px przy 1080p. Etykieta platformy go nie zastępuje.

## Zasady treści

- **Głos.** Bezpośrednio, konkretnie, eksperckim tonem. Mów, co jest źle i co z tym robisz: „Ten taras ma 2 lata. Pod spodem jest bomba.” Bez korpomowy, wykrzykników i emoji.
- **Język.** PL domyślnie. Wersje DE pisane osobno (nie tłumaczone maszynowo). „PL & DE”, gdy oba rynki.
- **Osoba.** Piotr mówi „ja” (16 lat praktyki w PL i DE). Klient: „ty”/„Ihr” w reklamach, „Państwo”/„Sie” w dokumentach. Normy po nazwie (DIN 18318, FLL).
- **Nagłówek.** Dwie linie: zwykłe stwierdzenie, potem ta sama myśl kursywą jako puenta.
- **Wielkość liter.** Zdania zwykłe w nagłówkach i przyciskach. WERSALIKI tylko w linii mono i wordmarku. W tekście `Edenova LABS`, w wordmarku `EDENOVA`.
- **Słownik etykiet.** Banner: `PROJEKT · WYKONAWSTWO · AUDYT · AI · PL & DE`. Wideo: `Garden Design · Engineering · AI`.
- **Reklamy.** Jedna obietnica, dowód (przekrój, norma, wynik), jedno CTA zgodne z landing page. Marka i główny przekaz w pierwszych 5 s; logo na ekranie maks. 25% czasu.

## Zasady wizualne

- Ciemny motyw to marka. Jasny jest dla dokumentów, audytów i checklist.
- Jeden motyw graficzny: sunburst w pierścieniu. Nigdy jako tapeta.
- Linia: liść to jedna cienka miedziana linia z poświatą; ilustracje w tym samym stylu.
- Dużo pustej przestrzeni; treść do lewej, grafika po prawej.
- Formaty: banner 2000×500, wideo 1920×1080, reklamy 9:16 (1080×1920, tekst poza pasami UI) i 4:5 na LinkedIn.
- Ruch: spokojny. Linia rysuje się, pojawia, zatrzymuje. Bez odbić. W hookach cięcia co 1,5–3 s.
- Ikony: brak zestawu w źródle. Jeśli trzeba — cienkie 1,5px liniowe (styl Lucide) w `copper` lub `ink`. Bez emoji.
- Zdjęcia: prawdziwe ogrody i przekroje „pod powierzchnią”. Bez stockowych uścisków dłoni, bez niebiesko-fioletowych gradientów.

## Dostępność

Tekst ma min. 4,5:1 w obu motywach (`ink-muted` ≥6,2:1 na `ground`/`surface`/`surface-raised`; `copper` ≥6,1:1 w ciemnym, ≥5,4:1 w jasnym). `copper-core` i `hairline-soft` tylko do znaków. Fokus: pełny pierścień 2px `focus` z odstępem 2px. Wyłączone: 50% krycia.

## Zgodność

Każdy materiał z realistycznym awatarem AI Piotra ma `AiBadge` od pierwszej sekundy i ponownie przy CTA. Muzyka w reklamach tylko z bibliotek komercyjnych albo z własną licencją.
