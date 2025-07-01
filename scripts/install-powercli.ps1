# PowerCLI Install Script
Write-Host "Checking PowerCLI..."
if (-not (Get-Module -ListAvailable -Name VMware.PowerCLI)) {
    Write-Host "Installing VMware.PowerCLI..."
    Install-Module -Name VMware.PowerCLI -Scope CurrentUser -Force
} else {
    Write-Host "VMware.PowerCLI already installed."
}
