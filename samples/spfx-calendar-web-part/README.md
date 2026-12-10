# spg-calendar-web-part

SPFx web part that shows SharePoint list events in a month and week calendar (FullCalendar 7), colors each event by
its Category choice, opens a Fluent UI panel with the event details on click, and lets the page author set the list
name and the display time zone in the property pane.

## Tested with

| Item | Version |
|---|---|
| SharePoint Framework | 1.24.2 (Heft toolchain) |
| Node.js | 26 LTS |
| React / TypeScript | 18.3.1 / 5.8 |
| FullCalendar | @fullcalendar/react 7.1.5 + temporal-polyfill 1.0.9 |
| PnPjs | @pnp/sp 4.23.0 |

## List it reads (default name: SPGDemo Events)

| Column | Internal name | Type |
|---|---|---|
| Title | Title | Single line of text |
| Start Time | EventDate | Date and time |
| End Time | EndDate | Date and time |
| Location | Location | Single line of text |
| Category | Category | Choice: Meeting, Training, Company Event, Holiday |
| All Day | AllDayEvent | Yes/No |
| Description | EventDescription | Multiple lines of text |

## Run it

```
npm install
heft start --nobrowser
```

Open a modern page on your site with
`?loadSPFX=true&debugManifestsFile=https://localhost:4321/temp/build/manifests.js`, select **Load debug scripts**,
edit the page and add **SPG Events Calendar** from the toolbox.

Package: `npm run build` creates `sharepoint/solution/spg-calendar-web-part.sppkg`.

Sample code, provided as is without warranty.
