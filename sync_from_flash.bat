@echo off
powershell.exe -NoProfile -ExecutionPolicy Bypass -File "%~dp0sync_from_flash.ps1" %*
