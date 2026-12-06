# Užduotis DigitSF sistemai: nuoroda į denero.eu

**Tikslas:** kad Google ir AI paieška suprastų, jog digitsf.denero.eu ir denero.eu
aprašo tą patį produktą – DENERO DigitSF. denero.eu jau rodo į digitsf.denero.eu/apie/,
dabar reikia nuorodos atgal.

**Kur:** puslapyje https://digitsf.denero.eu/apie/ (tame faile/komponente, kuris generuoja /apie/ puslapį).

## 1. Matoma nuoroda (tikrame HTML, ne tik per JavaScript)

Puslapio apačioje (arba prie kontaktų / „Apie“ teksto) pridėti:

```html
<p>DENERO DigitSF pristatymas DENERO svetainėje:
  <a href="https://denero.eu/digitsf/">denero.eu/digitsf</a>
</p>
```

Jei svetainė turi poraštę (footer) visuose puslapiuose – tą pačią nuorodą verta įdėti ir ten.

## 2. Struktūriniai duomenys (JSON-LD)

Jei puslapyje jau yra `<script type="application/ld+json">` su `"@type": "SoftwareApplication"` –
į jį pridėti eilutes (nekeisti kitų laukų):

```json
"sameAs": ["https://denero.eu/sprendimai/denero-digitsf/"],
"publisher": {
  "@type": "Organization",
  "@id": "https://denero.eu/#organization",
  "name": "DENERO, MB",
  "url": "https://denero.eu/"
}
```

Jei JSON-LD nėra – įdėti į `<head>`:

```html
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  "name": "DENERO DigitSF",
  "applicationCategory": "BusinessApplication",
  "operatingSystem": "Web, Android, iOS",
  "url": "https://digitsf.denero.eu/apie/",
  "sameAs": ["https://denero.eu/sprendimai/denero-digitsf/"],
  "offers": { "@type": "Offer", "price": 0, "priceCurrency": "EUR",
              "description": "Nuo 0 € – mokate tiek, kiek naudojate, arba pagal planą" },
  "publisher": { "@type": "Organization", "@id": "https://denero.eu/#organization",
                 "name": "DENERO, MB", "url": "https://denero.eu/" }
}
</script>
```

## 3. Patikrinti

1. Atidaryti https://digitsf.denero.eu/apie/ → dešiniu pelės klavišu „Rodyti puslapio šaltinį“
   (View page source) → paieškoje (Ctrl+F) įvesti `denero.eu/digitsf` – turi rasti nuorodą.
2. https://search.google.com/test/rich-results → įvesti https://digitsf.denero.eu/apie/ →
   turi rodyti „Programinė įranga“ (SoftwareApplication) be klaidų.
3. Google Search Console (jei digitsf.denero.eu pridėtas) → „Tikrinti URL“ →
   https://digitsf.denero.eu/apie/ → „Prašyti indeksuoti“.
