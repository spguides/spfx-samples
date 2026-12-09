# spg-debug-vscode

Sample for the SPGuides tutorial "How to Debug an SPFx Web Part in Visual Studio Code".

An **Order Summary** web part that reads the `SPGDemo Orders` list (Title, OrderTotal, OrderStatus) with
`SPHttpClient` and shows the order count and USD totals by status. The project ships a `.vscode/launch.json`
with three debug configurations that open a real SharePoint page with the SPFx debug query string:

| Configuration | What it does |
|---|---|
| SharePoint page (Edge) | Launches Microsoft Edge on your test page and attaches the VS Code debugger |
| SharePoint page (Chrome) | Same with Google Chrome |
| Attach to Edge (port 9222) | Attaches to an Edge window you started with `--remote-debugging-port=9222` |

## Tested with

| Tool | Version |
|---|---|
| SharePoint Framework | 1.24.2 (Heft toolchain) |
| Node.js | 22.22.2 (22 LTS) |
| React | 18.3.1 |
| TypeScript | 5.8 |
| Visual Studio Code | built-in JavaScript Debugger 1.140 |

## Run it

1. `npm install` (node_modules isn't included).
2. Set your tenant host once: `setx SPFX_SERVE_TENANT_DOMAIN "<tenant>.sharepoint.com"`, then restart VS Code.
3. Change the page URL in `.vscode/launch.json` and `config/serve.json` to a modern page you can edit.
4. In the VS Code terminal: `heft start --nobrowser`.
5. Set a breakpoint in `src/webparts/orderSummary/services/OrderService.ts`, pick **SharePoint page (Edge)** in
   Run and Debug and press F5.
6. Select **Load debug scripts**, edit the page and add **Order Summary** from the toolbox.

`npm run build` creates `sharepoint/solution/spg-debug-vscode.sppkg`.

The list must exist on the site: a custom list named `SPGDemo Orders` with a Currency column `OrderTotal` and a
Choice column `OrderStatus`. Change the list title in the web part's property pane to use another list.

## Disclaimer

Sample code, provided as is, without warranty. Test it in a development site first.
