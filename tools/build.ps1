# Rebuild js/bundle.js (app + scene + three.js in one file) and, optionally,
# move every ?v= asset token to a new version first.
param([string]$Version)

$root = Split-Path -Parent $PSScriptRoot

if ($Version) {
  & (Join-Path $PSScriptRoot 'bump-version.ps1') -Version $Version
}

$es = Join-Path $env:TEMP 'esbuild-win\package\esbuild.exe'
if (-not (Test-Path $es)) {
  $dir = Join-Path $env:TEMP 'esbuild-win'
  New-Item -ItemType Directory -Force -Path $dir | Out-Null
  $tgz = Join-Path $env:TEMP 'esbuild.tgz'
  curl.exe -sL --max-time 120 'https://registry.npmmirror.com/@esbuild/win32-x64/-/win32-x64-0.21.5.tgz' -o $tgz
  tar -xzf $tgz -C $dir
}

$app = Join-Path $root 'js\app.js'
$out = Join-Path $root 'js\bundle.js'
& $es $app --bundle --minify --format=iife --target=es2019 "--outfile=$out" --log-level=warning
if ($LASTEXITCODE -ne 0) { throw "esbuild failed" }

Write-Output "bundle -> js/bundle.js"
