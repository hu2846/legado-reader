$ErrorActionPreference = 'Stop'
$ext = Join-Path $PSScriptRoot 'legado-reader-chrome-v0.2.5'
$candidates = @((Join-Path ${env:ProgramFiles(x86)} 'Microsoft\Edge\Application\msedge.exe'), (Join-Path $env:ProgramFiles 'Microsoft\Edge\Application\msedge.exe'))
$edge = $candidates | Where-Object { Test-Path -LiteralPath $_ } | Select-Object -First 1
if (-not $edge) { Write-Host '未找到 Microsoft Edge'; Read-Host '按回车退出'; exit 1 }
if (-not (Test-Path (Join-Path $ext 'manifest.json'))) { Write-Host '未找到扩展目录（manifest.json 缺失）'; Read-Host '按回车退出'; exit 1 }
$profile = Join-Path $env:LOCALAPPDATA 'LegadoReaderEdgeProfile'
Start-Process -FilePath $edge -ArgumentList @("--user-data-dir=`"$profile`"", "--load-extension=`"$ext`"", "--disable-extensions-except=`"$ext`"", "--no-first-run", "edge://extensions/")
Write-Host '已启动 Edge 并加载扩展（独立配置目录）。'
