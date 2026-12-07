# Create a Form Using SPFx (web part + Form Customizer)

Sample for the SPGuides tutorial **[How to Create a Form Using SPFx](https://www.spguides.com/create-a-form-using-spfx/)**.

It shows two ways to build a custom form for a SharePoint Online list:

1. **Hardware Request Form web part** (React 18 + Fluent UI v8): text, choice dropdowns (choices read from the list
   columns), date picker, currency box and multi-line text, with required-field / date / cost checks. It creates the
   item with PnPjs v4 and shows a success or error message.
2. **EquipmentRequestForm Form Customizer**: replaces the New / Edit / Display form of the same list and reuses the same
   fields and service (`formSaved()` / `formClosed()`).

Shared code lives in `src/common` (model + validation, PnPjs service, Fluent UI fields).

## Tested with

| Item | Version |
|---|---|
| SharePoint Framework | 1.24.2 (Heft toolchain) |
| Node.js | 22 LTS |
| React | 18.3.1 |
| PnPjs | @pnp/sp 4.23.0 |

## List used

Create a list named **SPGDemo Hardware Requests** with these columns: Title, EquipmentType (Choice), Department (Choice),
NeededBy (Date), EstimatedCost (Currency), Justification (Multiple lines of text). The tutorial walks through it.

## Run it

```console
npm install
heft start --clean --nobrowser
```

1. Replace `{tenantDomain}` in `config/serve.json` with your tenant (for example `contoso.sharepoint.com`) and point the
   pages at your own site.
2. Web part: open a modern page on your site with the debug query string that `heft start` prints, click
   **Allow debug scripts**, edit the page and add **Hardware Request Form**.
3. Form Customizer: update the `ListId` / `RootFolder` / `ID` values in `serveConfigurations`, then run
   `heft start --nobrowser --serve-config equipmentRequestForm_NewForm`.

Build the package with `npm run build` -> `sharepoint/solution/spg-spfx-form.sppkg`.

## Disclaimer

Provided as-is for learning, with no warranty. Test in a development tenant before using it in production.
