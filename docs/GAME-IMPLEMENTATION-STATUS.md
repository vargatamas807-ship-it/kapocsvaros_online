# Játékmenet-implementáció és ismert eltérések

## Implementált digitális menet

- 2–6 fős kooperatív parti, 6 forduló.
- Kezdő városháza és négy kezdő helyszín.
- Váltakozó polgármester és alpolgármester; a következő polgármester az előző alpolgármester.
- Három bója különböző, üres, oldalról kapcsolódó mezőkre helyezhető.
- A polgármester a helyszínlapkákat a bójákhoz rendeli titokban; a többiek közös tippet adnak.
- Felfedés, egyezésvizsgálat, városbővítés, fordulónapló és végső pontösszesítés.
- Tökéletes forduló után a következő fordulóktól négy bója és négy helyszínlapka használható.
- 0–4 gépi játékos; a gépi játékosok a saját szerepükben automatikusan lépnek.
- Mobilra optimalizált kezelőfelület és Supabase Realtime szobakódos broadcast.

## Nem tekinthető még az eredetivel teljesen egyezőnek

A rendelkezésre álló négy fotó két fizikai lapkacsoport két oldalát mutatja (28 + 29 lapka), de a képfájlok ebben a fejlesztési futásban nem voltak elérhetők. Emiatt a pontos, pozíció szerinti kétoldalas párosítás és a 114 lapkaoldal 456 oldalának útfás élgeometriája nincs hitelesítve. A futtatható pakli az átírt feliratok egyik oldalának 57 címét használja; a másik oldal választása/forgatása még hiányzik.

A fa-pontozás jelenleg közelítő, nem a lapkák tényleges nyomtatott faikonjaiból számol. A 8 építési terület-lapka, a hat bónuszlapka pontos elhelyezési/hatásrendszere és a paraván grafikai reprodukciója sem teljes. A gépi játékosok működő, egyszerű heurisztikát használnak; nem tekinthetők a társasjáték teljes értékű stratégiai ellenfelének.

## Online működés korlátai

A Supabase Realtime szoba jelenleg broadcast-alapú. A kliensoldali állapotmegosztás alkalmas két eszköz közötti kipróbálásra, de nincs hitelesített szerveroldali lépésellenőrzés, tartós adatbázis-mentés, tranzakciós ütközéskezelés vagy teljes reconnect-helyreállítás. A böngészőben kizárólag publikus anon/publishable kulcs használható, soha nem service-role kulcs.

## Következő, szükséges hitelesítési lépések

1. A négy eredeti lapkafotó ismételt beolvasása és mind az 57 lapka két oldalának pozíció szerinti összepárosítása.
2. A lapkaélek faikonjainak pontos digitalizálása, majd a pontozómotor cseréje.
3. Az építési terület- és bónuszlapkák szabály szerinti teljes implementálása.
4. Supabase Auth + adatbázis + RLS/RPC, tartós szobastate és reconnect.
5. Két külön telefonon, valós Supabase projekttel végzett többkörös teszt.
