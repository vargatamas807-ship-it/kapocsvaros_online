# Kapocsváros – fotóalapú lapkafelirat-leltár

## Megerősített fotócsoportosítás

A felhasználó pontosította, hogy a négy fénykép két külön készletet mutat megfordítva:

- **1. és 2. fotó:** ugyanannak a 28 fizikai lapkának a két oldala.
- **3. és 4. fotó:** ugyanannak a 29 fizikai lapkának a két oldala.
- **Összesen:** 57 kétoldalas helyszínlapka, 114 felület.

A korábbi 56–58-as eltérés téves csoportosításból eredt, nem hiányzó vagy többlet lapkából.

## Faélek – felhasználói pontosítás

A pontozáshoz nem kell minden fotón külön-külön azonosítani a lapkák éleit:

- Mind az 57 normál helyszínlapka mind a négy élén fél fa található.
- Mind a 6 bónuszlapka három élén fél fa van; az alsó, színes sávos él fa nélküli.
- Két különböző lapka teljes vízszintes vagy függőleges élérintkezésénél a két félkör egy egész fát alkot.
- Az utak csak grafikai elemek, a pontozásnak nem kell az útrajzolatot figyelembe vennie.

A játékmotor ezért szabályból generálja a faél-adatokat; nem szükséges 492 külön élértéket képről átírni. A bónuszlapka színes élét a motor a lapka forgatásával együtt kezeli.

## Jelenlegi állapot

- Átírt feliratmegfigyelések: 114.
- Fotópárok csoportosítása: felhasználó által megerősítve.
- A feliratok pontos pozíció szerinti A/B párosítása: a felhasználó megerősítése alapján 28 és 29 lapkás csoporton belül azonos fotópozíció szerint.
- A faél-pontozási logika: automatikus, a fenti szabály alapján.
- Az utak eredeti rajzolata: nem szükséges a pontos játékmenethez.

Nyers feliratleltár: [catalog/photo-label-inventory.json](../catalog/photo-label-inventory.json).
