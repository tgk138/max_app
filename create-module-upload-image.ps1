# Script to create uploadImage module via Make.com API
# Usage: .\create-module-upload-image.ps1

$apiKeyFile = ".secrets\apikey2"
$baseUrl = "https://eu2.make.com/api/v2"
$appName = "max-app-6xpj38"
$appVersion = "1"

# Read API key from file
if (Test-Path $apiKeyFile) {
    $apiKey = Get-Content $apiKeyFile -Raw | ForEach-Object { $_.Trim() }
    Write-Host "API key loaded from $apiKeyFile" -ForegroundColor Green
} else {
    Write-Host "ERROR: File $apiKeyFile not found!" -ForegroundColor Red
    Write-Host "Please specify path to API key file or enter key manually." -ForegroundColor Yellow
    $apiKey = Read-Host "Enter Make.com API key"
}

# Module data
$moduleData = @{
    name = "uploadImage"
    typeId = 4
    label = "Upload Image"
    description = "Get upload URL for image file via /uploads?type=image"
    moduleInitMode = "blank"
    connection = "max-app-6xpj38"
    crud = "create"
} | ConvertTo-Json

# URL for module creation
$url = "$baseUrl/sdk/apps/$appName/$appVersion/modules"

Write-Host "`nCreating module uploadImage..." -ForegroundColor Cyan
Write-Host "URL: $url" -ForegroundColor Gray
Write-Host "Data: $moduleData" -ForegroundColor Gray

try {
    $response = Invoke-RestMethod -Uri $url -Method Post -Headers @{
        "Authorization" = "Token $apiKey"
        "Content-Type" = "application/json"
    } -Body $moduleData
    
    Write-Host "`nSUCCESS: Module created!" -ForegroundColor Green
    Write-Host ($response | ConvertTo-Json -Depth 10) -ForegroundColor Green
    
    Write-Host "`nNow you can deploy module files via Make Apps Editor." -ForegroundColor Yellow
} catch {
    Write-Host "`nERROR: Failed to create module" -ForegroundColor Red
    Write-Host $_.Exception.Message -ForegroundColor Red
    if ($_.ErrorDetails.Message) {
        Write-Host "Details: $($_.ErrorDetails.Message)" -ForegroundColor Red
    }
    exit 1
}
