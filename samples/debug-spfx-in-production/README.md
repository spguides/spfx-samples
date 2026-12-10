# spg-debug-production

Sample for the SPGuides tutorial "How to Debug SPFx in Production".

The **Order Health** web part reads a SharePoint list (default: `SPGDemo Orders`, columns Title, OrderTotal,
OrderStatus, Paid) and shows how many orders are unpaid, the unpaid total in USD and which orders have no status.
It logs with the SPFx `Log` class (`Log.verbose`, `Log.info`, `Log.warn`, `Log.error`), so you can read the messages
on the Trace tab of the SharePoint developer dashboard (Ctrl+F12).

`config/webpack-patch.json` + `config/webpack-patch/production-source-maps.js` add private source maps
(`hidden-source-map`) to the production build: `npm run build` writes `dist/*.js.map`, while `release/assets` and the
`.sppkg` stay without maps.

## Tested with

| Item | Version |
|---|---|
| SharePoint Framework | 1.24.2 (Heft toolchain, @rushstack/heft 1.3.2 in the project) |
| Node.js | 26 LTS |
| React | 18.3.1 |
| TypeScript | 5.8 |

## Run it

```console
npm install
heft start --nobrowser
```

Open a modern page you can edit and add
`?loadSPFX=true&debugManifestsFile=https://localhost:4321/temp/build/manifests.js` to its URL, select
**Load debug scripts**, edit the page and add **Order Health** from the toolbox.

Production bundle on the same page: `heft start --production --nobrowser`.
Production package with private source maps: `npm run build`.

Set `initialPage` in `config/serve.json` to your own page (`{tenantDomain}` is read from the
`SPFX_SERVE_TENANT_DOMAIN` environment variable).

Sample code for learning. Test it in your own tenant before you use it in production.
