[Console]::OutputEncoding = [System.Text.Encoding]::UTF8
$Host.UI.RawUI.WindowTitle = "Синхронізація на флешку [Justyna Bukłaho]"

$src = $PSScriptRoot
if (-not $src) { $src = (Get-Location).Path }

Write-Host "======================================================================" -ForegroundColor Cyan
Write-Host "   СИНХРОНІЗАЦІЯ: РОБОЧИЙ ПК -> ФЛЕШКА" -ForegroundColor Cyan
Write-Host "======================================================================" -ForegroundColor Cyan
Write-Host ""

# Пошук цільової папки на флешці (перевіряємо F: і всі інші літери дисків)
$target = $null
$candidateDrives = @('F', 'E', 'G', 'H', 'I', 'J', 'D')
foreach ($drive in $candidateDrives) {
    $testPath = "${drive}:\Antigravity_перенос сайтів\justyna_mob"
    if (Test-Path -LiteralPath $testPath) {
        $target = $testPath
        break
    }
}

if (-not $target) {
    Write-Host "[ПОМИЛКА] Флешку з папкою 'Antigravity_перенос сайтів\justyna_mob' не знайдено!" -ForegroundColor Red
    Write-Host "Переконайтеся, що флешка підключена до комп'ютера." -ForegroundColor Yellow
    Write-Host ""
    Read-Host "Натисніть Enter для закриття..."
    exit 1
}

Write-Host "[1/2] Джерело (ПК):     $src" -ForegroundColor White
Write-Host "[2/2] Призначення:      $target" -ForegroundColor White
Write-Host ""
Write-Host "Синхронізація файлів через robocopy..." -ForegroundColor Yellow
Write-Host "Ігноруються: node_modules, .next, .turbo, логи та кеш" -ForegroundColor DarkGray
Write-Host "----------------------------------------------------------------------" -ForegroundColor DarkGray

$robocopyArgs = @(
    $src,
    $target,
    "/MIR",
    "/XD", "node_modules", ".next", ".turbo",
    "/XF", "*.log", "*.tmp", ".dev-server*", "dev-server*",
    "/R:1",
    "/W:1",
    "/NP"
)

& robocopy @robocopyArgs

if ($LASTEXITCODE -lt 8) {
    Write-Host "----------------------------------------------------------------------" -ForegroundColor DarkGray
    Write-Host "[УСПІХ] Проєкт успішно та безпечно синхронізовано на флешку!" -ForegroundColor Green
    Write-Host "Флешку можна безпечно виймати та переходити на ноутбук." -ForegroundColor Green
} else {
    Write-Host "----------------------------------------------------------------------" -ForegroundColor DarkGray
    Write-Host "[ПОМИЛКА] Під час копіювання виникла помилка robocopy (код $LASTEXITCODE)!" -ForegroundColor Red
}

Write-Host ""
Read-Host "Натисніть Enter для закриття вікна..."
