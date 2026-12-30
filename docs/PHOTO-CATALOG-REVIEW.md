# Kapocsváros – fotóalapú lapkafelirat-leltár

## Állapot

A felhasználó által feltöltött négy fényképről **114 feliratmegfigyelést** írtunk át. A leltár fotónként csoportosít, és nem állítja, hogy a fotócsoportok már megfeleltethetők az 57 fizikai lapkának.

- Elvárt fizikai lapkák: 57
- Elvárt lapkafelületek: 114
- Átírt feliratmegfigyelések: 114
- Fizikai A/B oldalpárosítás: még nincs hitelesítve
- Északi/keleti/déli/nyugati élgeometria: még nincs digitalizálva

## Miért nem kész még a játékmotor-katalógus?

A fotókon a feliratok többnyire olvashatók, de a lapkák fotónkénti elrendezése nem bizonyítja, hogy melyik két felirat van ugyanazon fizikai lapka két oldalán. A négy él út-/fasormintázatát sem lehet minden lapkánál megbízhatóan kiolvasni a perspektíva, tükröződés, átfedés és a képszélek miatt.

**Tilos** az ismeretlen párosítást vagy élmintát becsléssel kitölteni. A JSON ezért minden megfigyelésnél `physicalTileId`, `face` és `edges` mezőt null értéken hagy.

## Következő hitelesítési lépés

A fotómegfigyeléseket a fizikai készlet 57 lapkájához kell párosítani, majd minden lapka mindkét oldalán külön rögzíteni a négy él mintázatát. Csak az ellenőrzött rekordok kerülhetnek a futtatható játékmotor-katalógusba.

A géppel feldolgozható nyers leltár: [catalog/photo-label-inventory.json](../catalog/photo-label-inventory.json).
