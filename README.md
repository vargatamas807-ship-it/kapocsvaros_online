# Kapocsváros Online

Mobilböngészős, kooperatív digitális feldolgozás a Kapocsváros nyilvános szabályai alapján.

## Használat

Helyi játékhoz válaszd ki az AI-játékosok számát, majd indítsd el. Online játékhoz hozz létre egy szobát az egyik telefonon, a másikon pedig csatlakozz a hatjegyű szobakóddal. Mindkét játékos kérheti az indítást; a szoba létrehozója indítja el a közös játékállást. A privát és adatbázisban mentett szobákhoz Supabase Anonymous Sign-Ins és Realtime szükséges. A böngészőben csak publikus kulcs szerepelhet; service-role kulcsot soha ne tegyél kliensoldali kódba.

## Játékmenet

- 2–6 játékos, hat forduló, váltakozó polgármester és alpolgármester.
- Három bója, titkos polgármesteri párosítás, közös játékostipp, felfedés.
- Tökéletes forduló után feloldódik a negyedik, fehér bója, és a következő bónuszlapka elhelyezhető.
- 57 kétoldalas helyszínlapka (114 feliratoldal) és 6 kétoldalas bónuszlapka (12 feliratoldal).
- A helyszínlapkák mind a négy oldalán fél fa van. A bónuszlapkák három oldalán van fél fa; a színes sávos oldalon nincs. A táblán az egymással teljes éllel érintkező félkörök alkotnak egy fát. Az utak rajzolata dekoratív, nem pontozási adat.
- A pontszám kizárólag a hatodik forduló lezárásakor készül el. A városrangok a szabálykönyv szerint: Bolond város, Cool City, WOW City, LINK City, 60 ponttól pedig gyanúsan jó eredmény.
- A fel nem ismert lapkákat a polgármester helyezi el úgy, hogy csak átlósan, sarokkal érintkezzenek a már elhelyezett normál lapkákkal.

## Online működés és korlátozások

A szoba létrehozója böngészője ideiglenes hostként ellenőrzi a játékfázisokat és szerepköröket; a játékosok parancsokat küldenek neki, a host pedig verziózott állapotot ment és sugároz. A Supabase RPC-k ellenőrzik a szobalétrehozást, csatlakozást és mentést, a Realtime-csatornák tagsághoz kötöttek. A host kiesésekor nincs automatikus hostátvétel, és a teljes játékszabály-futtatás még nem szerveroldali. A valós, két külön telefonon végzett próba még szükséges.

## Fejlesztés és tesztek

`npm test` futtatja a Node teszteket; a GitHub Actions ellenőrzi az alkalmazás és a játékmotor szintaxisát, valamint a teszteket. Ezek nem helyettesítik a kéttelefonos, valós Supabase-próbát.

Hivatalos szabályfüzet: https://www.gemklub.hu/custom/gemklub/image/data/srattached/68afdd1afd4ebdf9c1d1a504602d2616_Kapocsvaros.pdf
