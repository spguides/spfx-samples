# spg-webpart-lifecycle

An SPFx web part that logs every web part lifecycle event and every React `useEffect` mount/cleanup with a
timestamp, both to the browser console (`[SPG lifecycle] ...`) and to an on-page "lifecycle log" table. Use it to
see the real order of `constructor`, `onInit`, `render`, `onDispose`, property pane events, `onAfterResize`,
`onThemeChanged` and `renderCompleted` on a SharePoint page.

Tutorial: https://www.spguides.com/spfx-react-web-part-lifecycle/

## Tested with

| Item | Version |
|---|---|
| SharePoint Framework | 1.24.2 (Heft toolchain) |
| Node.js | 26 LTS |
| React | 18.3.1 (`createRoot`, `root.unmount()` in `onDispose`) |
| TypeScript | 5.8 |

## What's inside

- `src/webparts/lifecycleDemo/lifecycleLog.ts` - the logger (console + sessionStorage, so events of a disposed
  instance stay visible after you return to the page).
- `src/webparts/lifecycleDemo/LifecycleDemoWebPart.ts` - overrides `onInit`, `render`, `onDispose`,
  `onThemeChanged`, `onDisplayModeChanged`, `onAfterResize`, `isRenderAsync`, the property pane events and
  `disableReactivePropertyChanges` (the "Property pane mode" toggle switches between reactive and Apply-button mode).
- `src/webparts/lifecycleDemo/components/LifecycleDemo.tsx` - a React function component with `useEffect`
  mount/cleanup, a `[title]` effect and a `[renderId]` effect that calls `renderCompleted()`.

No list or API permission is needed.

## Run it

1. `npm install` (node_modules isn't included).
2. In `config/serve.json`, `initialPage` uses `https://{tenantDomain}/...`. Set the environment variable
   `SPFX_SERVE_TENANT_DOMAIN` to your tenant host (for example `yourtenant.sharepoint.com`) or replace the placeholder,
   and point it at a modern page you can edit.
3. `heft start --nobrowser`, then open the page with
   `?loadSPFX=true&debugManifestsFile=https://localhost:4321/temp/build/manifests.js`, select **Load debug scripts**,
   edit the page and add **SPG Lifecycle Demo** from the toolbox.
4. `npm run build` creates `sharepoint/solution/spg-webpart-lifecycle.sppkg`.

## Disclaimer

Sample code for learning, provided as is, without warranty. Test it in a development tenant first.
