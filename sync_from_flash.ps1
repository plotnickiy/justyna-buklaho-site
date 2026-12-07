param(
    [switch]$NoPause
)

[Console]::OutputEncoding = [System.Text.Encoding]::UTF8

Write-Host "======================================================================" -ForegroundColor Cyan
Write-Host "   JUSTYNA BUKŁAHO: Синхронізація З НАКОПИЧУВАЧА НА SSD (Flash -> SSD)" -ForegroundColor Cyan
Write-Host "======================================================================" -ForegroundColor Cyan
Write-Host ""

$scriptDir = $PSScriptRoot
if (-not $scriptDir) { $scriptDir = (Get-Location).Path }
$scriptDir = $scriptDir.TrimEnd('\')

$relPath = "Antigravity_перенос сайтів\justyna_mob"

# 1. Пошук джерела на флешці
$src = $null
if ($scriptDir -like "*$relPath*") {
    $src = $scriptDir
} else {
    $candidateDrives = @('D', 'F', 'E', 'G', 'H', 'I', 'J')
    foreach ($drv in $candidateDrives) {
        $testPath = "${drv}:\$relPath"
        if (Test-Path -LiteralPath $testPath) {
            $src = $testPath
            break
        }
    }
}

if (-not $src -or -not (Test-Path -LiteralPath $src)) {
    Write-Host "[ПОМИЛКА] Накопичувач з папкою '$relPath' не знайдено!" -ForegroundColor Red
    exit 1
}

# 2. Визначення цільової папки на локальному SSD
$target = $scriptDir
if ($target -like "*$relPath*") {
    $flashDriveLetter = $src.Substring(0, 1).ToUpper()
    if ($flashDriveLetter -eq "D") {
        $target = "C:\Antigravity_projects\justyna_mob"
    } elseif (Test-Path -LiteralPath "D:\Antigravity_projects") {
        $target = "D:\Antigravity_projects\justyna_mob"
    } else {
        $target = "C:\Antigravity_projects\justyna_mob"
    }
}

if (-not (Test-Path -LiteralPath $target)) {
    New-Item -ItemType Directory -Path $target -Force | Out-Null
}

Write-Host "[✓] Джерело (Накопичувач Flash): $src" -ForegroundColor White
Write-Host "[✓] Ціль (Локальний SSD)       : $target" -ForegroundColor White
Write-Host ""
Write-Host "Виконується безпечне стягування змін (/E /XO /FFT /R:2 /W:2 /MT:8)..." -ForegroundColor Yellow
Write-Host "(Виключено: node_modules, .next, .turbo, out, dist, .git\objects\pack)" -ForegroundColor DarkGray
Write-Host "----------------------------------------------------------------------" -ForegroundColor DarkGray

$robocopyArgs = @(
    $src,
    $target,
    "/E",
    "/XO",
    "/FFT",
    "/R:2",
    "/W:2",
    "/MT:8",
    "/XD", "node_modules", ".next", ".turbo", "out", "dist", ".git\objects\pack",
    "/XF", "*.log", "*.tmp", ".dev-server*", "dev-server*"
)

& robocopy @robocopyArgs
$roboExit = $LASTEXITCODE

if ($roboExit -le 7) {
    Write-Host "----------------------------------------------------------------------" -ForegroundColor DarkGray
    Write-Host "[УСПІХ] Проєкт успішно синхронізовано на SSD: $target (Код: $roboExit)" -ForegroundColor Green
    $exitCode = 0
} else {
    Write-Host "----------------------------------------------------------------------" -ForegroundColor DarkGray
    Write-Host "[ПОМИЛКА] Під час копіювання виникла помилка robocopy (Код: $roboExit)!" -ForegroundColor Red
    $exitCode = $roboExit
}

if (-not $NoPause -and [Environment]::UserInteractive -and -not [Console]::IsInputRedirected) {
    Write-Host ""
    Read-Host "Натисніть Enter для закриття вікна"
}

exit $exitCode
