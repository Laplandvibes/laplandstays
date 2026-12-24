# Uusi ilme, yhteiset osat (20.12.2026)

Hubin (laplandvibes.com) hyväksytty ilme omina tiedostoinaan, jotta sivustot voivat ottaa sen käyttöön ilman kopioita. Uusia tiedostoja, ei korvaa `shared/Footer.tsx`:ää, kunnes Verkkokehittäjä on päättänyt siirtymisestä.

| Tiedosto | Mitä | Lähde hubissa |
|---|---|---|
| `ylapalkki.css` | Valkoinen yläpalkki, sininen logolevy, kieli- ja verkostovalikon vaaleat värit | `src/components/ylapalkki.css` |
| `fontti.css` | Schibsted Grotesk, otsikkofontti, alaosan leveysmuuttujat, risuaitamaski | `src/fontti.css` (yleinen osa) |
| `Footer.tsx`, `SomeKuvake.tsx` | Uusi alaosa (lumihanki, hahmokortit, somekuvakkeet omissa väreissä) | `src/shared/Footer.tsx` a1a89812 |
| `public/lv-footer-*.webp` | Alaosan kuvat, kopioidaan sivuston `public/`-kansioon | `public/` |
| `public/fonts/SchibstedGrotesk-*` | Kirjasimet ja lisenssi, kopioidaan sivuston `public/fonts/`-kansioon | `public/fonts/` |

Käyttö sivustolla: `import "../shared/uusiIlme/fontti.css"` (main.tsx, index.css:n jälkeen) ja `import "../shared/uusiIlme/ylapalkki.css"` yläpalkin komponentissa. Alaosa: `import SharedFooter from "../shared/uusiIlme/Footer"`. Sanamerkki tulee sivuston omasta `lvSanamerkki.ts`-tiedostosta yhdestä komponentista, jotta Heron uudet leveämmät merkit voi vaihtaa kerralla.

`osat.css`: etusivun yhteinen järjestelmä (`.ev-sisus`, `.ev-osio`, `.ev-ots`, `.ev-nappi`, `.ev-kortti`, `.ev-paneeli`, taustan liuku `--yla` / `--ala`), hubin `src/components/home/etusivu.css`:n yleinen osa. Hubin omat osiot (paikkavalinta, verkostokartta, ajoreitit) eivät ole mukana.
