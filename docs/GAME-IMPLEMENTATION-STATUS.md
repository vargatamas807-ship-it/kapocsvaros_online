# Implementációs állapot

- 2–6 játékos, hat forduló, városháza és négy kezdő helyszín.
- Polgármester és alpolgármester váltakozása.
- Három bója, titkos helyszín-hozzárendelés, közös tipp és felfedés.
- Tökéletes egyezés után a következő köröktől négy bója és négy lapka.
- 0–4 gépi játékos, mobil felület és Supabase Realtime broadcast.

## Ismert hiányok
A fotók alapján a két fizikai lapkacsoport (28 és 29 lapka) megvan, de a két oldal pontos pozíció szerinti összepárosítása és a 456 útfás él nem lett hitelesítve. A játék jelenlegi 57-es paklija a fotókról korábban átírt feliratok egyik oldalát használja. A pontozás közelítő, nem a nyomtatott faikonokból számol. A 8 építési terület-lapka és 6 bónuszlapka pontos hatásrendszere hiányzik.

Az online szoba broadcast-alapú; nincs szerveroldali hitelesített lépésellenőrzés, tartós adatbázis-mentés, tranzakciós ütközéskezelés vagy teljes reconnect-helyreállítás. Két telefonos éles Supabase teszt még nem történt.
