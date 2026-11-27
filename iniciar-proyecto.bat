@echo off
start "SaludEnRuta API" cmd /k "cd /d %~dp0backend && npm start"
start "SaludEnRuta React" cmd /k "cd /d %~dp0frontend && npm run dev"
