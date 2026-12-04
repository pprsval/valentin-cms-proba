# Valentin CMS próbaoldal

A szerkesztőben a mentés, az előnézet és a publikálás továbbra is a szokásos módon működik.

## SEO-beállítások a szerkesztőben

- **Oldalbeállítások → Website SEO**. Az oldal címe, leírása, szerzője, alapértelmezett megosztási képe és nyelve a `seo.json` fájlban van. A **Website URL** az éles kezdőlap teljes címe, GitHub Pages esetén az alkönyvtárral együtt. A Search Console mezőbe az ellenőrző meta tag `content` értékét kell beírni. A kód az éles főoldalon jelenik meg.
- **Oldalbeállítások → Portfolio és Blog – SEO**, illetve az egyes projektek, About-változatok és cikkek **SEO Settings** csoportja. A cím, leírás és megosztási kép opcionális. Üres mezőnél az adott oldal adatai, majd a weboldal alapértékei lépnek életbe. Kikapcsolt **Search Engine Indexing** esetén az oldal `noindex` jelölést kap, és kimarad a sitemapből.
- A címlapi portré, a projekt- és cikkborítók és a galériaképek alternatív szövege a kép mellett szerkeszthető. A Markdown-képeké a képszintaxis szögletes zárójelébe kerül.

## Angol és magyar tartalom

- **Oldalbeállítások → About – English / About – Magyar**. A két változat külön szerkeszthető. A magyar cím és a törzsszöveg kitöltése teszi elérhetővé a `/hu/about/` oldalt. Addig az angol About lapon a HU felirat inaktív.
- **Blog**. Új cikkhez egy bejegyzést hozz létre, egyedi URL-azonosítóval. Add meg a címet és a törzsszöveget a **Magyar szöveg** alatt. Az **Angol fordítás** ugyanahhoz a bejegyzéshez később is hozzáadható. A **General Information** csoportban a dátum és a kategória, a **Media** csoportban a borítókép közös. A leírás és a SEO-mezők nyelvenként opcionálisak. A CMS előnézeti linkje a Blog-listát nyitja meg, ahol az EN/HU gombbal választhatsz.
- A Blog listái a `/blog/` és `/hu/blog/` útvonalakon érhetők el. A cikkek nyelvi URL-jei a fájlnévből készülnek. Nyelvváltáskor az oldal megjegyzi a választást az About és Blog navigációs hivatkozásokhoz. A váltó közvetlen linkjei JavaScript nélkül is használhatók.
- A korábbi angol Markdown-cikkek URL-jei megmaradnak. A korábbi magyar cikkek a `/hu/blog/` alá kerülnek a keresők számára, és a régi `/hu/<slug>/` hivatkozások is kiszolgálják ugyanazt a tartalmat. A régi bejegyzésekhez külön CMS-gyűjtemény tartozik. Az új kétnyelvű cikk angol változata a főoldali kiemelésekhez is választható.

## Ellenőrzés és telepítés

- `npm ci`, majd `npm run build`. A GitHub Pages változat helyi ellenőrzéséhez PowerShellben állítsd be a `$env:GITHUB_ACTIONS = 'true'` és `$env:GITHUB_REPOSITORY = 'pprsval/valentin-cms-proba'` változókat a build előtt. A GitHub Pages az éles oldal, a Netlify a pull requestek előnézete.
- A build létrehozza a `sitemap.xml` és `robots.txt` fájlt. Az előnézeti buildek és az adminoldal `noindex` jelölést kapnak. GitHub Pages alkönyvtáras telepítésnél a projekt `robots.txt` fájlja a projekt alatt érhető el, a keresők viszont a domain gyökerében keresik a számukra mérvadó fájlt. A sitemap teljes URL-je a Search Console-ban közvetlenül megadható. Saját domain gyökerében a `robots.txt` a szokásos helyen lesz.
- Saját domainre váltáskor a **Website URL** mezőt és a GitHub Pages domainbeállítását kell frissíteni. A build az éles URL útvonalából származtatja a GitHub Pages alkönyvtárát. A `SITE_BASE_PATH` környezeti változóval külön felülírható a kiszolgálás útvonala.

## Érintett fájlok

- `seo.json`, `page-seo.json` és `public/admin/config.yml` tartalmazzák a SEO-konfigurációt és a CMS-mezőket. Az adminoldal indexelését a `public/admin/index.html` tiltja.
- `src/lib/site.mjs`, `src/lib/content.js`, `src/lib/seo.js`, `src/lib/markdown.mjs` és `astro.config.mjs` állítja össze az URL-eket, a tartalmi változatokat és a metaadatokat.
- `src/layouts/SeoHead.astro`, `src/layouts/LanguageSwitch.astro`, `src/layouts/LanguagePreference.astro`, valamint az About, Entry, Header, Section és Listings sablonok jelenítik meg az oldalakat. A kétnyelvű cikkek Markdown-mezőit a `src/layouts/MarkdownBody.astro` rendereli.
- `src/pages/[...page].astro` váltja a korábbi `[section].astro` útvonalat. Mellette az `index.astro`, `sitemap.xml.js` és `robots.txt.js` kezeli a főoldalt és a keresőknek szóló fájlokat. A `src/content/about-hu.md` a kézzel megírt magyar About-változat helye.
- A `check-cms-changes.mjs` ellenőrzi az új CMS-fájlok publikálhatóságát. A `package.json` és a `package-lock.json` rögzíti az Astro által is használt Sätteri Markdown-renderert.

## Fejlesztés és CMS-piszkozatok

- A `cms/*` ágakat kizárólag a szerkesztő kezelje. Sablont, stílust, konfigurációt és workflow-t fejlesztői ágon módosítsunk, majd a `main` ágba egyesítsünk. Egy régi piszkozat előnézetének frissítéséhez se másoljunk sablont a CMS-ágra.
- A CMS content check a piszkozat változásait a közös őstől vizsgálja. A CMS-ben kezelt Markdown-fájlok, a blog és az oldalbeállítások JSON-fájljai, valamint a feltöltések engedélyezettek. A szerkeszthető tartalomtípusok változásakor frissítsük az engedélyezett útvonalakat is.
- Hibás ellenőrzés vagy összevonási konfliktus esetén ne publikáljuk a régi piszkozatot. Mentsük ki a kívánt tartalmat és a képeket, majd a friss főágból készítsünk tiszta tartalmi piszkozatot. A régi verziót a tartalom ellenőrzéséig őrizzük meg.
- A Pages új kiadás előtt ellenőrzi a beérkező CMS-commitokat is. A hibás kiadásnál az előző telepítés marad elérhető. Ez a telepítést védi; a GitHub-ágvédelmet nem helyettesíti. Kézi újratelepítés előtt ellenőrizzük a főágat.
