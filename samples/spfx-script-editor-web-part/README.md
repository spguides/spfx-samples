# Modern Script Editor Web Part for SharePoint Online (SPFx)

Sample for the SPGuides tutorial **[Modern Script Editor Web Part for SharePoint Online (SPFx)](https://www.spguides.com/spfx-script-editor-web-part/)**.

A **Script Editor** web part (toolbox group Advanced). A page author pastes HTML, CSS and JavaScript into a code editor
in the property pane (`PropertyFieldCodeEditor` from `@pnp/spfx-property-controls`) and the web part renders it:

- HTML and `<style>` blocks are written with `innerHTML`.
- `<script>` tags then run one by one, in order (`src/webparts/scriptEditor/utils/runScripts.ts`): external `src` files
  load with `SPComponentLoader.loadScript` (the URL must be in SharePoint **Trusted script sources**), inline code runs
  with `new Function(code)`.
- Script errors show as MessageBars in edit mode only. An empty web part shows an **Edit code** button.
- The manifest sets `"requiresCustomScript": true`, so the web part is available only where custom script is allowed.

`demo/` has three snippets to paste in: a styled service desk notice with a live clock, a snippet with a broken script
block (shows the error MessageBar) and a classic inline `onclick` button next to the `addEventListener` version.

## Tested with

| Item | Version |
|---|---|
| SharePoint Framework | 1.23.2 (Heft toolchain) |
| Node.js | 22 LTS |
| React | 17.0.1 |
| PnP SPFx Property Controls | @pnp/spfx-property-controls 3.24.0 |

## Run it

```console
npm install
heft start --clean --nobrowser
```

1. Replace `{tenantDomain}` in `config/serve.json` with your tenant (for example `yourcompany.sharepoint.com`) and point
   `initialPage` at a modern page on your site.
2. Open that page with the debug query string `heft start` prints
   (`?debug=true&noredir=true&debugManifestsFile=https://localhost:4321/temp/build/manifests.js`), click
   **Allow debug scripts**, edit the page and add **Script Editor**.

Build the package with `npm run build` -> `sharepoint/solution/spg-script-editor.sppkg`.

## Disclaimer

Provided as-is for learning, with no warranty. Test in a development tenant before using it in production.
