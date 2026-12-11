# spg-pnp-reusable-controls - PnP Reusable Controls in SPFx

An SPFx 1.24 web part ("SPG Order Follow-up") that uses the PnP reusable React controls and the PnP reusable
property pane controls together:

| Where | PnP control | What it does here |
|---|---|---|
| Property pane | `PropertyFieldListPicker` | Picks the orders list (stores the list ID) |
| Property pane | `PropertyFieldPeoplePicker` | Picks the default follow-up owner |
| Web part | `Placeholder` | Shows "Configure" until a list is picked |
| Web part | `WebPartTitle` | Title you edit right on the page in edit mode |
| Web part | `ListItemPicker` | Type-ahead search on the Title column of the picked list |
| Web part | `PeoplePicker` | Follow-up owner (pre-filled from the property pane) |
| Web part | `DateTimePicker` | Follow-up date |

Tutorial: https://www.spguides.com/pnp-reusable-components-in-spfx/

## Tested with

| Item | Version |
|---|---|
| SharePoint Framework | 1.24.2 (Heft toolchain) |
| Node.js | 26.15.0 (SPFx 1.24 supports 22.14+, 24 and 26) |
| React | 18.3.1 |
| @pnp/spfx-controls-react | 4.0.0-beta.4564949 (npm tag `beta4`, built for SPFx 1.24.1+ and React 18) |
| @pnp/spfx-property-controls | 4.0.0-beta.4286132 (npm tag `beta4`) |

The stable 3.25.0 packages target SPFx 1.23 and React 17. In an SPFx 1.24 project they install their own copies of
React 17 and the SPFx 1.23 packages, and `heft build` fails with TS2786 / TS2322 errors.

## Sample list

Any custom list with a Title column works. We tested with a list named **SPGDemo Orders** (Title = order number such
as SO-1102, plus CustomerName, OrderTotal, OrderStatus).

## Run it

1. Use Node.js 22.14+, 24 or 26 and run `npm install` (node_modules isn't included).
2. In `config/serve.json`, replace `{tenantDomain}` and the page path with a modern page on your site, or set the
   `SPFX_SERVE_TENANT_DOMAIN` environment variable.
3. Run `heft start` (or `npm run start`), select **Load debug scripts**, edit the page and add **SPG Order Follow-up**.
4. Open the web part properties and pick your list and a default owner.
5. `npm run build` creates `sharepoint/solution/spg-pnp-reusable-controls.sppkg`.

## Disclaimer

Provided as-is, with no warranty. Test in a development site before you use it in production.
