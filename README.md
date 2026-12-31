# Kapocsváros Online

Mobilböngészős, kooperatív prototípus a Kapocsváros nyilvános szabályai alapján.

## Használat
Helyi játékhoz válaszd ki az AI-játékosok számát, majd indítsd el. Online játékhoz add meg a Supabase Project URL-t és publikus anon/publishable kulcsot, hozz létre szobát, majd a másik telefonon csatlakozz a szobakóddal. A Supabase Realtime szolgáltatásnak engedélyezve kell lennie. Service-role kulcsot soha ne tegyél kliensoldali kódba.

## Állapot és korlátozások
A hatfordulós menet, a váltakozó polgármester/alpolgármester, három bója, titkos párosítás, közös tipp, felfedés, kattintható tábla, a tökéletes forduló utáni negyedik fehér bója, valamint a tökéletes forduló végén elhelyezhető bónuszlapka működik. A polgármester a kétoldalas fizikai lapkák közül választ oldalt; a lapkakatalógus 57 fizikai lapkát és 114 feliratoldalt tartalmaz. A gépi játékosok egyszerű heurisztikával lépnek. Az online szoba a játékot indító böngészőt használja ideiglenes hostként: a játékosok parancsokat küldenek neki, ő ellenőrzi a szerepkört és fordulót, majd verziózott állapotot sugároz. Alapszintű újracsatlakozás és host-oldali helyi állapot-visszaállítás van, de ez még nem szerveroldali jogosultság-ellenőrzés és nem tartós, közös adatbázis-mentés.

A 57 fizikai helyszínlapka két oldala a felhasználó által megerősített fotópozíciók szerint párosítva. A felhasználó által küldött új fotók alapján külön katalógusban szerepel mind a 6 kétoldalas bónuszlapka (12 feliratoldal). A 456 útfás élgeometria még nincs digitalizálva. Emiatt a végső pontszámot csak a 6. forduló után számoljuk, de jelenleg közelítő szomszédsági adatokból; a bónuszlapkák játékmenetbe illesztése még folyamatban van; a 4 bója két szerepkészletének kezelése külön van dokumentálva. Ez nem tekinthető az eredeti társasjáték teljesen szabályhű kiadásának.

Hivatalos szabályfüzet: https://www.gemklub.hu/custom/gemklub/image/data/srattached/68afdd1afd4ebdf9c1d1a504602d2616_Kapocsvaros.pdf
