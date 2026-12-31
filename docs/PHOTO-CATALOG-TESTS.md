# Fotóleltár-ellenőrzés

A fotófelirat-leltár automatikus ellenőrző tesztjei a `npm test` paranccsal futnak.

A tesztek ellenőrzik:
- a négy fotócsoportban rögzített 114 feliratmegfigyelést (28 + 28 + 29 + 29);
- az összes megfigyelés egyedi azonosítóját és nem üres feliratát;
- hogy a párosítatlan fizikai lapkaazonosító, oldal és élgeometria mezők üresek maradjanak;
- hogy a vázlat ne legyen futtatható katalógusként megjelölve.

Ezek adatminőségi tesztek. Nem bizonyítják a lapkák A/B oldalpárosítását vagy a négy él geometriáját.
