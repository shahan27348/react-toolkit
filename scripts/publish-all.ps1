# Publish all @react-toolkitshahan348 packages
# Run from repo root:  powershell -File scripts/publish-all.ps1

$ErrorActionPreference = 'Continue'
$pkgs = @(
  'file-uploader',
  'image-compressor',
  'product-tour',
  'command-palette',
  'toast',
  'confirm-dialog',
  'activity-log',
  'password-strength',
  'signature-pad',
  'copy-button'
)

$root = Split-Path -Parent $PSScriptRoot
Set-Location $root

Write-Host "Building packages..."
pnpm --filter "./packages/*" build
if ($LASTEXITCODE -ne 0) {
  Write-Host "Build failed"
  exit 1
}

$ok = @()
$fail = @()

foreach ($p in $pkgs) {
  Write-Host ""
  Write-Host "========== PUBLISH $p ==========" -ForegroundColor Cyan
  Push-Location (Join-Path $root "packages\$p")
  npm publish --access public
  if ($LASTEXITCODE -eq 0) {
    $ok += $p
    Write-Host "OK: $p" -ForegroundColor Green
  } else {
    $fail += $p
    Write-Host "FAIL: $p" -ForegroundColor Red
  }
  Pop-Location
}

Write-Host ""
Write-Host "===== SUMMARY ====="
Write-Host ("Published: " + ($ok -join ', '))
Write-Host ("Failed:    " + ($(if ($fail.Count) { $fail -join ', ' } else { '(none)' })))
