# Setup qemu-img tool
$binPath = Join-Path $PSScriptRoot '..\bin'
$env:Path += ';' + (Resolve-Path $binPath).Path
Write-Host "qemu-img path added to environment: $binPath"
