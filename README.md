# Kapocsváros Online

A Kapocsváros társasjáték böngészős, online változatának fejlesztése.

## Fejlesztői tesztek

Node.js 18+ szükséges:

```bash
npm test
```

Az online alapmodulok leírása: [docs/ONLINE-ARCHITECTURE.md](docs/ONLINE-ARCHITECTURE.md).

**Állapot:** fejlesztési prototípus. A Realtime modulok mock tesztjei nem jelentenek éles, kéttelefonos Supabase tesztet. A teljes szabálymotorhoz még szükséges az 57 fizikai helyszínlapka mindkét oldalának hiteles, él-geometriát is tartalmazó katalógusa.
