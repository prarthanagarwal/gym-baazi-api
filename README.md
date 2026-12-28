# GymBaazi API and website

The exercise API behind the [GymBaazi](https://gymbaazi.app) iPhone app, and the app's website.
It serves 1,500 exercises with muscles, equipment and instructions; 1,324 of them have a GIF.

- API: `https://gymbaazi.app/api`
- Reference: [gymbaazi.app/docs](https://gymbaazi.app/docs)

```bash
curl "https://gymbaazi.app/api/exercises?search=bench%20press&limit=5"
curl "https://gymbaazi.app/api/exercises/VPPtusI"
curl "https://gymbaazi.app/api/exercises/muscle/biceps"
```

## Work on it

```bash
npm ci && npm test            # API
cd web && npm ci && npm run dev   # website
```

| Folder | What it holds |
|---|---|
| `api` | One Vercel function per endpoint; `_lib/api.js` holds what they share |
| `exercisedb_data` | The exercise data |
| `web` | The website, the GIFs and the API reference |

Bad input gets a `400`, and errors are never cached. There is no rate limit in the code: requests are
limited, if at all, by the Cloudflare and Vercel settings.

## License

[AGPL-3.0](LICENSE). Exercise data and media come from
[ExerciseDB](https://github.com/ExerciseDB/exercisedb-api) (AGPL-3.0). 176 GIFs were missing at the source.
