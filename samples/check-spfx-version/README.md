# Check SPFx Version (PowerShell script)

`check-spfx-version.ps1` shows which SharePoint Framework (SPFx) version a project uses and checks it against your
machine in one run. It is a script sample, not an SPFx solution, so there is nothing to build or deploy.

Tutorial: [How to Check SPFx Version](https://www.spguides.com/check-spfx-version/)

## What it prints

- `version` and `nodeVersion` from the project's `.yo-rc.json`
- every `@microsoft/sp-*` package: the version in `package.json` -> the version installed in `node_modules`
- your Node.js version and the project's supported Node range (`engines.node` in `package.json`)
- the globally installed SPFx Yeoman generator (`@microsoft/generator-sharepoint`)
- the latest SPFx version on npm (skip it with `-Offline`)
- the SPFx version and solution version inside a built `.sppkg` (`-Package`)

It flags (`[!]`) mixed `sp-*` versions, a `.yo-rc.json` that doesn't match `package.json`, packages that aren't
installed, a Node.js version outside the project's range, a global generator on another version, and a newer SPFx
release on npm.

## Tested with

| Item | Version |
|---|---|
| PowerShell | 7.7 |
| Node.js | 26 LTS (26.15.0) |
| SPFx projects | 1.24.2 (Heft) and 1.23.2 (Heft) |
| @microsoft/generator-sharepoint (global) | 1.24.2 |

## Run it

```powershell
# from any folder, point -Path at the SPFx project
.\check-spfx-version.ps1 -Path .\spg-calendar-web-part

# read a built package instead
.\check-spfx-version.ps1 -Package .\spg-calendar-web-part\sharepoint\solution\spg-calendar-web-part.sppkg

# no network (skips npm view)
.\check-spfx-version.ps1 -Path . -Offline
```

If Windows blocks the downloaded script, run `Unblock-File .\check-spfx-version.ps1` once.

## Disclaimer

Free sample provided as is, without warranty. Read the script before you run it.
