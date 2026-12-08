# Retrieve SharePoint List Items Using SPFx

Sample for the SPGuides tutorial **[Display SharePoint List Items in SPFx Web Part (React)](https://www.spguides.com/retrieve-sharepoint-list-items-using-sharepoint-framework/)**.

An **Orders Table** React web part that reads a SharePoint list and shows the rows in a Fluent UI `DetailsList`.
`src/webparts/ordersTable/services/OrdersService.ts` runs the same query two ways - PnPjs v4 and `SPHttpClient` with the
REST API - using `select`, `expand` (Product lookup and SalesRep person column), `orderBy('OrderDate', false)` and `top(n)`.
The table shows totals in USD, the list's own formatted date (`FieldValuesAsText`), sortable column headers, an item
count, a loading `Spinner` and an error `MessageBar`.

Property pane: **List title** (default `SPGDemo Orders`), **Number of items** (10-500, default 100) and
**Load data with** (PnPjs or SPHttpClient + REST API).

## Tested with

| Item | Version |
|---|---|
| SharePoint Framework | 1.23.2 (Heft toolchain) |
| Node.js | 22 LTS |
| React | 17.0.1 |
| Fluent UI | @fluentui/react 8 |
| PnPjs | @pnp/sp 4.22.0 |

## List used

A list named **SPGDemo Orders** with these columns (internal names): Title, CustomerName, Quantity (Number),
OrderTotal (Currency), OrderDate (Date), OrderStatus (Choice), Product (Lookup to a **SPGDemo Products** list, Title),
SalesRep (Person).

## Run it

```console
npm install
heft start --clean --nobrowser
```

1. Replace `{tenantDomain}` in `config/serve.json` with your tenant (for example `yourcompany.sharepoint.com`) and point
   `initialPage` at a modern page on your site.
2. Open that page with the debug query string `heft start` prints
   (`?debug=true&noredir=true&debugManifestsFile=https://localhost:4321/temp/build/manifests.js`), click
   **Allow debug scripts**, edit the page and add **Orders Table**.

Build the package with `npm run build` -> `sharepoint/solution/spg-orders-table.sppkg`.

## Disclaimer

Provided as-is for learning, with no warranty. Test in a development tenant before using it in production.
