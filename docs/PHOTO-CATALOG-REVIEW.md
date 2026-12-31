# Kapocsváros – fotóalapú lapkafelirat-leltár

## Megerősített fotócsoportosítás

A felhasználó pontosította, hogy a négy fénykép két külön készletet mutat megfordítva:

- **1. és 2. fotó:** ugyanannak a 28 fizikai lapkának a két oldala.
- **3. és 4. fotó:** ugyanannak a 29 fizikai lapkának a két oldala.
- **Összesen:** 57 kétoldalas helyszínlapka, 114 felület.

A korábbi 56–58-as eltérés tehát téves csoportosításból eredt, nem hiányzó vagy többlet lapkából.

## Jelenlegi állapot

- Átírt feliratmegfigyelések: 114
- Fotópárok csoportosítása: felhasználó által megerősítve
- Az egyes feliratok pontos pozíció szerinti A/B párosítása: a felhasználó megerősítése alapján 28 és 29 lapkás csoporton belül azonos fotópozíció szerint párosítva
- A 114 felület 456 élének geometriája: még nincs hitelesítve

A négy fotó most már helyesen két csoportba tartozik a gépi leltárban. A fotókon belüli pozíciókat nem szabad pusztán az átírás sorrendje alapján azonosnak tekinteni, amíg a képpárok vizuális összevetése nem történt meg. Az élek út-/fasormintázatát sem szabad becsléssel kitölteni.

## Következő lépés

A fotópárok képi összevetésével 28, illetve 29 konkrét fizikai lapka két oldalát kell egymáshoz rendelni, majd mindkét oldalon külön rögzíteni az északi, keleti, déli és nyugati élmintázatot. Csak az ellenőrzött rekordok kerülhetnek a futtatható játékmotor-katalógusba.

Nyers leltár: [catalog/photo-label-inventory.json](../catalog/photo-label-inventory.json).

## Játszható katalógus
A `catalog/physical-tiles.json` és `src/game/tile-catalog.js` 57 fizikai lapkát tartalmaz két-két felirattal (114 oldal). A polgármester minden húzott lapkához kiválaszthatja, melyik oldalát használja. Az élek út-/fa-geometriája továbbra sincs hitelesítve.
