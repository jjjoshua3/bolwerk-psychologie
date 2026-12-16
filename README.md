# Bolwerk Psychologie

Conceptsite in het bestaande merk. Build en publicatie via Netlify.

## Netlify

1. Koppel deze repository.
2. Build command: `npm run build`
3. Publish directory: `dist`
4. Node 22

`NETLIFY=true` staat in `netlify.toml`. Nitro zet dan de Netlify-build in `dist`.
Lokaal blijft `npm run build` de Vercel-output, tenzij je `NETLIFY=true` zet.
