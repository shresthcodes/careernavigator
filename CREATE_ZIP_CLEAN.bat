@echo off
echo Creating clean zip for team (excluding node_modules)...

set SOURCE=c:\Users\Shreshth\Documents\tracking game hand\CareerNavigator
set DEST=c:\Users\Shreshth\Desktop\CareerNavigator_Team.zip

powershell -Command "
$source = '%SOURCE%'
$dest = '%DEST%'

# Remove old zip if exists
if (Test-Path $dest) { Remove-Item $dest }

# Get all files excluding node_modules and .env
$files = Get-ChildItem -Path $source -Recurse -File | Where-Object {
    $_.FullName -notmatch '\\node_modules\\' -and
    $_.FullName -notmatch '\\.git\\' -and
    $_.Name -ne '.env'
}

# Create zip
Add-Type -Assembly System.IO.Compression.FileSystem
$zip = [System.IO.Compression.ZipFile]::Open($dest, 'Create')

foreach ($file in $files) {
    $entryName = $file.FullName.Substring($source.Length + 1)
    [System.IO.Compression.ZipFileExtensions]::CreateEntryFromFile($zip, $file.FullName, $entryName) | Out-Null
}

$zip.Dispose()
Write-Host 'Done! Zip created at: ' $dest
"

echo.
echo ZIP created on Desktop: CareerNavigator_Team.zip
echo Team ko ye steps follow karne hain:
echo   1. Zip extract karo
echo   2. backend folder mein .env file banao (backend\.env.example dekho)
echo   3. backend: npm install, then npm run dev
echo   4. frontend: npm install, then npm run dev
pause
