# Send Email in SPFx Using Microsoft Graph and PnPjs

Sample for the SPGuides tutorial **[Send Email in SPFx: Microsoft Graph sendMail and PnPjs](https://www.spguides.com/spfx-send-email-using-pnpjs/)**.

A **Send Email** React web part with a small Fluent UI form (To, Subject, Body) and two ways to send
(`services/EmailService.ts`):

1. **Microsoft Graph** `POST /me/sendMail` through MSGraphClientV3 (`this.context.msGraphClientFactory.getClient('3')`).
2. **PnPjs v4** `sp.utility.sendEmail()` (`@pnp/sp/sputilities`, the SharePoint `SP.Utilities.Utility.SendEmail` API).
   It is kept to show what that call does now: Microsoft retired the SharePoint SendEmail API, and PnPjs marks
   `sendEmail` as deprecated. Use the Graph method for new code.

The To box is pre-filled with the signed-in user's address, and the subject starts with the property pane's
**Subject prefix** (default `SPGDemo`).

## Tested with

| Item | Version |
|---|---|
| SharePoint Framework | 1.23.2 (Heft toolchain) |
| Node.js | 22 LTS |
| React | 17.0.1 |
| Fluent UI | @fluentui/react 8 |
| PnPjs | @pnp/sp 4.22.0 |

## Permissions

No SharePoint list is used. The Graph method needs the delegated Microsoft Graph permission **Mail.Send**, requested in
`config/package-solution.json` (`webApiPermissionRequests`) and approved in
**SharePoint admin center > Advanced > API access**.

## Run it

```console
npm install
heft start --clean --nobrowser
```

1. Replace `{tenantDomain}` in `config/serve.json` with your tenant (for example `yourcompany.sharepoint.com`) and point
   `initialPage` at a modern page on your site.
2. Open that page with the debug query string `heft start` prints
   (`?debug=true&noredir=true&debugManifestsFile=https://localhost:4321/temp/build/manifests.js`), click
   **Allow debug scripts**, edit the page and add **Send Email**.

Build the package with `npm run build` -> `sharepoint/solution/spg-send-email.sppkg`.

## Disclaimer

Provided as-is for learning, with no warranty. Test in a development tenant before using it in production.
