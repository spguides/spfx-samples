# Call an External REST API in SPFx (HttpClient + AadHttpClient)

Sample for the SPGuides tutorial **[How to Call an External REST API in SPFx](https://www.spguides.com/call-external-api-spfx/)**.

A **Weather Forecast (External API)** React 18 web part that:

1. Calls the free National Weather Service API (`api.weather.gov`, no key needed) with SPFx `HttpClient` and shows the
   forecast for a US city, with loading, error and success states.
2. Handles non-200 responses (HttpClient does not reject on 404/500) with a typed `ApiError`.
3. Sends a POST request to `httpbin.org/post` and shows the echoed JSON.
4. Calls an Entra ID-secured API with `AadHttpClient` (resource URL and path are set in the property pane).

## Tested with

| Item | Version |
|---|---|
| SharePoint Framework | 1.24.2 (Heft toolchain) |
| Node.js | 22 LTS |
| React | 18.3.1 |

## Run it

```console
npm install
heft start --clean --nobrowser
```

1. Replace `{tenantDomain}` in `config/serve.json` with your tenant and point it at a modern page on your site.
2. Open that page with the debug query string `heft start` prints, click **Allow debug scripts**, edit the page and add
   **Weather Forecast (External API)**.
3. `config/package-solution.json` contains an example `webApiPermissionRequests` entry ("SPGuides Orders API" /
   `user_impersonation`). Replace it with your own API's name and scope, or remove it if you only use `HttpClient`.
   An admin approves it in the SharePoint admin center (**Advanced > API access**) after deployment.

Build the package with `npm run build` -> `sharepoint/solution/spg-external-api.sppkg`.

## Disclaimer

Provided as-is for learning, with no warranty. Test in a development tenant before using it in production.
