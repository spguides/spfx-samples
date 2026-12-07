# Constants File in SPFx

Sample for the SPGuides tutorial **[Constants File in SPFx](https://www.spguides.com/constants-file-in-spfx/)**.

An **Orders Overview** React 18 web part that keeps every fixed value in one file, `src/common/constants.ts`:
list titles, column internal names, the `$select` list, Order Status choice values, page size, US date and money
formats and user messages. The values use `as const`, derived union types and `readonly` arrays.
`src/common/OrdersService.ts` reads the list with PnPjs v4 using only those constants, and the property pane lets the
page author filter by status.

## Tested with

| Item | Version |
|---|---|
| SharePoint Framework | 1.24.2 (Heft toolchain) |
| Node.js | 22 LTS |
| React | 18.3.1 |
| PnPjs | @pnp/sp 4.23.0 |

## List used

A list named **SPGDemo Orders** with these columns (internal names): Title, CustomerName, Quantity (Number),
OrderTotal (Currency), OrderDate (Date), OrderStatus (Choice: New, Processing, Shipped, Delivered), Paid (Yes/No).
Using your own list? Change the names in `src/common/constants.ts` only.

## Run it

```console
npm install
heft start --clean --nobrowser
```

1. Replace `{tenantDomain}` in `config/serve.json` with your tenant and point it at a modern page on your site.
2. Open that page with the debug query string `heft start` prints, click **Allow debug scripts**, edit the page and add
   **Orders Overview**.

Build the package with `npm run build` -> `sharepoint/solution/spg-constants.sppkg`.

Note: SPFx compiles to the ES5 library, so `Object.values()` fails the build (TS2550). The sample uses the
`ORDER_STATUSES` array instead.

## Disclaimer

Provided as-is for learning, with no warranty. Test in a development tenant before using it in production.
