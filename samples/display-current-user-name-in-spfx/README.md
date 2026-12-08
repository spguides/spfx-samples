# Display Current User Name in SPFx

Sample for the SPGuides tutorial **[Display Current User Name in SPFx Web Part (3 Ways)](https://www.spguides.com/display-current-user-name-in-spfx/)**.

An **SPG Current User** React web part that shows "Welcome, <name>!" in a Fluent UI `Persona` and lists the signed-in
user's details from three sources (`services/CurrentUserService.ts`):

1. `this.context.pageContext.user` - display name, email, login name, guest flags (no request)
2. SharePoint REST `_api/web/currentuser` with `SPHttpClient` - Id, Title, Email, LoginName, IsSiteAdmin
3. Microsoft Graph `/me` and `/me/photos/96x96/$value` with MSGraphClientV3 - job title, department, office, photo

The property pane toggle **Load job title and photo from Microsoft Graph** turns source 3 on or off.

## Tested with

| Item | Version |
|---|---|
| SharePoint Framework | 1.23.2 (Heft toolchain) |
| Node.js | 22 LTS |
| React | 17.0.1 |
| Fluent UI | @fluentui/react 8 |

## Permissions

No SharePoint list is used. Source 3 needs the delegated Microsoft Graph permission **User.Read**, requested in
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
   **Allow debug scripts**, edit the page and add **SPG Current User**.

Build the package with `npm run build` -> `sharepoint/solution/spg-current-user.sppkg`.

## Disclaimer

Provided as-is for learning, with no warranty. Test in a development tenant before using it in production.
