# Правила создания модулей для Make.com Custom Apps

Этот документ содержит пошаговые инструкции по созданию модулей для Make.com на основе опыта разработки модулей MAX Bot API.

## 📋 Содержание

1. [Подготовка и планирование](#подготовка-и-планирование)
2. [Пошаговое создание модуля](#пошаговое-создание-модуля)
3. [Структура файлов модуля](#структура-файлов-модуля)
4. [Использование MCP и документации](#использование-mcp-и-документации)
5. [Типичные ошибки и решения](#типичные-ошибки-и-решения)
6. [Best Practices](#best-practices)

---

## 🎯 Подготовка и планирование

### Шаг 1: Изучение API документации

**ВСЕГДА начинай с изучения документации API:**

1. **Используй MCP Make для поиска документации:**
   ```
   mcp_make_searchDocumentation("как создать модуль action")
   ```

2. **Изучи документацию API в knowledge_base:**
   - `knowledge_base/02_endpoints/` - эндпоинты API
   - `knowledge_base/03_data_models/` - модели данных
   - `knowledge_base/04_examples/` - примеры использования

3. **Проверь существующие модули как примеры:**
   - `Wordstat/modules/` - рабочие примеры модулей
   - `src/modules/` - текущие модули проекта

### Шаг 2: Определение типа модуля

**Типы модулей в Make.com:**
- `action` - действие (создание, обновление, удаление)
- `search` - поиск/получение данных
- `instant_trigger` - мгновенный триггер (webhook)
- `polling_trigger` - периодический триггер

### Шаг 3: Планирование параметров

**Определи:**
- Какие параметры нужны пользователю?
- Какие обязательные, какие опциональные?
- Какие нужно скрыть за "Advanced settings"?
- Какие преобразования данных нужны?

---

## 📝 Пошаговое создание модуля

### Шаг 1: Создание структуры папок

```bash
src/modules/[module-name]/
├── [module-name].communication.iml.json
├── [module-name].mappable-params.iml.json
├── [module-name].static-params.iml.json
├── [module-name].interface.iml.json
├── [module-name].samples.iml.json
└── [module-name].scope.iml.json (опционально)
```

### Шаг 2: Создание mappable-params.iml.json

**Это файл с параметрами, которые видит пользователь в UI.**

#### Структура параметра:

```json
{
  "name": "parameter_name",           // Внутреннее имя (используется в {{parameters.parameter_name}})
  "type": "text|select|number|...",    // Тип параметра
  "label": "User Friendly Label",      // Что видит пользователь
  "required": true|false,              // Обязательный или нет
  "help": "Описание параметра",       // Подсказка под полем
  "advanced": true|false,              // Скрыть за "Advanced settings" (по умолчанию false)
  "default": "значение по умолчанию",  // Опционально
  "options": [...]                     // Для типа "select"
}
```

#### Типы параметров:

- `text` - текстовое поле
- `select` - выпадающий список (нужен массив `options`)
- `number` - число
- `boolean` - переключатель (true/false)
- `json` - JSON строка
- `collection` - объект с ключ-значение

#### Примеры:

**Простое текстовое поле:**
```json
{
  "name": "chat_id",
  "type": "text",
  "label": "Chat ID",
  "required": true,
  "help": "Enter the unique identifier for the target chat."
}
```

**Select с опциями:**
```json
{
  "name": "parse_mode",
  "type": "select",
  "label": "Parse Mode",
  "required": false,
  "options": [
    { "value": "", "label": "Empty" },
    { "value": "markdown", "label": "Markdown" },
    { "value": "html", "label": "HTML" }
  ],
  "help": "Select text formatting style."
}
```

**Поле с Advanced settings:**
```json
{
  "name": "disable_notifications",
  "type": "select",
  "label": "Disable Notifications",
  "required": false,
  "advanced": true,  // ← Это скрывает поле за переключателем
  "options": [
    { "value": "", "label": "Empty" },
    { "value": "true", "label": "Yes" },
    { "value": "false", "label": "No" }
  ],
  "help": "Choose if to send the message silently."
}
```

**⚠️ ВАЖНО:**
- Поля с `"advanced": true` должны быть в конце списка параметров
- Make.com автоматически создаст переключатель "Advanced settings", если есть хотя бы одно поле с `advanced: true`
- НЕ используй `visibility` - это не работает! Используй только `advanced: true`

### Шаг 3: Создание communication.iml.json

**Это файл с HTTP запросом к API.**

#### Базовая структура:

```json
{
  "url": "/endpoint",
  "method": "GET|POST|PUT|DELETE",
  "headers": {
    "Authorization": "{{connection.apikey}}",
    "Content-Type": "application/json"
  },
  "qs": {
    "param1": "{{parameters.param1}}",
    "param2": "{{if(parameters.param2 == 'true', true, false)}}"
  },
  "body": "{{functionName(parameters)}}",
  "response": {
    "output": {
      "field1": "{{body.response.field1}}",
      "field2": "{{body.response.field2}}"
    }
  }
}
```

#### Использование функций:

**Если нужна сложная обработка данных, создай функцию:**

1. Создай папку: `src/functions/[function-name]/`
2. Создай файл: `[function-name].code.js`
3. Зарегистрируй в `makecomapp.json`:

```json
"function": {
  "[functionName]": {
    "label": "Function Label",
    "description": "Function description",
    "codeFiles": {
      "code": "functions/[function-name]/[function-name].code.js"
    }
  }
}
```

4. Используй в `communication.iml.json`:

```json
"body": "{{functionName(parameters)}}"
```

#### Формат функции:

```javascript
function functionName(parameters) {
  const result = {};
  
  // Обработка параметров
  if (parameters && parameters.text) {
    result.text = parameters.text;
  }
  
  // Преобразования
  if (parameters && parameters.parse_mode && parameters.parse_mode !== '') {
    result.format = parameters.parse_mode;
  }
  
  return result;
}
```

**⚠️ ВАЖНО:**
- Функция должна быть объявлена как `function functionName(parameters) { ... }`
- НЕ используй `module.exports` - это не работает в Make.com!
- Функция должна принимать параметры явно, не через `arguments[0]`
- Функция возвращает объект, который используется напрямую в `body` или `qs`

#### Условная логика в IML:

**Преобразование строки в boolean:**
```json
"disable_link_preview": "{{if(parameters.disable_link_preview == 'true', true, if(parameters.disable_link_preview == 'false', false, undefined))}}"
```

**Условное добавление параметра:**
```json
"param": "{{if(parameters.param, parameters.param, undefined)}}"
```

### Шаг 4: Создание interface.iml.json

**Это файл с выходными данными модуля (что возвращает модуль).**

```json
[
  {
    "name": "field1",
    "type": "text",
    "label": "Field 1"
  },
  {
    "name": "field2",
    "type": "number",
    "label": "Field 2"
  },
  {
    "name": "nested_object",
    "type": "collection",
    "label": "Nested Object",
    "spec": {
      "type": "collection",
      "spec": [
        { "name": "subfield1", "type": "text", "label": "Subfield 1" },
        { "name": "subfield2", "type": "number", "label": "Subfield 2" }
      ]
    }
  }
]
```

**Соответствие с response в communication.iml.json:**
```json
// communication.iml.json
"response": {
  "output": {
    "field1": "{{body.response.field1}}",
    "field2": "{{body.response.field2}}"
  }
}
```

### Шаг 5: Создание static-params.iml.json

**Обычно пустой массив для action модулей:**

```json
[]
```

### Шаг 6: Создание samples.iml.json

**Примеры выходных данных для тестирования:**

```json
[
  {
    "field1": "example value",
    "field2": 123
  }
]
```

### Шаг 7: Регистрация модуля в makecomapp.json

```json
"module": {
  "[moduleName]": {
    "label": "Module Label",
    "description": "Module description",
    "moduleType": "action|search|instant_trigger|polling_trigger",
    "actionCrud": "create|update|delete",  // Только для action
    "connection": "connection1",
    "altConnection": null,
    "webhook": "webhook1",  // Только для instant_trigger
    "codeFiles": {
      "communication": "modules/[module-name]/[module-name].communication.iml.json",
      "staticParams": "modules/[module-name]/[module-name].static-params.iml.json",
      "mappableParams": "modules/[module-name]/[module-name].mappable-params.iml.json",
      "interface": "modules/[module-name]/[module-name].interface.iml.json",
      "samples": "modules/[module-name]/[module-name].samples.iml.json",
      "scope": "modules/[module-name]/[module-name].scope.iml.json"  // Опционально
    }
  }
}
```

---

## 🔧 Использование MCP и документации

### MCP Make

**Всегда используй MCP Make для поиска документации:**

```javascript
// Поиск документации по теме
mcp_make_searchDocumentation("как создать модуль action")
mcp_make_searchDocumentation("параметры advanced settings")
mcp_make_searchDocumentation("функции JavaScript в Make")
```

### Документация Make.com

**Основные разделы:**
- https://developers.make.com/custom-apps-documentation/block-elements/parameters
- https://developers.make.com/custom-apps-documentation/component-blocks/communication
- https://developers.make.com/custom-apps-documentation/component-blocks/mappable-parameters

**Ключевые темы:**
- Parameters: `advanced`, `required`, `type`, `options`
- Communication: `url`, `method`, `headers`, `qs`, `body`, `response`
- JavaScript functions: формат объявления, использование в IML

### Локальная документация

**Всегда проверяй:**
- `knowledge_base/` - документация API
- `Wordstat/modules/` - рабочие примеры
- `src/modules/` - текущие модули проекта

---

## ⚠️ Типичные ошибки и решения

### Ошибка 1: "Invalid function code"

**Проблема:** Функция объявлена неправильно.

**Неправильно:**
```javascript
module.exports = function(parameters) { ... }
// или
function myFunction() {
  const parameters = arguments[0];
}
```

**Правильно:**
```javascript
function myFunction(parameters) {
  // код
}
```

### Ошибка 2: "Can't deserialize body" с "[Collection]"

**Проблема:** Функция возвращает объект, который Make.com не может правильно десериализовать.

**Решение:**
- Функция должна возвращать простой объект
- Используй функцию напрямую в `body`: `"body": "{{functionName(parameters)}}"`
- НЕ пытайся использовать `{{functionName(parameters).body}}` и `{{functionName(parameters).qs}}` одновременно

**Если нужны и body, и qs:**
- Обрабатывай `qs` напрямую в `communication.iml.json` с условной логикой
- Функция возвращает только `body`

### Ошибка 3: Advanced settings не работает

**Проблема:** Использован `visibility` вместо `advanced`.

**Неправильно:**
```json
{
  "name": "param",
  "visibility": "{{parameters.advanced_settings}}"
}
```

**Правильно:**
```json
{
  "name": "param",
  "advanced": true
}
```

**⚠️ ВАЖНО:** Make.com автоматически создаст переключатель "Advanced settings", если есть хотя бы одно поле с `advanced: true`. НЕ создавай отдельное поле `advanced_settings`!

### Ошибка 4: Поле не передается в API

**Проблема:** Пустые значения передаются как строки `""` или `undefined`.

**Решение:**
- Используй условную логику в `communication.iml.json`:
```json
"param": "{{if(parameters.param && parameters.param !== '', parameters.param, undefined)}}"
```

- Для boolean преобразований:
```json
"param": "{{if(parameters.param == 'true', true, if(parameters.param == 'false', false, undefined))}}"
```

### Ошибка 5: Неправильная структура link объекта

**Проблема:** API требует поле `type` и `mid` вместо `message_id`.

**Решение:**
```javascript
// В функции
if (parameters && parameters.original_message_id && parameters.original_message_id !== '') {
  body.link = {
    type: "reply",
    mid: parameters.original_message_id  // НЕ message_id!
  };
}
```

### Ошибка 6: Поля не отображаются в UI

**Проверь:**
1. Файл `mappable-params.iml.json` правильно сформирован (валидный JSON)
2. Модуль зарегистрирован в `makecomapp.json`
3. Все обязательные поля имеют `"required": true`
4. Типы параметров указаны правильно

---

## ✅ Best Practices

### 1. Структура параметров

**Порядок полей:**
1. Обязательные поля (Connection, основные параметры)
2. Основные опциональные поля
3. Поля с `advanced: true` (в конце)

**Пример:**
```json
[
  { "name": "chat_id", "required": true },      // Обязательное
  { "name": "text", "required": true },         // Обязательное
  { "name": "parse_mode", "required": false },  // Основное опциональное
  { "name": "disable_notifications", "advanced": true },  // Advanced
  { "name": "reply_markup", "advanced": true }  // Advanced
]
```

### 2. Именование

**Параметры:**
- Используй `snake_case`: `chat_id`, `message_thread_id`
- Имена должны быть понятными и соответствовать API

**Модули:**
- Используй `camelCase`: `sendMessage`, `getBotInfo`
- Имена файлов: `send-message`, `get-bot-info` (kebab-case)

### 3. Обработка данных

**Простая логика → в communication.iml.json:**
```json
"format": "{{parameters.parse_mode}}"
```

**Сложная логика → в функции:**
- Преобразование форматов
- Парсинг JSON
- Создание сложных объектов
- Валидация данных

### 4. Тестирование

**Всегда тестируй:**
1. Обязательные поля работают
2. Опциональные поля не ломают запрос
3. Advanced settings скрывает/показывает поля
4. Функции обрабатывают данные правильно
5. Ответ API правильно маппится в interface

### 5. Документация

**Всегда добавляй:**
- `help` текст для каждого параметра
- Описание модуля в `makecomapp.json`
- Комментарии в функциях для сложной логики

### 6. Обработка ошибок

**В communication.iml.json можно добавить:**
```json
"error": {
  "400": { "message": "❌ 400: Неверные параметры", "type": "InvalidConfigurationError" },
  "401": { "message": "❌ 401 Unauthorized", "type": "InvalidAccessTokenError" },
  "*": { "message": "❌ Ошибка ({{statusCode}})", "type": "RuntimeError" }
}
```

---

## 📚 Чеклист создания модуля

- [ ] Изучена документация API
- [ ] Определен тип модуля (action/search/trigger)
- [ ] Создана структура папок
- [ ] Создан `mappable-params.iml.json` с правильными типами
- [ ] Поля с `advanced: true` в конце списка
- [ ] Создан `communication.iml.json` с правильным запросом
- [ ] Создана функция (если нужна сложная обработка)
- [ ] Функция зарегистрирована в `makecomapp.json`
- [ ] Создан `interface.iml.json` с выходными полями
- [ ] Создан `static-params.iml.json` (обычно `[]`)
- [ ] Создан `samples.iml.json` с примерами
- [ ] Модуль зарегистрирован в `makecomapp.json`
- [ ] Протестированы все сценарии
- [ ] Проверена обработка пустых значений
- [ ] Проверена работа Advanced settings

---

## 🎓 Примеры из проекта

### Пример 1: Простой action модуль (sendmessage)

**mappable-params.iml.json:**
- Обязательные: `chat_id`, `text`
- Основные: `message_thread_id`, `parse_mode`
- Advanced: `disable_notifications`, `disable_link_preview`, `original_message_id`, `reply_markup`

**communication.iml.json:**
- Использует функцию `prepareSendMessageBody` для обработки body
- `qs` параметры обрабатываются напрямую с условной логикой

**Функция prepareSendMessageBody:**
- Преобразует `parse_mode` → `format`
- Преобразует `disable_notifications` → `notify` (инвертированное)
- Преобразует `original_message_id` → `link: { type: "reply", mid: ... }`
- Парсит `reply_markup` JSON и создает `attachments`

### Пример 2: Instant trigger (watch-updates)

**Особенности:**
- `moduleType: "instant_trigger"`
- `webhook: "webhook1"`
- `connection: null` (webhook не требует connection)
- Простой `interface.iml.json` с базовыми полями

---

## 🔗 Полезные ссылки

- [Make.com Custom Apps Documentation](https://developers.make.com/custom-apps-documentation)
- [Parameters Documentation](https://developers.make.com/custom-apps-documentation/block-elements/parameters)
- [Communication Documentation](https://developers.make.com/custom-apps-documentation/component-blocks/communication)
- [JavaScript in Make](https://developers.make.com/custom-apps-documentation/block-elements/javascript-in-make)

---

**Последнее обновление:** 2025-01-16  
**На основе опыта:** Создание модулей sendmessage, watch-updates, getBotInfo для MAX Bot API

