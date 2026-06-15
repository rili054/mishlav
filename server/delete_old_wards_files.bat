@echo off
echo ========================================
echo   מחיקת קבצי Wards הישנים
echo ========================================
echo.

echo הקבצים הבאים ימחקו:
echo - controllers\ward.controller.js
echo - services\ward.service.js
echo - routes\ward.routes.js
echo.

set /p confirm="האם אתה בטוח? (y/n): "

if /i "%confirm%"=="y" (
    echo.
    echo מוחק קבצים...
    
    del /f controllers\ward.controller.js 2>nul
    if exist controllers\ward.controller.js (
        echo [X] לא הצלחתי למחוק controllers\ward.controller.js
    ) else (
        echo [V] נמחק: controllers\ward.controller.js
    )
    
    del /f services\ward.service.js 2>nul
    if exist services\ward.service.js (
        echo [X] לא הצלחתי למחוק services\ward.service.js
    ) else (
        echo [V] נמחק: services\ward.service.js
    )
    
    del /f routes\ward.routes.js 2>nul
    if exist routes\ward.routes.js (
        echo [X] לא הצלחתי למחוק routes\ward.routes.js
    ) else (
        echo [V] נמחק: routes\ward.routes.js
    )
    
    echo.
    echo ========================================
    echo   הושלם!
    echo ========================================
    echo.
    echo המערכת כעת משתמשת במבנה החדש המפוצל:
    echo - controllers/wards/
    echo - services/wards/
    echo - routes/wards/
    echo.
) else (
    echo.
    echo הפעולה בוטלה. הקבצים הישנים נשארו.
    echo.
)

pause
