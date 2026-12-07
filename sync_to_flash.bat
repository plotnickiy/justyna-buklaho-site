@echo off
powershell.exe -NoProfile -ExecutionPolicy Bypass -File "%~dp0sync_to_flash.ps1" %*
