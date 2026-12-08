# @pnp/sp/presets/all Has No Exported Member 'sp' - Fixed Sample

Sample for the SPGuides tutorial **[@pnp/sp/presets/all Has No Exported Member 'sp' - Fix](https://www.spguides.com/pnp-sp-presets-all-has-no-exported-member-sp/)**.

A working PnPjs v4 web part (**SPG PnPjs Products**) that shows the fix for the errors old PnPjs v2 code throws with
`@pnp/sp` 4.x:

| Old code | Error |
|---|---|
| `import { sp } from "@pnp/sp/presets/all";` + `sp.setup({ spfxContext: this.context })` | TS2305 Module '"@pnp/sp/presets/all"' has no exported member 'sp'. |
| `import { sp } from "@pnp/sp";` | TS2305 Module '"@pnp/sp"' has no exported member 'sp'. |
| `import "@pnp/sp/items/get-all";` (removed in v4) | TS2307 Cannot find module '@pnp/sp/items/get-all' |

The fix: `src/webparts/pnpProducts/pnpjsConfig.ts` with `getSP()`
(`spfi().using(SPFx(context)).using(PnPLogging(LogLevel.Warning))`), selective imports (`@pnp/sp/webs`, `@pnp/sp/lists`,
`@pnp/sp/items`), set up once in `onInit`. The web part shows the site title and the items of a products list.

## Tested with

| Item | Version |
|---|---|
| SharePoint Framework | 1.23.2 (Heft toolchain) |
| Node.js | 22 LTS |
| React | 17.0.1 |
| Fluent UI | @fluentui/react 8 |
| PnPjs | @pnp/sp 4.22.0, @pnp/logging 4.22.0 |

## List used

A list named **SPGDemo Products** (Id, Title, Modified - any custom list works).

## Run it

```console
npm install
heft start --clean --nobrowser
```

1. Replace `{tenantDomain}` in `config/serve.json` with your tenant (for example `yourcompany.sharepoint.com`) and point
   `initialPage` at a modern page on your site.
2. Open that page with the debug query string `heft start` prints
   (`?debug=true&noredir=true&debugManifestsFile=https://localhost:4321/temp/build/manifests.js`), click
   **Allow debug scripts**, edit the page and add **SPG PnPjs Products**.

Build the package with `npm run build` -> `sharepoint/solution/spg-pnpjs-imports.sppkg`.

## Disclaimer

Provided as-is for learning, with no warranty. Test in a development tenant before using it in production.
