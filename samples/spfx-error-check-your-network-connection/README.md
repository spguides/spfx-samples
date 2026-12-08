# Couldn't Add This App. Check Your Network Connection (SPFx)

Sample for the SPGuides tutorial **[Couldn't Add This App. Check Your Network Connection Fix](https://www.spguides.com/spfx-error-check-your-network-connection/)**.

A minimal **SPG Add App Check** web part used to test the SharePoint message "Couldn't add this app. Check your network
connection and try again." when adding an SPFx app to a site. It only renders a card that confirms the app is installed
and reads no list, so you can upload it to your app catalog, enable it, add it to a site, remove it and add it again
while you follow the troubleshooting steps in the tutorial.

`config/package-solution.json` uses `skipFeatureDeployment: true` and solution version 1.0.1.0. Bump the version
before you upload the package again.

## Tested with

| Item | Version |
|---|---|
| SharePoint Framework | 1.23.2 (Heft toolchain) |
| Node.js | 22 LTS |
| React | 17.0.1 |

## Run it

```console
npm install
heft start --clean --nobrowser
```

1. Replace `{tenantDomain}` in `config/serve.json` with your tenant (for example `yourcompany.sharepoint.com`) and point
   `initialPage` at a modern page on your site.
2. Open that page with the debug query string `heft start` prints
   (`?debug=true&noredir=true&debugManifestsFile=https://localhost:4321/temp/build/manifests.js`), click
   **Allow debug scripts**, edit the page and add **SPG Add App Check**.

Build the package with `npm run build` -> `sharepoint/solution/spg-add-app-error.sppkg`.

To test the app catalog flow, upload the `.sppkg` to your tenant (or site collection) app catalog, then use
**Settings > Add an app** on the site.

## Disclaimer

Provided as-is for learning, with no warranty. Test in a development tenant before using it in production.
