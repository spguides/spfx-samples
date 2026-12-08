# Bind SharePoint List Items to an SPFx Fluent UI Dropdown

Sample for the SPGuides tutorial **[Bind SharePoint List Items to SPFx Fluent UI Dropdown](https://www.spguides.com/bind-sharepoint-list-items-to-spfx-fluent-ui-react-dropdown/)**.

An **SPG List Dropdown** React web part that fills Fluent UI `Dropdown` controls from SharePoint:

- **Product** - items from the **SPGDemo Products** list (Id, Title)
- **Order status** - the choices of the `OrderStatus` column in **SPGDemo Orders**
- **Order** - SPGDemo Orders items filtered by the selected product (lookup `Product`) and status
- a details card for the selected order (customer, quantity, total in USD, date, status, paid)

The property pane **Data method** switches the same UI between three services in `src/webparts/listDropdown/services/`:
PnPjs v4 (`PnPOrderService.ts`, default), SPHttpClient + REST (`RestOrderService.ts`) and Microsoft Graph with
MSGraphClientV3 (`GraphOrderService.ts`). A **Default product** property pane dropdown is loaded from the same list in
`onPropertyPaneConfigurationStart`.

## Tested with

| Item | Version |
|---|---|
| SharePoint Framework | 1.23.2 (Heft toolchain) |
| Node.js | 22 LTS |
| React | 17.0.1 |
| Fluent UI | @fluentui/react 8 |
| PnPjs | @pnp/sp 4.22.0, @pnp/queryable 4.22.0 |

## Lists and permissions

- **SPGDemo Products**: Title.
- **SPGDemo Orders**: Title, CustomerName, Quantity (Number), OrderTotal (Currency), OrderDate (Date),
  OrderStatus (Choice), Paid (Yes/No), Product (Lookup to SPGDemo Products).
- The Microsoft Graph option needs **Sites.Read.All** (Microsoft Graph, delegated), requested in
  `config/package-solution.json` (`webApiPermissionRequests`). After you upload the package, an admin approves it in
  **SharePoint admin center > Advanced > API access**. PnPjs and SPHttpClient need no extra permission.

## Run it

```console
npm install
heft start --clean --nobrowser
```

1. Replace `{tenantDomain}` in `config/serve.json` with your tenant (for example `yourcompany.sharepoint.com`) and point
   `initialPage` at a modern page on your site.
2. Open that page with the debug query string `heft start` prints
   (`?debug=true&noredir=true&debugManifestsFile=https://localhost:4321/temp/build/manifests.js`), click
   **Allow debug scripts**, edit the page and add **SPG List Dropdown**.

Build the package with `npm run build` -> `sharepoint/solution/spg-list-dropdown.sppkg`.

## Disclaimer

Provided as-is for learning, with no warranty. Test in a development tenant before using it in production.
