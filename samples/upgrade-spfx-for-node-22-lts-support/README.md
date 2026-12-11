# spg-node-22-upgrade - Upgrade an SPFx Project for Node 22 LTS

An SPFx web part ("SPG Order Summary") that was created with **SPFx 1.20.0** (gulp toolchain, Node 18, React 17)
and then upgraded to **SPFx 1.24.2** (Heft toolchain, React 18.3.1) so it builds and runs on **Node.js 22 LTS**.
The web part reads the five newest items of a SharePoint list with `SPHttpClient` and shows them in a table.

Tutorial: https://www.spguides.com/upgrade-spfx-for-node-22-lts-support/

## Tested with

| Item | Before the upgrade | After the upgrade |
|---|---|---|
| SharePoint Framework | 1.20.0 (gulp) | 1.24.2 (Heft, @rushstack/heft 1.3.2) |
| Node.js | 18.20.8 | 22.24.0 (SPFx 1.24 also supports 24 and 26) |
| React | 17.0.1 | 18.3.1 (`createRoot`) |
| TypeScript | 4.7.4 | 5.8 |
| CLI for Microsoft 365 | - | 12.1.0 (`m365 spfx project upgrade --toVersion 1.24.2`) |

## What changed in the upgrade

- `package.json`: SPFx packages 1.20.0 -> 1.24.2, React 18.3.1, Heft devDependencies, Heft scripts, new `engines.node`,
  `overrides` and `resolutions`; gulp, `@microsoft/sp-build-web`, `ajv` and `@rushstack/eslint-config` removed.
- Removed `gulpfile.js`, `src/index.ts` and `.eslintrc.js`; added `eslint.config.js`, `config/rig.json` and
  `config/typescript.json`; replaced `tsconfig.json`; updated `config/sass.json`, `.yo-rc.json`, `.gitignore` and the
  Fluent UI SCSS import (`pkg:` prefix).
- `OrderSummaryWebPart.ts`: `ReactDom.render` / `unmountComponentAtNode` replaced with React 18 `createRoot` /
  `root.unmount()`.

## Sample list

Any custom list with Title, CustomerName (text), OrderStatus (choice) and OrderTotal (currency) columns. We tested
with a list named **SPGDemo Orders**. Change the list title in the web part properties.

## Run it

1. Use Node.js 22.14+, 24 or 26 and run `npm install` (node_modules isn't included).
2. In `config/serve.json`, replace `{tenantDomain}` and the page path with a modern page on your site, or set the
   `SPFX_SERVE_TENANT_DOMAIN` environment variable.
3. Run `npm run start` (`heft start --clean`), select **Load debug scripts**, edit the page and add **SPG Order Summary**.
4. `npm run build` creates `sharepoint/solution/spg-node-22-upgrade.sppkg`.

## Disclaimer

Provided as-is, with no warranty. Test in a development site before you use it in production.
