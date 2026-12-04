$ErrorActionPreference = 'Stop'

$siteRoot = Join-Path $PSScriptRoot 'hugo-site'
$hugoExe = Join-Path $siteRoot '.tools\hugo.exe'
$goRoot = Join-Path $siteRoot '.tools\go'
$cacheDir = Join-Path $siteRoot '.cache'
$ports = 5173..5180

if (Test-Path -LiteralPath (Join-Path $goRoot 'bin\go.exe')) {
  $env:GOROOT = $goRoot
  $env:GOMODCACHE = Join-Path $siteRoot '.tools\gomodcache'
  $env:PATH = (Join-Path $goRoot 'bin') + ';' + $siteRoot + '\.tools;' + $env:PATH
}

function Test-CmsServer {
  param([int]$Port)

  try {
    $response = Invoke-WebRequest `
      -Uri "http://127.0.0.1:$Port/admin/index.html" `
      -UseBasicParsing `
      -TimeoutSec 2
    return $response.StatusCode -eq 200 -and $response.Content -match 'sveltia-cms'
  } catch {
    return $false
  }
}

$selectedPort = $null

foreach ($port in $ports) {
  if (Test-CmsServer -Port $port) {
    $selectedPort = $port
    break
  }
}

if (-not $selectedPort) {
  if (-not (Test-Path -LiteralPath $hugoExe)) {
    Write-Host "找不到 Hugo：$hugoExe"
    Read-Host '按 Enter 关闭'
    exit 1
  }

  New-Item -ItemType Directory -Force -Path $cacheDir | Out-Null
  $lastStdOut = $null
  $lastStdErr = $null

  foreach ($port in $ports) {
    $lastStdOut = Join-Path $cacheDir "editor-server-$port.out.log"
    $lastStdErr = Join-Path $cacheDir "editor-server-$port.err.log"
    $arguments = @(
      'server',
      '--bind', '127.0.0.1',
      '--port', "$port",
      '--baseURL', "http://127.0.0.1:$port/",
      '--disableFastRender',
      '--logLevel', 'info'
    )

    $process = Start-Process `
      -FilePath $hugoExe `
      -ArgumentList $arguments `
      -WorkingDirectory $siteRoot `
      -RedirectStandardOutput $lastStdOut `
      -RedirectStandardError $lastStdErr `
      -WindowStyle Hidden `
      -PassThru

    for ($attempt = 0; $attempt -lt 45; $attempt++) {
      Start-Sleep -Milliseconds 500
      if (Test-CmsServer -Port $port) {
        $selectedPort = $port
        break
      }
      if ($process.HasExited) {
        break
      }
    }

    if ($selectedPort) {
      break
    }

    if (-not $process.HasExited) {
      Stop-Process -Id $process.Id -Force
    }
  }
}

if (-not $selectedPort) {
  Write-Host 'Hugo 网站服务未能启动。'
  if ($lastStdErr -and (Test-Path -LiteralPath $lastStdErr)) {
    Write-Host ''
    Get-Content -LiteralPath $lastStdErr -Tail 20
  }
  Read-Host '按 Enter 关闭'
  exit 1
}

$previewUrl = "http://127.0.0.1:$selectedPort/"
$editorUrl = "http://127.0.0.1:$selectedPort/admin/index.html"
$edge = Get-Command msedge.exe -ErrorAction SilentlyContinue

if ($edge) {
  Start-Process -FilePath $edge.Source -ArgumentList $previewUrl, $editorUrl
} else {
  Start-Process $previewUrl
  Start-Process $editorUrl
}

Write-Host ''
Write-Host "Hugo 网站已启动：$previewUrl"
Write-Host "内容编辑器：$editorUrl"
Write-Host ''
Write-Host '首次使用时，请选择仓库根目录：'
Write-Host "  $PSScriptRoot"
Write-Host ''
Write-Host '保存并确认预览后，再到 GitHub Desktop 提交并同步。'
Start-Sleep -Seconds 6
