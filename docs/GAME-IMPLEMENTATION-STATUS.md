# Kapocsváros Online – implementációs állapot

## Elkészült és működő prototípusfunkciók
- 2–6 játékos, hat forduló, városháza és négy kezdő helyszín.
- A polgármester és alpolgármester szerepkörének váltakozása.
- A három bója elhelyezése közvetlenül a táblán kattintással; tökéletes forduló után a negyedik, fehér bója is használható.
- A helyszínlapkák húzása csak a bóják elhelyezése után történik, így a rejtett választás nem kerül idő előtt a többiek elé.
- 57 fizikai helyszínlapka, mindkét oldaluk felirataival (114 oldal); a polgármester választhatja ki, melyik oldalt használja.
- Titkos polgármesteri párosítás, közös játékostipp és felfedés.
- Helyes találat esetén a lapka a bója helyére kerül. Hibás találat esetén a fel nem ismert lapkát a polgármester választott helyre teheti; csak átlós sarokérintkezés engedélyezett. A mező közvetlenül kattintható.
- A pontszám kizárólag a hatodik forduló lezárásakor jelenik meg.
- Kontextus-alapú asszociációs AI: a környező helyszínek és a lapkanevek tematikus hasonlósága alapján választ; az AI-polgármester automatikusan végigviszi a felfedési és lapkaelhelyezési szakaszt.
- Online szobák: a játékot indító böngésző hostként ellenőrzi a játékfázisokat és szerepköröket, a többi kliens parancsokat küld; verziózott állapotszinkron és alap újracsatlakozási állapot-visszaállítás.

## Még nem tekinthető teljesen szabályhűnek
- A 114 lapkaoldal felirata össze van párosítva a felhasználó által megerősített fotópozíciók szerint. A 456 él út-/fa-geometriája azonban nincs digitalizálva.
- Emiatt a fa-pontszámot csak a hatodik forduló után számoljuk, de jelenleg közelítő szomszédsági becslésből; ez nem helyettesíti a nyomtatott faikonok pontos számlálását.
- A 8 építési terület-lapka és 6 bónuszlapka teljes, vizuálisan hitelesített készlete és minden speciális szabálya még nincs reprodukálva.
- A felület kattintható táblát használ, de a fizikai lapkák eredeti grafikai oldala és forgatása még nincs teljesen visszaadva.
- Az online host még mindig egy játékos böngészője, nem szerver. Nincs Supabase RPC/RLS alapú szerveroldali jogosultság-ellenőrzés vagy közös adatbázisba történő tartós mentés. A host kiesésekor nincs automatikus hostátvétel.
- Két külön telefonon, valós Supabase-projekttel végzett éles teszt még nem történt.

## Tesztelés
A GitHub Actions ellenőrzi a böngészős JavaScript szintaxisát és a Node teszteket. Ezek nem helyettesítik a teljes, kéttelefonos online tesztet.
