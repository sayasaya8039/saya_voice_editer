```
npm install
npm run dev
npm run deploy
```

## Secrets

`Z_AI_API_KEY` is read from the Worker environment binding. Do not commit the real value.

Local setup:

```
cp .dev.vars.example .dev.vars
```

Fill in `.dev.vars`, then run `npm run dev`. Wrangler loads that file into the `Z_AI_API_KEY` binding. `.dev.vars` is gitignored.

Production:

```
wrangler secret put Z_AI_API_KEY
npm run deploy
```
