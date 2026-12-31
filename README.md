# Kapocsváros Online

Mobilböngészős, kooperatív digitális prototípus a Kapocsváros nyilvános szabályai alapján.

## Indítás

A projekt statikus weboldal, Node.js nem kell a futtatásához. GitHub Pages vagy Vercel statikus hosting használható. Helyi teszt: `npm test`.

## Online szobák

A kezdőlapon add meg a Supabase Project URL-t és publikus anon/publishable kulcsot. A projekt Realtime funkciójának engedéliezve kell lennie. Hozz létre szobát, majd a másik eszközön írd be a szobakódot. A publikus kulcs nem titok, de soha ne tegyél be `service_role` kulcsot a böngészőbe.

**Fontos korlátozás:** ez a kiadás Realtime broadcast-alapú, demonstrációs közös állapotot használ. Nincs szerveroldali hitelesített parancsfeldolgozás, tartós mentés vagy automatikus visszacsatlakozás utáni állapot-visszaállítás. Nyilvános, megbízható éles játékhoz Supabase Auth + adatbázis + RLS/RPC szükséges.

## Szabályhűség és katalógus

A hatfordulós kooperatív menet, a polgármester/alpolgármester szerep, három bója, három titkos párosítás, közös tipp és a tökéletes egyezés jutalma implementálva van. A helyszínnevek a fotókról korábban átírt 114 megfigyelésből származnak. A kétoldalas fizikai lapkák pontos párja és a 456 oldalsó útfás élgeometria nem volt hitelesíthető, ezért az automatikus fa-pontozás jelen kiadásban csak becslés, nem tekinthető az eredeti játék pontos pontozásának. Az építési terület-lapka és bónuszla`ka grafikai/hatásrendszere még nem teljesen reprodukált.

A hivatalos szabályfüzet: https://www.gemklub.hu/custom/gemklub/image/data/srattached/68afdd1afd4ebdf9c1d1a504602d2616_Kapocsvaros.pdf
