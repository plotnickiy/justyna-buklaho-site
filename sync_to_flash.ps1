param(
    [switch]$NoPause
)

[Console]::OutputEncoding = [System.Text.Encoding]::UTF8

Write-Host "======================================================================" -ForegroundColor Cyan
Write-Host "   JUSTYNA BUKŁAHO: Синхронізація НА НАКОПИЧУВАЧ (SSD -> Flash)" -ForegroundColor Cyan
Write-Host "======================================================================" -ForegroundColor Cyan
Write-Host ""

$scriptDir = $PSScriptRoot
if (-not $scriptDir) { $scriptDir = (Get-Location).Path }
$scriptDir = $scriptDir.TrimEnd('\')

$relPath = "Antigravity_перенос сайтів\justyna_mob"

# 1. Визначаємо локальну папку-джерело (SSD)
$src = $scriptDir
if ($src -like "*$relPath*") {
    if (Test-Path -LiteralPath "C:\Antigravity_projects\justyna_mob") {
        $src = "C:\Antigravity_projects\justyna_mob"
    } elseif (Test-Path -LiteralPath "D:\Antigravity_projects\justyna_mob") {
        $src = "D:\Antigravity_projects\justyna_mob"
    }
}

if (-not (Test-Path -LiteralPath $src)) {
    Write-Host "[ПОМИЛКА] Локальну папку-джерело не знайдено: $src" -ForegroundColor Red
    exit 1
}

# 2. Шукаємо папку призначення на флешці (D:, F:, E:, G:, H:, I:, J:)
$target = $null
$candidateDrives = @('D', 'F', 'E', 'G', 'H', 'I', 'J')
foreach ($drv in $candidateDrives) {
    $testPath = "${drv}:\$relPath"
    if ((Test-Path -LiteralPath $testPath) -and ($testPath -ne $src)) {
        $target = $testPath
        break
    }
}

if (-not $target) {
    Write-Host "[ПОМИЛКА] Накопичувач з папкою '$relPath' не знайдено!" -ForegroundColor Red
    exit 1
}

Write-Host "[✓] Джерело (Локальний SSD) : $src" -ForegroundColor White
Write-Host "[✓] Ціль (Накопичувач Flash): $target" -ForegroundColor White
Write-Host ""
Write-Host "Виконується безпечне копіювання robocopy (/E /XO /FFT /R:2 /W:2 /MT:8)..." -ForegroundColor Yellow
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
    Write-Host "[УСПІХ] Проєкт успішно синхронізовано на накопичувач: $target (Код: $roboExit)" -ForegroundColor Green
    Write-Host "Флешку можна безпечно витягати та переходити на інший ПК/ноутбук." -ForegroundColor Green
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
