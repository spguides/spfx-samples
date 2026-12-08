# Microsoft Graph API in SPFx

Sample for the SPGuides tutorial **[Microsoft Graph API in SPFx with MSGraphClientV3](https://www.spguides.com/microsoft-graph-api-spfx/)**.

A **Graph Profile** React web part that calls Microsoft Graph with `this.context.msGraphClientFactory.getClient('3')`
(MSGraphClientV3):

| Call | Shown as |
|---|---|
| `GET /me?$select=displayName,jobTitle,mail,officeLocation,userPrincipalName` | Fluent UI Persona |
| `GET /me/photo/$value` (404 = no photo) | Persona image |
| `GET /sites/{hostname},{siteId},{webId}?$select=displayName,webUrl` | heading |
| `GET /sites/{site-id}/lists?$select=id,displayName,list,lastModifiedDateTime,webUrl` | DetailsList (hidden lists filtered out) |

Property pane: **Load the profile with** (MSGraphClientV3 or PnPjs `graphfi().using(SPFx(this.context))`) and
**Number of lists to show** (3-20, default 8). All Graph calls are in `services/GraphService.ts`.

## Tested with

| Item | Version |
|---|---|
| SharePoint Framework | 1.23.2 (Heft toolchain) |
| Node.js | 22 LTS |
| React | 17.0.1 |
| Fluent UI | @fluentui/react 8 |
| PnPjs | @pnp/graph 4.22.0 |
| Graph types | @microsoft/microsoft-graph-types 2.43 (dev) |

## Permissions

`config/package-solution.json` requests these delegated Microsoft Graph permissions (`webApiPermissionRequests`):
**User.Read** and **Sites.Read.All**. After you upload the package, an admin approves them in
**SharePoint admin center > Advanced > API access**. No SharePoint list is needed.

## Run it

```console
npm install
heft start --clean --nobrowser
```

1. Replace `{tenantDomain}` in `config/serve.json` with your tenant (for example `yourcompany.sharepoint.com`) and point
   `initialPage` at a modern page on your site.
2. Open that page with the debug query string `heft start` prints
   (`?debug=true&noredir=true&debugManifestsFile=https://localhost:4321/temp/build/manifests.js`), click
   **Allow debug scripts**, edit the page and add **Graph Profile**.

Build the package with `npm run build` -> `sharepoint/solution/spg-graph-api.sppkg`.

## Disclaimer

Provided as-is for learning, with no warranty. Test in a development tenant before using it in production.
