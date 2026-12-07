# Valentin CMS próbaoldal

A szerkesztőben a mentés, az előnézet és a publikálás továbbra is a szokásos módon működik.

## SEO-beállítások a szerkesztőben

- **Oldalbeállítások → Website SEO**. Az oldal címe, leírása, szerzője, alapértelmezett megosztási képe és nyelve a `seo.json` fájlban van. A **Website URL** az éles HTTPS-domain címe, `https://valentinperes.com/`. A Search Console mezőbe az ellenőrző meta tag `content` értékét kell beírni. A kód az éles főoldalon jelenik meg.
- **Oldalbeállítások → Portfolio és Blog – SEO**, illetve az egyes projektek, About-változatok és cikkek **SEO Settings** csoportja. A cím, leírás és megosztási kép opcionális. Ha üresen hagyod őket, az oldal címe, leírása vagy nyelvének megfelelő szövegkivonata és borítóképe adja az alapot. Ezek hiányában az oldal nyelve és a weboldal alapértékei alapján készülnek a metaadatok. Kikapcsolt **Search Engine Indexing** esetén az oldal `noindex` jelölést kap, és kimarad a sitemapből.
- A címlapi portré, a projekt- és cikkborítók és a galériaképek alternatív szövege a kép mellett szerkeszthető. A Markdown-képeké a képszintaxis szögletes zárójelébe kerül.

## Angol és magyar tartalom

- **Oldalbeállítások → About – English / About – Magyar**. A két változat külön szerkeszthető. A magyar cím és a törzsszöveg kitöltése teszi elérhetővé a `/hu/about/` oldalt. Addig az angol About lapon a HU felirat inaktív.
- **Blog**. Új cikkhez egy bejegyzést hozz létre, egyedi URL-azonosítóval. Add meg a címet és a törzsszöveget a **Magyar szöveg** alatt. Az **Angol fordítás** ugyanahhoz a bejegyzéshez később is hozzáadható. A **General Information** csoportban a dátum és a kategória, a **Media** csoportban a borítókép közös. A leírás és a SEO-mezők nyelvenként opcionálisak. A CMS előnézeti linkje a Blog-listát nyitja meg, ahol az EN/HU gombbal választhatsz.
- A Blog listái a `/blog/` és `/hu/blog/` útvonalakon érhetők el. A cikkek nyelvi URL-jei a fájlnévből készülnek. Nyelvváltáskor az oldal megjegyzi a választást az About és Blog navigációs hivatkozásokhoz. A váltó közvetlen linkjei JavaScript nélkül is használhatók.
- A korábbi angol Markdown-cikkek URL-jei megmaradnak. A korábbi magyar cikkek a `/hu/blog/` alá kerülnek a keresők számára, és a régi `/hu/<slug>/` hivatkozások is kiszolgálják ugyanazt a tartalmat. A régi bejegyzésekhez külön CMS-gyűjtemény tartozik. Az új kétnyelvű cikk angol változata a főoldali kiemelésekhez is választható.

## Ellenőrzés és telepítés

- `npm ci`, majd `npm run build`. A GitHub Pages az éles oldalt, a Netlify a pull requestek előnézetét szolgálja ki. Mindkét build a gyökérútvonalat használja. A képek és letölthető fájlok a `/uploads/` útvonalra kerülnek.
- Az éles sitemap a `https://valentinperes.com/sitemap.xml`, a keresőrobotok irányelvei a `https://valentinperes.com/robots.txt` címen érhetők el. A `CONTEXT=deploy-preview` környezetben az előnézeti oldalak `noindex` jelölést és üres sitemapet kapnak. A CMS mindkét környezetben `noindex` jelölést kap.
- A GitHub Pages egyéni domainje a repository Pages beállításában szerepel. A Decap Turbo **Admin interface URLs** listájában az éles admin originje és a Netlify-előnézetekhez használt originminta szerepelhet.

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
