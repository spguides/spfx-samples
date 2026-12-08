# SharePoint Accordion Web Part with SPFx and PnP Controls

Sample for the SPGuides tutorial **[SharePoint Accordion Web Part with SPFx and PnP Controls](https://www.spguides.com/spfx-dynamic-accordion-webpart-pnp-react-controls/)**.

An **SPG Accordion** web part that shows FAQs with the `Accordion` control from `@pnp/spfx-controls-react`.

- **Data source = SharePoint list**: reads Title (the question), Answer, Category and SortOrder from the list named in the
  property pane (default `SPGDemo FAQs`) with PnPjs, ordered by SortOrder, top N.
- **Data source = Static items**: three hard-coded IT help desk questions (`components/StaticAccordion.tsx`).
- Property pane: Heading, Data source, List title, Number of items to show (1-50) and Expand the first item.

## Tested with

| Item | Version |
|---|---|
| SharePoint Framework | 1.23.2 (Heft toolchain) |
| Node.js | 22 LTS |
| React | 17.0.1 |
| PnPjs | @pnp/sp 4.22.0 |
| PnP SPFx React Controls | @pnp/spfx-controls-react 3.25.0 |

## List used

A list named **SPGDemo FAQs** with Title (shown as Question), Answer (Multiple lines of text),
Category (Choice: Accounts, Devices, Email, Software) and SortOrder (Number).

`tools/create-faq-list.ps1` creates the list and eight sample FAQs (PowerShell 7 + PnP.PowerShell; pass your own
`-SiteUrl` and `-ClientId` of your Entra app registration).

## Run it

```console
npm install
heft start --clean --nobrowser
```

1. Replace `{tenantDomain}` in `config/serve.json` with your tenant (for example `yourcompany.sharepoint.com`) and point
   `initialPage` at a modern page on your site.
2. Open that page with the debug query string `heft start` prints
   (`?debug=true&noredir=true&debugManifestsFile=https://localhost:4321/temp/build/manifests.js`), click
   **Allow debug scripts**, edit the page and add **SPG Accordion**.

Build the package with `npm run build` -> `sharepoint/solution/spg-accordion.sppkg`.

## Disclaimer

Provided as-is for learning, with no warranty. Test in a development tenant before using it in production.
