# Kapocsváros Online

Mobilböngészős, kooperatív prototípus a Kapocsváros nyilvános szabályai alapján.

## Használat
Helyi játékhoz válaszd ki az AI-játékosok számát, majd indítsd el. Online játékhoz add meg a Supabase Project URL-t és publikus anon/publishable kulcsot, hozz létre szobát, majd a másik telefonon csatlakozz a szobakóddal. A Supabase Realtime szolgáltatásnak engedélyezve kell lennie. Service-role kulcsot soha ne tegyél kliensoldali kódba.

## Állapot és korlátozások
A hatfordulós menet, a váltakozó polgármester/alpolgármester, három bója, titkos párosítás, közös tipp, felfedés és a tökéletes forduló utáni negyedik bója működik. A gépi játékosok egyszerű heurisztikával lépnek. A realtime szoba broadcast-alapú prototípus: nincs szerveroldali jogosultság-ellenőrzés, tartós mentés vagy teljes reconnect-kezelés.

A fotók 57 fizikai lapka két oldalát mutatták, de a pontos pozíció szerinti párosítás és a 456 útfás élgeometria nincs hitelesítve. Emiatt a pontozás csak közelítő szomszédsági számítás; az építési terület- és bónuszlapkák teljes szabályrendszere sincs még reprodukálva. Ez nem tekinthető az eredeti társasjáték teljesen szabályhű kiadásának.

Hivatalos szabályfüzet: https://www.gemklub.hu/custom/gemklub/image/data/srattached/68afdd1afd4ebdf9c1d1a504602d2616_Kapocsvaros.pdf
