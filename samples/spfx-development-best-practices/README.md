# spg-best-practices - Project Tracker web part (SPFx best practices)

A small SharePoint Framework web part that shows a summary of a SharePoint task list (total, in progress,
completed, overdue) and loads a full Fluent UI task grid only when the user asks for it. It is the sample for the
SPGuides tutorial "SPFx Development Best Practices".

What it demonstrates:

- Project structure: `components`, `models`, `services`, `loc` folders
- PnPjs v4 (`spfi().using(SPFx(this.context))`) with `select`, `orderBy` and `top`
- Code splitting: `React.lazy` + `import(/* webpackChunkName: 'task-grid' */ './TaskGrid')`
- React 18 root (`createRoot`) reused in `render()` and unmounted in `onDispose()`
- Property pane validation with `onGetErrorMessage` and `deferredValidationTime`
- Localized strings (`loc/mystrings.d.ts`, `loc/en-us.js`)
- `Log` class messages (developer dashboard > Trace) and friendly error messages
- Theme colors from `onThemeChanged` (theme variants supported)

## Tested with

| Item | Version |
|---|---|
| SharePoint Framework | 1.24.2 (Heft toolchain) |
| Node.js | 26 LTS |
| React | 18.3.1 |
| TypeScript | 5.8 |
| PnPjs | @pnp/sp 4.23.0 |

## The list it reads

`SPGDemo Project Tasks` (custom list) with these columns:

| Column | Type |
|---|---|
| Title | Single line of text |
| Status | Choice (Not Started, In Progress, Completed) |
| Priority | Choice (Low, Medium, High) |
| DueDate | Date |
| AssignedTo | Single line of text |
| Department | Single line of text |

Change the list title in the web part's property pane to use another list with the same columns.

## Run it

```
npm install
heft start --nobrowser
```

Then open a modern page on your site and add the query string that `heft start` prints, for example:

```
?debugManifestsFile=https%3A%2F%2Flocalhost%3A4321%2Ftemp%2Fbuild%2Fmanifests.js&debug=true&noredir=true
```

Select **Load debug scripts**, edit the page and add **Project Tracker** from the toolbox. You can also set
`initialPage` in `config/serve.json` to your own page.

Production package:

```
npm run build
```

The package is created at `sharepoint/solution/spg-best-practices.sppkg`.

Bundle report (optional):

```
heft build --clean --production --emit-stats
npx webpack-bundle-analyzer ./release/webpack-stats/<project-folder>.stats.json ./dist --mode static --report ./release/webpack-stats/spg-best-practices.stats.html --no-open
```

## Disclaimer

This sample is provided as is, without warranty of any kind. Test it in a development tenant before you use it
anywhere else.
