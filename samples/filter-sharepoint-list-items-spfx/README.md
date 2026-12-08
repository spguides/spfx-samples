# Filter SharePoint List Items in SPFx

Sample for the SPGuides tutorial **[Filter SharePoint List Items in SPFx: 5 Tested Methods](https://www.spguides.com/filter-sharepoint-list-items-spfx/)**.

A **Filter Orders** React web part with one Pivot tab per filtering method. Each tab shows the exact filter text and
the results in a Fluent UI `DetailsList`:

1. OData `$filter` with PnPjs v4 (`items.filter(...)`) - status + minimum total
2. The same filter with `SPHttpClient` + REST (**Query with** switch)
3. Current user: `SalesRepId eq <id>` or `AuthorId eq <id>` (id from `sp.web.currentUser`)
4. Date range with two Fluent UI DatePickers: `OrderDate ge '<start>' and OrderDate lt '<end + 1 day>'` (UTC, inclusive end)
5. CAML through `renderListDataAsStream` (works on large lists)

The OData and CAML builders are plain functions in `services/filters.ts`. Property pane: **List title**
(default `SPGDemo Orders`).

## Tested with

| Item | Version |
|---|---|
| SharePoint Framework | 1.23.2 (Heft toolchain) |
| Node.js | 22 LTS |
| React | 17.0.1 |
| Fluent UI | @fluentui/react 8 |
| PnPjs | @pnp/sp 4.22.0 |

## List used

A list named **SPGDemo Orders** with Title, CustomerName, OrderTotal (Currency), OrderDate (Date),
OrderStatus (Choice, for example New, Processing, Shipped, Delivered) and SalesRep (Person).

## Run it

```console
npm install
heft start --clean --nobrowser
```

1. Replace `{tenantDomain}` in `config/serve.json` with your tenant (for example `yourcompany.sharepoint.com`) and point
   `initialPage` at a modern page on your site.
2. Open that page with the debug query string `heft start` prints
   (`?debug=true&noredir=true&debugManifestsFile=https://localhost:4321/temp/build/manifests.js`), click
   **Allow debug scripts**, edit the page and add **Filter Orders**.

Build the package with `npm run build` -> `sharepoint/solution/spg-filter-items.sppkg`.

## Disclaimer

Provided as-is for learning, with no warranty. Test in a development tenant before using it in production.
