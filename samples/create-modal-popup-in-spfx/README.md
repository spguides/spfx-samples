# Create a Modal Popup in SPFx

Sample for the SPGuides tutorial **[Create a Modal Popup in SPFx: Fluent UI and sp-dialog](https://www.spguides.com/create-modal-popup-in-spfx/)**.

A **Team Directory Popups** React web part that shows a small team table (sample data in
`components/IEmployee.ts`, no SharePoint list) and opens four kinds of popups from the row buttons:

- **View** - a draggable Fluent UI `Modal` with the person's job title, department and office (`EmployeeModal.tsx`)
- **Remove** - a blocking Fluent UI `Dialog` that asks for confirmation
- **Edit** - a Fluent UI `Panel` with text fields and Save / Cancel in the footer
- **Note** - a custom `BaseDialog` from `@microsoft/sp-dialog` (`NoteDialog.tsx`), followed by `Dialog.alert()`

Changes stay in React state for the current page view only.

## Tested with

| Item | Version |
|---|---|
| SharePoint Framework | 1.23.2 (Heft toolchain) |
| Node.js | 22 LTS |
| React | 17.0.1 |
| Fluent UI | @fluentui/react 8 |
| SharePoint dialog | @microsoft/sp-dialog 1.23.2 |

## Run it

```console
npm install
heft start --clean --nobrowser
```

1. Replace `{tenantDomain}` in `config/serve.json` with your tenant (for example `yourcompany.sharepoint.com`) and point
   `initialPage` at a modern page on your site.
2. Open that page with the debug query string `heft start` prints
   (`?debug=true&noredir=true&debugManifestsFile=https://localhost:4321/temp/build/manifests.js`), click
   **Allow debug scripts**, edit the page and add **Team Directory Popups**.

Build the package with `npm run build` -> `sharepoint/solution/spg-modal-popup.sppkg`.

## Disclaimer

Provided as-is for learning, with no warranty. Test in a development tenant before using it in production.
