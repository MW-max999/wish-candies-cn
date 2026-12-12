# Bump the ?v= token on styles.css, app.js and the ES module imports so a
# new deploy can never be mixed with a cached old script on someone's phone.
param([string]$Version = (Get-Date -Format 'yyyyMMddHHmmss'))

$root = Split-Path -Parent $PSScriptRoot
$files = @('index.html', 'js/app.js', 'js/scene.js')
$enc = New-Object System.Text.UTF8Encoding($false)

foreach ($rel in $files) {
  $path = Join-Path $root $rel
  $text = [IO.File]::ReadAllText($path, [Text.Encoding]::UTF8)
  $next = [regex]::Replace($text, '\?v=[0-9A-Za-z-]+', '?v=' + $Version)
  if ($next -ne $text) {
    [IO.File]::WriteAllText($path, $next, $enc)
    Write-Output "updated $rel"
  }
}

Write-Output "asset version -> $Version"
