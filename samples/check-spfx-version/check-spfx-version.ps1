<#
.SYNOPSIS
  Shows the SharePoint Framework (SPFx) version of a project and checks it against your machine.

.DESCRIPTION
  Reads .yo-rc.json and package.json in an SPFx project folder, lists every @microsoft/sp-* package
  (declared and installed), the globally installed SPFx Yeoman generator, the Node.js version and the
  latest SPFx version on npm, and flags anything that doesn't match.
  Optionally reads the SPFx version inside a built .sppkg file (-Package).

.EXAMPLE
  .\check-spfx-version.ps1 -Path .\spg-calendar-web-part

.EXAMPLE
  .\check-spfx-version.ps1 -Package .\sharepoint\solution\spg-calendar-web-part.sppkg

.NOTES
  PowerShell 7+. Needs Node.js and npm on the PATH for the generator and npm checks.
  Free sample from SPGuides (https://www.spguides.com/check-spfx-version/).
#>
[CmdletBinding()]
param(
    [string]$Path = ".",
    [string]$Package,
    [switch]$Offline
)

$script:issues = 0
function Write-Row([string]$label, [string]$value, [string]$color = "Gray") {
    Write-Host ("  {0,-30} {1}" -f $label, $value) -ForegroundColor $color
}
function Write-Flag([string]$text) {
    $script:issues++
    Write-Host "  [!] $text" -ForegroundColor Yellow
}
function Get-CleanVersion([string]$v) {
    if (-not $v) { return $null }
    $m = [regex]::Match($v, '\d+\.\d+\.\d+')
    if ($m.Success) { return [version]$m.Value } else { return $null }
}
function Test-NodeRange([version]$node, [string]$range) {
    # Small semver range check for package.json "engines.node" (>=, >, <=, <, =, ||).
    foreach ($set in $range -split '\|\|') {
        $set = $set -replace '(>=|<=|>|<|=)\s+', '$1'
        $ok = $true
        foreach ($c in ($set.Trim() -split '\s+')) {
            $m = [regex]::Match($c, '^(>=|<=|>|<|=)?v?(\d+(\.\d+){0,2})')
            if (-not $m.Success) { continue }
            $parts = $m.Groups[2].Value.Split('.') + @('0', '0')
            $v = [version]("{0}.{1}.{2}" -f $parts[0], $parts[1], $parts[2])
            $ok = $ok -and $(switch ($m.Groups[1].Value) {
                '>=' { $node -ge $v } '>' { $node -gt $v } '<=' { $node -le $v }
                '<' { $node -lt $v } default { $node -eq $v }
            })
        }
        if ($ok) { return $true }
    }
    return $false
}

# ---- .sppkg mode: read the SPFx version a package was built with ----
if ($Package) {
    Add-Type -AssemblyName System.IO.Compression.FileSystem
    $file = Get-Item -LiteralPath $Package -ErrorAction Stop
    Write-Host "`nSPFx version inside $($file.Name)" -ForegroundColor Cyan
    $zip = [System.IO.Compression.ZipFile]::OpenRead($file.FullName)
    try {
        $app = $zip.Entries | Where-Object FullName -eq 'AppManifest.xml'
        if ($app) {
            $xml = (New-Object IO.StreamReader($app.Open())).ReadToEnd()
            $ver = [regex]::Match($xml, '<App [^>]*\bVersion="([^"]+)"').Groups[1].Value
            Write-Row "Solution (package) version" $ver
        }
        foreach ($e in $zip.Entries | Where-Object FullName -match '/(WebPart|ClientSideComponent|Extension)?_?[0-9a-f-]{36}\.xml$') {
            $text = [System.Net.WebUtility]::HtmlDecode((New-Object IO.StreamReader($e.Open())).ReadToEnd())
            $m = [regex]::Match($text, '"@microsoft/sp-core-library":\{[^}]*"version":"([^"]+)"')
            if ($m.Success) { Write-Row "SPFx (sp-core-library)" $m.Groups[1].Value "Green"; break }
        }
    } finally { $zip.Dispose() }
    return
}

# ---- project mode ----
$root = (Resolve-Path -LiteralPath $Path -ErrorAction Stop).Path
$pkgFile = Join-Path $root 'package.json'
$yoFile = Join-Path $root '.yo-rc.json'
if (-not (Test-Path $pkgFile)) { throw "No package.json in '$Path'. Point -Path at an SPFx project folder." }
$pkg = Get-Content $pkgFile -Raw | ConvertFrom-Json -AsHashtable

Write-Host "`nSPFx version check: $(Split-Path $root -Leaf)" -ForegroundColor Cyan

# 1. Version the project was created or upgraded with (.yo-rc.json)
$projectVer = $null
if (Test-Path $yoFile) {
    $yo = Get-Content $yoFile -Raw | ConvertFrom-Json -AsHashtable
    $gen = $yo['@microsoft/generator-sharepoint']
    $projectVer = $gen['version']
    Write-Row ".yo-rc.json version" $projectVer "Green"
    if ($gen['nodeVersion']) { Write-Row ".yo-rc.json nodeVersion" $gen['nodeVersion'] }
} else {
    Write-Flag ".yo-rc.json not found - using package.json only"
}

# 2. @microsoft/sp-* packages: declared in package.json vs installed in node_modules
Write-Host "`n  @microsoft/sp-* packages (package.json -> installed)" -ForegroundColor Cyan
$all = @{}
foreach ($k in 'dependencies', 'devDependencies') { if ($pkg[$k]) { $pkg[$k].GetEnumerator() | ForEach-Object { $all[$_.Key] = $_.Value } } }
$spNames = $all.Keys | Where-Object { $_ -like '@microsoft/sp-*' } | Sort-Object
$declared = @{}
foreach ($n in $spNames) {
    $want = $all[$n]
    $instFile = Join-Path $root "node_modules/$n/package.json"
    $have = if (Test-Path $instFile) { (Get-Content $instFile -Raw | ConvertFrom-Json).version } else { 'not installed' }
    $declared[$n] = Get-CleanVersion $want
    $color = if ($have -eq 'not installed' -or (Get-CleanVersion $want) -ne (Get-CleanVersion $have)) { 'Yellow' } else { 'Gray' }
    Write-Row ($n -replace '^@microsoft/', '') "$want -> $have" $color
}
if (-not $projectVer -and $declared['@microsoft/sp-core-library']) { $projectVer = $declared['@microsoft/sp-core-library'].ToString() }
$distinct = $declared.Values | Where-Object { $_ } | Sort-Object -Unique
if (@($distinct).Count -gt 1) { Write-Flag "sp-* packages are on different versions: $($distinct -join ', ')" }
if ($projectVer -and @($distinct).Count -ge 1 -and (Get-CleanVersion $projectVer) -ne @($distinct)[0]) {
    Write-Flag ".yo-rc.json says $projectVer but package.json uses $(@($distinct)[0])"
}
if ($spNames | Where-Object { -not (Test-Path (Join-Path $root "node_modules/$_")) }) {
    Write-Flag "Some packages aren't installed - run npm install"
}

# 3. Machine: Node.js and the global SPFx generator
Write-Host "`n  This machine" -ForegroundColor Cyan
$nodeRaw = (& node --version) 2>$null
$nodeVer = Get-CleanVersion $nodeRaw
Write-Row "Node.js" $nodeRaw
$range = if ($pkg['engines']) { $pkg['engines']['node'] } else { $null }
if ($range) {
    Write-Row "Node range (package.json)" $range
    if (-not (Test-NodeRange $nodeVer $range)) { Write-Flag "Node $nodeRaw is outside this project's supported range" }
}
$genJson = (& npm ls -g '@microsoft/generator-sharepoint' --depth=0 --json 2>$null) | Out-String | ConvertFrom-Json -AsHashtable
$genVer = $genJson['dependencies']?['@microsoft/generator-sharepoint']?['version']
Write-Row "Global SPFx generator" ($genVer ?? 'not installed')
if ($genVer -and $projectVer -and (Get-CleanVersion $genVer) -ne (Get-CleanVersion $projectVer)) {
    Write-Flag "Generator $genVer differs from the project ($projectVer) - new components use $genVer"
}

# 4. Latest SPFx version on npm
if (-not $Offline) {
    $latest = ((& npm view '@microsoft/generator-sharepoint' version) 2>$null | Out-String).Trim()
    Write-Row "Latest SPFx on npm" $latest
    if ($latest -and $projectVer -and (Get-CleanVersion $projectVer) -lt (Get-CleanVersion $latest)) {
        Write-Flag "Project is on $projectVer; SPFx $latest is available"
    }
}

Write-Host ""
if ($script:issues -eq 0) { Write-Host "  OK - no version problems found." -ForegroundColor Green }
else { Write-Host "  $($script:issues) thing(s) to look at." -ForegroundColor Yellow }
