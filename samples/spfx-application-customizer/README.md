# SPFx Application Customizer: Header and Footer

Sample for the SPGuides tutorial **[SPFx Application Customizer: Header and Footer Example](https://www.spguides.com/spfx-application-customizer/)**.

An Application Customizer (`AnnouncementBarApplicationCustomizer`) that adds:

- **Top placeholder**: an announcement bar - "Hi <first name>, <message>" plus an optional link
  (properties `message`, `linkText`, `linkUrl`).
- **Bottom placeholder**: a footer with the site title, `footerText` and live office clocks (New York, Chicago,
  Los Angeles).

It handles placeholders that are missing or appear late (`placeholderProvider.changedEvent`), in-place page navigation
(`context.application.navigatedEvent`) and clears its timer in `onDispose`. Plain DOM + an SCSS module, no React.
`sharepoint/assets/` has the `elements.xml` / `ClientSideInstance.xml` used when the package is deployed.

## Tested with

| Item | Version |
|---|---|
| SharePoint Framework | 1.23.2 (Heft toolchain) |
| Node.js | 22 LTS |
| React | not used |

## Run it

```console
npm install
heft start --clean --nobrowser
```

1. Replace `{tenantDomain}` in `config/serve.json` with your tenant and set `pageUrl` (and `linkUrl`) under
   `serveConfigurations` to a modern page on your site. The announcement text and footer text are set there too.
2. Open that page with the debug query string `heft start` prints for the extension
   (`?debugManifestsFile=...&loadSPFX=true&customActions={...}`) and click **Allow debug scripts**.
   Extensions don't load in the workbench.

Build the package with `npm run build` -> `sharepoint/solution/spg-app-customizer.sppkg`.

## Disclaimer

Provided as-is for learning, with no warranty. Test in a development tenant before using it in production.
