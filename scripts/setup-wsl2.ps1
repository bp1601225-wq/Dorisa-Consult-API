param(
  [string]$Distro = "Ubuntu"
)

$ErrorActionPreference = "Stop"

Write-Host "== WSL2 + $Distro bootstrap (manual review recommended) ==" -ForegroundColor Cyan

Write-Host "Enabling WSL (may require admin + reboot)..."
try {
  wsl --status | Out-Null
} catch {
  Write-Host "WSL not available yet; attempting install..." -ForegroundColor Yellow
  wsl --install -d $Distro
}

wsl --set-default-version 2

Write-Host "Done. If this was your first install, launch '$Distro' from Start menu to create a Linux user." -ForegroundColor Green
Write-Host "Next (in Ubuntu): run scripts/setup-ubuntu.sh" -ForegroundColor Green

