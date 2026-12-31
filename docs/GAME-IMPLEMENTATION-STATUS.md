# Kapocsváros Online – implementációs állapot
## Most javítva
- A pontszám kizárólag a 6. forduló lezárásakor kerül kiszámításra.
- A helyesen felismert lapkák a hozzájuk tartozó bója mezőjére kerülnek.
- A fel nem ismert lapkákat a polgármester helyezi el a táblán; az elhelyezés csak átlós sarokérintkezést enged.
- A bóják láthatók a táblán, a bójahelyek és a polgármesteri lapkahelyek közvetlenül kattinthatók.
- A gépi polgármester is képes a fel nem ismert lapkákat szabályos helyre letenni.
## Pontozási korlát
A hivatalos szabály szerint a 6. forduló után a városban létrejött fákat kell összeszámolni; egy fa egy pont. A pontos faikon-számításhoz a helyszínlapkák mindkét oldalának 4 élén lévő fa- és útrajzolatot kell hitelesen digitalizálni. A jelenlegi kód korábbi közelítő szomszédsági adatokat használ, ezért a felületen ezt becsült pontszámként jelöli. A kétoldalas 57 lapka, 8 építési terület-lapka és 6 bónuszlapka teljes katalógusa még nem hitelesített; korábbi fotókhoz most nem áll rendelkezésre ellenőrizhető fájl.
## Online mód
A szobák továbbra is Supabase Realtime broadcast-alapúak. Szerveroldali lépésellenőrzés, tartós mentés, ütközéskezelés és reconnect még nincs teljesen megvalósítva.
