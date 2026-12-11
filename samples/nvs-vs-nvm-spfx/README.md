# Test-SpfxNode (PowerShell script)

`Test-SpfxNode.ps1` checks whether the Node.js version in your current shell fits a SharePoint Framework (SPFx)
project, and switches to a supported version with NVS (Node Version Switcher) when you ask it to. It is a script
sample, not an SPFx solution, so there is nothing to build or deploy.

Tutorial: [NVS vs NVM for SPFx Development on Windows](https://www.spguides.com/nvs-vs-nvm-spfx/)

## What it does

- reads `@microsoft/sp-core-library` and `engines.node` from the project's `package.json`
- maps the SPFx version to its supported Node.js versions (SPFx compatibility reference, December 2026:
  1.24 = 22/24/26, 1.21-1.23 = 22, 1.19-1.20 = 18, 1.18 = 16/18 ...)
- compares them with `node -v` and prints PASS or FAIL
- `-Switch`: on FAIL, runs `nvs use <major>` in the current shell (NVS must be installed, or `NVS_HOME` set)
- `-WriteNvmrc`: writes the picked major version to `.nvmrc` (read by `nvs use auto`, `nvs auto on` and
  NVM for Windows v2 shim mode)
- without NVS it prints the `nvs use` and `nvm use` commands to run yourself

## Tested with

| Item | Version |
|---|---|
| PowerShell | 7.x and Windows PowerShell 5.1 |
| NVS | 1.8.0 |
| Node.js | 26.15.0 (system), 22.24.0 (NVS) |
| SPFx projects | 1.23.2 (engines 22) and 1.24.2 (engines 22/24/26) |

The `-Switch` path was tested with NVS only. The printed `nvm use` hint was not run.

## Run it

```powershell
# check only
.\Test-SpfxNode.ps1 -Path .\spg-orders-table

# check, switch with NVS if needed, and write .nvmrc
.\Test-SpfxNode.ps1 -Path .\spg-orders-table -Switch -WriteNvmrc
```

`nvs use` only changes the current shell, so run the script in the same terminal you use for `npm install` and
`heft`. If Windows blocks the downloaded script, run `Unblock-File .\Test-SpfxNode.ps1` once.

## Disclaimer

Free sample provided as is, without warranty. Read the script before you run it.
