<#
.SYNOPSIS
  Checks the Node.js version in the current shell against the SharePoint Framework (SPFx) project in a folder,
  and switches to a supported version with NVS (or tells you the nvm-windows command to run).

.DESCRIPTION
  Reads package.json in an SPFx project folder: the @microsoft/sp-core-library version and the engines.node range.
  Compares them with the running Node.js (node -v) and prints PASS or FAIL.
  -Switch: if the version doesn't fit and NVS is available, runs "nvs use <major>" in this shell.
  -WriteNvmrc: writes the picked major version to .nvmrc in the project folder (NVS and nvm-windows v2 both read it).

.EXAMPLE
  .\Test-SpfxNode.ps1 -Path .\spg-orders-table

.EXAMPLE
  .\Test-SpfxNode.ps1 -Path .\spg-orders-table -Switch -WriteNvmrc

.NOTES
  PowerShell 7+ or Windows PowerShell 5.1. Free sample from SPGuides (https://www.spguides.com/nvs-vs-nvm-spfx/).
  Node.js majors per SPFx version come from the SPFx compatibility reference on Microsoft Learn (December 2026).
#>
[CmdletBinding()]
param(
    [string]$Path = ".",
    [switch]$Switch,
    [switch]$WriteNvmrc
)

# SPFx version (major.minor) -> supported Node.js majors, newest first
$spfxNode = [ordered]@{
    "1.24" = @(26, 24, 22); "1.23" = @(22); "1.22" = @(22); "1.21" = @(22)
    "1.20" = @(18); "1.19" = @(18); "1.18" = @(18, 16); "1.17" = @(16); "1.16" = @(16)
    "1.15" = @(16, 14, 12); "1.14" = @(14, 12); "1.13" = @(14, 12)
}

function Test-Range([version]$v, [string]$range) {
    # supports the forms SPFx writes: ">=22.14.0 <23.0.0 || >=24.0.0 <25.0.0"
    foreach ($alt in ($range -split '\|\|')) {
        $ok = $true
        foreach ($m in [regex]::Matches($alt, '(>=|<=|>|<|=)?\s*(\d+(?:\.\d+){0,2})')) {
            $op = if ($m.Groups[1].Value) { $m.Groups[1].Value } else { "=" }
            $parts = $m.Groups[2].Value.Split('.') + @('0', '0')
            $b = [version]("{0}.{1}.{2}" -f $parts[0], $parts[1], $parts[2])
            $c = $v.CompareTo($b)
            switch ($op) {
                ">=" { if ($c -lt 0) { $ok = $false } }
                ">"  { if ($c -le 0) { $ok = $false } }
                "<=" { if ($c -gt 0) { $ok = $false } }
                "<"  { if ($c -ge 0) { $ok = $false } }
                "="  { if ($v.Major -ne $b.Major) { $ok = $false } }
            }
        }
        if ($ok) { return $true }
    }
    return $false
}

$pkgFile = Join-Path $Path "package.json"
if (-not (Test-Path $pkgFile)) { throw "No package.json in $Path" }
$pkg = Get-Content $pkgFile -Raw | ConvertFrom-Json
$spfx = $pkg.dependencies.'@microsoft/sp-core-library'
if (-not $spfx) { throw "$pkgFile has no @microsoft/sp-core-library dependency - is this an SPFx project?" }
$spfx = $spfx -replace '[\^~]', ''
$key = ($spfx -split '\.')[0..1] -join '.'
$majors = $spfxNode[$key]
$engines = $pkg.engines.node

$nodeText = (& node -v 2>$null)
if (-not $nodeText) { throw "node isn't on the PATH of this shell" }
$node = [version]($nodeText.TrimStart('v'))

$fits = if ($engines) { Test-Range $node $engines } else { $majors -contains $node.Major }

Write-Host ""
Write-Host ("  Project      : {0}" -f (Split-Path (Resolve-Path $Path) -Leaf))
Write-Host ("  SPFx         : {0}" -f $spfx)
Write-Host ("  engines.node : {0}" -f $(if ($engines) { $engines } else { "(not set)" }))
Write-Host ("  Supported    : Node.js {0}" -f $(if ($majors) { $majors -join ", " } else { "unknown - check the SPFx compatibility page" }))
Write-Host ("  Current node : {0}" -f $nodeText)
if ($fits) {
    Write-Host "  Result       : PASS - this Node.js version fits the project" -ForegroundColor Green
} else {
    Write-Host "  Result       : FAIL - switch Node.js before npm install / heft" -ForegroundColor Red
}

$pick = if ($majors) { $majors[0] } else { $null }
if ($pick -and $WriteNvmrc) {
    Set-Content -Path (Join-Path $Path ".nvmrc") -Value $pick -Encoding ascii
    Write-Host ("  .nvmrc       : written ({0})" -f $pick)
}

if (-not $fits -and $pick) {
    $nvs = Get-Command nvs -ErrorAction SilentlyContinue
    if (-not $nvs -and $env:NVS_HOME -and (Test-Path "$env:NVS_HOME\nvs.ps1")) { $nvs = "$env:NVS_HOME\nvs.ps1" }
    if ($Switch -and $nvs) {
        Write-Host ("  Switching    : nvs use {0}" -f $pick)
        & $nvs use $pick | Out-Host
        Write-Host ("  Now using    : {0}" -f (& node -v))
    } else {
        Write-Host ("  Fix with NVS : nvs use {0}" -f $pick)
        Write-Host ("  Fix with nvm : nvm use {0}" -f $pick)
    }
}
Write-Host ""
