@echo off
title Запуск Metro + Wi-Fi без USB
echo Подключение по Wi-Fi...
adb connect 192.168.1.196:5555 >nul

echo Запуск Metro...
start cmd /k "npx react-native start"

timeout /t 3 >nul

echo Запуск приложения...
npx react-native run-android

pause
