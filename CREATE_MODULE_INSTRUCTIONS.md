# Инструкция по созданию модуля sendphoto вручную

## Проблема
Make.com SDK не может автоматически создать новый модуль при первом деплое. Нужно сначала создать модуль через API, а затем задеплоить файлы.

## ⚠️ ВАЖНО: Connection ID

**Критически важно:** При создании модуля через API нужно использовать **remote ID connection**, а не local ID!

В `makecomapp.json` есть маппинг:
```json
"idMapping": {
    "connection": [
        {
            "local": "connection1",
            "remote": "max-app-6xpj38"
        }
    ]
}
```

- **local ID** (`connection1`) - используется в коде проекта
- **remote ID** (`max-app-6xpj38`) - используется в API запросах

**При создании модуля через API используйте remote ID!**

## Решение 1: PowerShell скрипт (рекомендуется)

### Полный пример скрипта

Создайте файл `create-module-sendphoto.ps1`:

```powershell
# Script to create sendphoto module via Make.com API
# Usage: .\create-module-sendphoto.ps1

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
# ВАЖНО: Используйте remote ID connection из makecomapp.json!
$moduleData = @{
    name = "sendphoto"
    typeId = 4
    label = "Send Photo"
    description = "Send Photo"
    moduleInitMode = "blank"
    connection = "max-app-6xpj38"  # ← remote ID, НЕ "connection1"!
    crud = "create"
} | ConvertTo-Json

# URL for module creation
$url = "$baseUrl/sdk/apps/$appName/$appVersion/modules"

Write-Host "`nCreating module sendphoto..." -ForegroundColor Cyan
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
```

### Использование

1. Откройте PowerShell в корне проекта
2. Запустите скрипт:
   ```powershell
   .\create-module-sendphoto.ps1
   ```

Скрипт автоматически:
- Прочитает API ключ из `.secrets\apikey2`
- Создаст модуль через Make.com API с правильным connection ID
- Покажет результат

## Решение 2: Через curl (вручную)

1. Прочитайте API ключ из файла:
   ```powershell
   $apiKey = Get-Content ..\.secrets\apikey2 -Raw | ForEach-Object { $_.Trim() }
   ```

2. Выполните curl команду:
   ```bash
   curl -X POST "https://eu2.make.com/api/v2/sdk/apps/max-app-6xpj38/1/modules" \
     -H "Authorization: Token YOUR_API_KEY" \
     -H "Content-Type: application/json" \
     -d '{
       "name": "sendphoto",
       "typeId": 4,
       "label": "Send Photo",
       "description": "Send Photo",
       "moduleInitMode": "blank",
       "connection": "max-app-6xpj38",
       "crud": "create"
     }'
   ```

   **ВАЖНО:** Замените:
   - `YOUR_API_KEY` на ваш API ключ
   - `"connection": "max-app-6xpj38"` на ваш remote ID connection (см. `makecomapp.json` → `idMapping.connection[].remote`)

## После создания модуля

1. После успешного создания модуля через API
2. Задеплойте файлы модуля через Make Apps Editor (кнопка Deploy)
3. Модуль должен успешно задеплоиться

## Проверка

После создания модуля можно проверить его существование:
```bash
curl -X GET "https://eu2.make.com/api/v2/sdk/apps/max-app-6xpj38/1/modules/sendphoto" \
  -H "Authorization: Token YOUR_API_KEY"
```

## Параметры модуля

- **name**: `sendphoto` - имя модуля (должно совпадать с именем в makecomapp.json)
- **typeId**: `4` - тип модуля (4 = ACTION)
- **label**: `Send Photo` - отображаемое имя
- **description**: `Send Photo` - описание
- **moduleInitMode**: `blank` - создание пустого модуля
- **connection**: `max-app-6xpj38` - **remote ID connection** (НЕ local ID!)
  - Найдите в `makecomapp.json` → `idMapping.connection[].remote`
  - Это значение, которое используется на сервере Make.com
  - НЕ используйте local ID (`connection1`) - это вызовет ошибку 500!
- **crud**: `create` - тип CRUD операции (для action модулей)

## Как найти правильный Connection ID

1. Откройте `src/makecomapp.json`
2. Найдите секцию `origins[].idMapping.connection`
3. Используйте значение `remote`, а не `local`

Пример:
```json
{
  "idMapping": {
    "connection": [
      {
        "local": "connection1",      // ← НЕ используйте это
        "remote": "max-app-6xpj38"   // ← Используйте это!
      }
    ]
  }
}
```

## Типы модулей (typeId)

- `1` = TRIGGER (Polling Trigger)
- `4` = ACTION
- `9` = SEARCH
- `10` = CONVERGER (Instant Trigger / webhook)
- `11` = HITL (Responder)
- `12` = RETURNER (Universal)

## Типичные ошибки и решения

### Ошибка 500: Internal Server Error (код 23503)

**Причина:** Использован неправильный connection ID (local вместо remote).

**Решение:** 
1. Проверьте `makecomapp.json` → `idMapping.connection[].remote`
2. Используйте remote ID в запросе создания модуля
3. Перезапустите скрипт

### Ошибка 401: Access denied / User is not logged in

**Причина:** Неправильный или отсутствующий API ключ.

**Решение:**
1. Проверьте путь к файлу с API ключом (по умолчанию `.secrets\apikey2`)
2. Убедитесь, что файл содержит корректный API токен Make.com
3. Проверьте права доступа к файлу

### Ошибка 404: Module not found

**Причина:** Модуль еще не создан на сервере.

**Решение:**
1. Сначала создайте модуль через API (этот скрипт)
2. Затем задеплойте файлы через Make Apps Editor

### Ошибка: Invalid module name(s)

**Причина:** Модуль добавлен в `groups.json` до создания на сервере.

**Решение:**
1. Уберите модуль из `groups.json`
2. Создайте модуль через API
3. Задеплойте файлы
4. Добавьте модуль обратно в `groups.json`
