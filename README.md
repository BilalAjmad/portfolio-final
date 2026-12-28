# Bilal Khan — Portfolio

Static portfolio site for Bilal Khan. Live: https://portfolio-final-nine-eta.vercel.app

## Status

**Progress: 83% complete** (5 of 6 tasks done)

- [x] Intent card marked 100% complete
- [x] Sideline Clip AI card added (links to APKPure listing)
- [x] Complete projects ordered before incomplete ones
- [x] "See More" / "See Less" toggle reveals the remaining cards
- [x] Content-hash cache manifest and service worker regenerated
- [ ] Vercel production deploy (blocked: Vercel CLI logged out in this session)

## Files

- `index.html` — main page, project cards, inline scripts
- `sw.js`, `cache-manifest.json` — per-file content-hash caching
- `vercel.json` — cache-control headers
- `assets/` — HD desktop/mobile hero video, posters, screenshots

## Deploy

```
vercel login
vercel --prod --yes
```
