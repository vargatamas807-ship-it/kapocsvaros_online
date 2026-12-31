# Kapocsváros Online – implementációs állapot

## Elkészült és működő prototípusfunkciók
- 2–6 játékos, hat forduló, városháza és négy kezdő helyszín.
- A polgármester és alpolgármester szerepkörének váltakozása.
- A három bója elhelyezése közvetlenül a táblán kattintással; tökéletes forduló után a negyedik, fehér bója is használható.
- A helyszínlapkák húzása csak a bóják elhelyezése után történik, így a rejtett választás nem kerül idő előtt a többiek elé.
- 57 fizikai helyszínlapka, mindkét oldaluk felirataival (114 oldal); a polgármester választhatja ki, melyik oldalt használja.
- Titkos polgármesteri párosítás, közös játékostipp és felfedés.
- Helyes találat esetén a lapka a bója helyére kerül. Hibás találat esetén a fel nem ismert lapkát a polgármester választott helyre teheti; csak átlós sarokérintkezés engedélyezett. A mező közvetlenül kattintható, és a lapka 90 fokos lépésekben forgatható. A polgármester titkos párosításánál is kiválasztható a lapka tájolása.
- A pontszám kizárólag a hatodik forduló lezárásakor jelenik meg.
- Kontextus-alapú asszociációs AI: a környező helyszínek és a lapkanevek tematikus hasonlósága alapján választ; az AI-polgármester automatikusan végigviszi a felfedési és lapkaelhelyezési szakaszt.
- Online szobák: a játékot indító böngésző hostként ellenőrzi a játékfázisokat és szerepköröket, a többi kliens parancsokat küld; verziózott állapotszinkron és alap újracsatlakozási állapot-visszaállítás. A kliens közvetlen írási jogai korlátozva vannak: a szobalétrehozás, csatlakozás és mentés kizárólag ellenőrzött RPC-ken történik, a kliens csak a saját tagságát törölheti kilépéskor. A mentési RPC ellenőrzi a játékállapot alapstruktúráját, a fázist, a fordulószámot, a játékosazonosítók egyediségét és a host szobatagságát. A játék közben kilépő nem-host játékosok miatt a mentés nem akad el. A publikus RPC-k SECURITY INVOKER burkolók; a jogosultságot igénylő műveletek nem publikált `private` függvényekben futnak. A mentés ellenőrzi a hostazonosítót, a revíziót, a játékfázist és a játékosok tagságát, a null vagy hibás bemeneteket elutasítja. A Supabase security advisor jelenleg nem jelez figyelmeztetést. A tagsági RLS-ellenőrzés külön, nem API-n publikált függvényt használ, így elkerüli a körkörös policy-hivatkozást.

## Online mentés és jogosultság
- A Supabase Auth névtelen munkamenetet használ a játékosazonosításhoz.
- A szobák létrehozása és csatlakozás RPC-n keresztül történik; a host minden játéklépés után adatbázisba menti a verziózott állapotot.
- A Realtime csatornák privátak, és a `realtime.messages` RLS-szabályai a szobatagokra korlátozzák az olvasást/írást.
- Az utolsó szoba adatai helyben megmaradnak, így ugyanazon böngészőből folytatható.

## Még nem tekinthető teljesen szabályhűnek
- A 114 helyszínlapka-oldal és a 12 bónuszlapka-oldal felirata katalogizálva van. A katalógus most már mind a 114 oldalhoz külön, négy égtáji élmezőt tart fenn, de a helyszínlapkák 456 élének, a 6 bónuszlapka 36 használható élének és a Városháza 4 élének faadata még nincs hitelesítve.
- Emiatt a fa-pontszámot csak a hatodik forduló után számoljuk. Ha az érintkező lapkaélek út-/fa-geometriája nincs hitelesítve, a játék nem ír ki becsült pontszámot, hanem jelzi a hiányzó éladatok számát. A pontos pontozáshoz összesen 496 fa-félél adatát kell felvenni: 456 helyszínél, 36 bónuszlapka-él és 4 városházaél. A színes bónuszoldal tiltott éle automatikusan fa nélküli. A pontozáshoz a faikonok éladata szükséges; az útrajzolat a grafikai megjelenítés része.
- A 6 kétoldalas bónuszlapka felirata a felhasználó fotói alapján rögzítve (12 oldal), és a tökéletes forduló utáni bónuszlapka-elhelyezés bekerült a játékmenetbe. A bónuszlapka színes oldala forgatással állítható be. A színes oldallal közvetlenül szomszédos mezőre nem kerülhet új helyszínlapka; a tiltás nem terjed ki a teljes sorra vagy oszlopra. A 4 bója két, négy darabos szerepkészletként jelenik meg: a polgármester titkos hozzárendeléséhez, illetve a játékosok tippjéhez használt jelölők; ezek nem külön bónuszlapkák.
- A felület kattintható táblát használ, de a fizikai lapkák eredeti grafikai oldala és forgatása még nincs teljesen visszaadva.
- Az online host még mindig egy játékos böngészője, nem teljesen szerveroldali játékmotor. A szobaműveleteket és a host mentéseit Supabase RPC-k ellenőrzik, a játékszabályok teljes szerveroldali újrafuttatása azonban még nincs meg. A host kiesésekor nincs automatikus hostátvétel.
- Két külön telefonon, valós Supabase-projekttel végzett éles teszt még nem történt.

## Tesztelés
A GitHub Actions ellenőrzi a böngészős JavaScript szintaxisát és a Node teszteket. Ezek nem helyettesítik a teljes, kéttelefonos online tesztet.
