# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Goście klubokawiarni Schody (Plac Solny 13, Wrocław): w dzień kawa i praca,
wieczorem kultura, w weekend house do 04:00. Główne zadanie strony: doprowadzić
gościa do rezerwacji stolika i pokazać rytm tygodnia. Właściciel zarządza menu
i rezerwacjami z telefonu (panel /admin, PWA, Android).

## Product Purpose

Strona lokalu z sekcjami: strona główna, wydarzenia, menu, rezerwacja, kontakt
oraz panel administracyjny. Sukces to rezerwacja stolika i aktualne menu bez
ingerencji programisty.

## Positioning

Klubokawiarnia, która zmienia się w ciągu doby: kawa w dzień, kultura wieczorem
(improwizacja, pub quiz, muzyka na żywo), house DJ-e w weekend do 04:00 —
w odnowionym w X 2026 wnętrzu z kulą dyskotekową i barem z niebieskim blatem.

## Operating Context

- Fakty potwierdzone przez właściciela: tel. 512 599 169; godziny pn 10–23,
  wt–śr 10–00, czw 10–01, pt–sob 10–04, niedz 10–22.
- Sylwester 31.12.2026 20:00, Odra Vice, bilety od 60 zł z toastem; zwykłe
  rezerwacje na 31.12 zablokowane w formularzu i API.
- Menu edytowalne z panelu /admin (zapis do Vercel Blob, widoczne od razu);
  rezerwacje z formularza trafiają do panelu.
- Repo schody-dev/schody-craft, produkcja schody-craft-schody.vercel.app;
  push na main deployuje automatycznie.

## Capabilities and Constraints

- Sekcje i funkcje poprzedniej wersji zachowane; elementy wizualne swobodne —
  mają pasować do projektu, nie go definiować (decyzja właściciela 2026-12-19).
- Strona adaptacyjna, wszystko do ogarnięcia z Androida; prawdziwe zdjęcia
  lokalu, nie stock udający wnętrze.
- Rezerwacje potwierdzane automatycznie, bez sprawdzania dostępności stolików.

## Brand Commitments

Nazwa „Schody", Plac Solny 13. Wnętrze po remoncie X 2026: surowe, lustra,
kula dyskotekowa, bar z niebieskim blatem, parkiet. Zdjęcia: materiały
właściciela (design/ASSETS.md).

## Evidence on Hand

- Prawdziwe zdjęcia lokalu z materiałów właściciela, źródła w design/ASSETS.md.
- Menu: 6 pozycji w 3 kategoriach, edytowalne w panelu.
- Brak: aktualne zdjęcie parkietu po remoncie (obecne jest sprzed remontu),
  social proof w hero. Nie fabrykować opinii ani liczb.

## Product Principles

1. Rezerwacja jest główną konwersją; każda sekcja prowadzi do niej bez tarcia.
2. Sekcje i funkcje trwałe, język wizualny wymienialny i dopasowany do lokalu.
3. Właściciel ogarnia wszystko z telefonu; panel jest częścią produktu.
4. Tylko prawdziwe zdjęcia i potwierdzone fakty o lokalu.
5. Widowiskowo, ale szybko i czytelnie na telefonie (reduced-motion, kontrast).
