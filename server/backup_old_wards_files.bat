@echo off
echo ========================================
echo   גיבוי קבצי Wards הישנים
echo ========================================
echo.

if not exist "old_wards_backup" (
    mkdir old_wards_backup
    echo נוצרה תיקיית גיבוי: old_wards_backup
)

echo מעתיק קבצים לגיבוי...

if exist controllers\ward.controller.js (
    copy controllers\ward.controller.js old_wards_backup\ >nul
    echo [V] גובה: controllers\ward.controller.js
) else (
    echo [X] לא נמצא: controllers\ward.controller.js
)

if exist services\ward.service.js (
    copy services\ward.service.js old_wards_backup\ >nul
    echo [V] גובה: services\ward.service.js
) else (
    echo [X] לא נמצא: services\ward.service.js
)

if exist routes\ward.routes.js (
    copy routes\ward.routes.js old_wards_backup\ >nul
    echo [V] גובה: routes\ward.routes.js
) else (
    echo [X] לא נמצא: routes\ward.routes.js
)

echo.
echo ========================================
echo   הגיבוי הושלם!
echo ========================================
echo.
echo הקבצים שמורים ב: old_wards_backup\
echo.
echo כעת אתה יכול למחוק את הקבצים הישנים בבטחה:
echo   run: delete_old_wards_files.bat
echo.

pause
