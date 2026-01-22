@echo off
echo ========================================
echo   ระบบเบิกจ่ายวัสดุ - Local Server
echo ========================================
echo.
echo กำลังเปิด Server...
echo.

cd /d "%~dp0"

echo เลือกวิธีเปิด Server:
echo [1] Python (แนะนำ)
echo [2] Node.js (npx serve)
echo.
set /p choice="เลือก (1 หรือ 2): "

if "%choice%"=="1" (
    echo.
    echo กำลังเปิด Python Server...
    echo เปิด Browser แล้วไปที่: http://localhost:8000
    echo.
    echo ** หา IP Address ของคอมพิวเตอร์ **
    echo รัน: ipconfig
    echo มองหา IPv4 Address เช่น 192.168.1.100
    echo จากนั้นเปิดบนมือถือที่: http://192.168.1.100:8000
    echo.
    echo กด Ctrl+C เพื่อหยุด Server
    echo.
    python -m http.server 8000
) else if "%choice%"=="2" (
    echo.
    echo กำลังเปิด Node.js Server...
    echo.
    npx serve -p 8000
) else (
    echo.
    echo ตัวเลือกไม่ถูกต้อง!
    pause
    exit
)

pause
