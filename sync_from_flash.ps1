[Console]::OutputEncoding = [System.Text.Encoding]::UTF8
$Host.UI.RawUI.WindowTitle = "Синхронізація з флешки [Justyna Bukłaho]"

$scriptDir = $PSScriptRoot
if (-not $scriptDir) { $scriptDir = (Get-Location).Path }

Write-Host "======================================================================" -ForegroundColor Cyan
Write-Host "   СИНХРОНІЗАЦІЯ: ФЛЕШКА -> ЛОКАЛЬНИЙ ПРИСТРІЙ (НОУТБУК / ПК)" -ForegroundColor Cyan
Write-Host "======================================================================" -ForegroundColor Cyan
Write-Host ""

# Визначаємо, де лежить скрипт:
# 1) Якщо скрипт запущено прямо на флешці:
if ($scriptDir -like "*Antigravity_перенос*") {
    $src = $scriptDir
    # Шукаємо локальну робочу папку на ноутбуці / ПК
    $target = "D:\Antigravity_projects\justyna_buklaho_site"
    if (-not (Test-Path "D:\")) {
        $target = "C:\Antigravity_projects\justyna_buklaho_site"
    }
} else {
    # 2) Якщо скрипт запущено в локальній папці проєкту:
    $target = $scriptDir
    $src = $null
    $candidateDrives = @('F', 'E', 'G', 'H', 'I', 'J', 'D')
    foreach ($drive in $candidateDrives) {
        $testPath = "${drive}:\Antigravity_перенос сайтів\justyna_mob"
        if (Test-Path -LiteralPath $testPath) {
            $src = $testPath
            break
        }
    }
}

if (-not $src -or -not (Test-Path -LiteralPath $src)) {
    Write-Host "[ПОМИЛКА] Флешку з папкою 'Antigravity_перенос сайтів\justyna_mob' не знайдено!" -ForegroundColor Red
    Write-Host "Переконайтеся, що флешка підключена до комп'ютера." -ForegroundColor Yellow
    Write-Host ""
    Read-Host "Натисніть Enter для закриття..."
    exit 1
}

if (-not (Test-Path -LiteralPath $target)) {
    Write-Host "[i] Створення локальної робочої папки: $target" -ForegroundColor Yellow
    New-Item -ItemType Directory -Path $target -Force | Out-Null
}

Write-Host "[1/2] Джерело (флешка): $src" -ForegroundColor White
Write-Host "[2/2] Призначення (ПК): $target" -ForegroundColor White
Write-Host ""
Write-Host "Оновлення локальних файлів через robocopy..." -ForegroundColor Yellow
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
    Write-Host "[УСПІХ] Робочу папку успішно оновлено з флешки!" -ForegroundColor Green
    Write-Host ""
    Write-Host "Наступні кроки на цьому пристрої:" -ForegroundColor Cyan
    Write-Host "1. Відкрийте папку в IDE / Antigravity: $target"
    if (-not (Test-Path (Join-Path $target "node_modules"))) {
        Write-Host "2. Встановіть залежності (перший раз): npm install" -ForegroundColor Yellow
    }
    Write-Host "3. Запустіть dev-сервер: npm run dev"
} else {
    Write-Host "----------------------------------------------------------------------" -ForegroundColor DarkGray
    Write-Host "[ПОМИЛКА] Під час копіювання виникла помилка robocopy (код $LASTEXITCODE)!" -ForegroundColor Red
}

Write-Host ""
Read-Host "Натисніть Enter для закриття вікна..."
