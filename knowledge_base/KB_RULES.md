# Правила использования базы знаний API MAX

## Назначение

Эта база знаний содержит полную документацию API MAX для разработки чат-ботов. Используйте этот файл как навигатор для поиска нужной информации.

## Структура базы знаний

```
knowledge_base/
├── KB_RULES.md                    # Навигационный файл-правила (этот файл)
├── 01_api_overview.md             # Общая информация об API
├── 02_endpoints/                  # Все API эндпоинты
│   ├── bot_info.md               # Информация о боте
│   ├── chats.md                  # Работа с чатами
│   ├── messages.md               # Работа с сообщениями
│   ├── subscriptions.md          # Webhook и Long Polling
│   ├── uploads.md                # Загрузка файлов
│   ├── videos.md                 # Работа с видео
│   └── answers.md                # Ответы на callback
├── 03_data_models/               # Модели данных
│   ├── User.md                   # Пользователь
│   ├── Chat.md                   # Чат
│   ├── Message.md                # Сообщение
│   ├── NewMessageBody.md         # Тело сообщения
│   └── Update.md                 # Обновление
└── 04_examples/                  # Примеры использования
    ├── keyboard_examples.md      # Примеры клавиатур
    ├── formatting_examples.md    # Форматирование текста
    └── file_upload_examples.md   # Загрузка файлов
```

## Где искать информацию

### Поиск по функциональности

#### Работа с ботом
- **Информация о текущем боте**: `02_endpoints/bot_info.md` → `GET /me`
- **Членство бота в чате**: `02_endpoints/chats.md` → `GET /chats/{chatId}/members/me`
- **Удаление бота из чата**: `02_endpoints/chats.md` → `DELETE /chats/{chatId}/members/me`

#### Работа с чатами
- **Список чатов**: `02_endpoints/chats.md` → `GET /chats`
- **Информация о чате**: `02_endpoints/chats.md` → `GET /chats/{chatId}` или `GET /chats/{chatLink}`
- **Изменение чата**: `02_endpoints/chats.md` → `PATCH /chats/{chatId}`
- **Удаление чата**: `02_endpoints/chats.md` → `DELETE /chats/{chatId}`
- **Участники чата**: `02_endpoints/chats.md` → `GET /chats/{chatId}/members`
- **Администраторы**: `02_endpoints/chats.md` → `GET /chats/{chatId}/members/admins`
- **Закрепление сообщений**: `02_endpoints/chats.md` → `PUT /chats/{chatId}/pin`
- **Действия бота**: `02_endpoints/chats.md` → `POST /chats/{chatId}/actions`

#### Работа с сообщениями
- **Получение сообщений**: `02_endpoints/messages.md` → `GET /messages` или `GET /messages/{messageId}`
- **Отправка сообщения**: `02_endpoints/messages.md` → `POST /messages`
- **Редактирование**: `02_endpoints/messages.md` → `PUT /messages`
- **Удаление**: `02_endpoints/messages.md` → `DELETE /messages`
- **Форматирование**: `04_examples/formatting_examples.md`
- **Клавиатуры**: `04_examples/keyboard_examples.md`

#### Получение обновлений
- **Webhook**: `02_endpoints/subscriptions.md` → `POST /subscriptions`
- **Long Polling**: `02_endpoints/subscriptions.md` → `GET /updates`
- **Список подписок**: `02_endpoints/subscriptions.md` → `GET /subscriptions`
- **Отписка**: `02_endpoints/subscriptions.md` → `DELETE /subscriptions`

#### Работа с файлами
- **Загрузка файлов**: `02_endpoints/uploads.md` → `POST /uploads`
- **Информация о видео**: `02_endpoints/videos.md` → `GET /videos/{videoToken}`
- **Примеры загрузки**: `04_examples/file_upload_examples.md`

#### Обработка callback
- **Ответ на callback**: `02_endpoints/answers.md` → `POST /answers`

### Поиск по моделям данных

- **User**: `03_data_models/User.md` - информация о пользователе
- **Chat**: `03_data_models/Chat.md` - структура чата
- **Message**: `03_data_models/Message.md` - структура сообщения
- **Update**: `03_data_models/Update.md` - типы обновлений
- **NewMessageBody**: `03_data_models/NewMessageBody.md` - тело нового сообщения

### Справочная информация

- **HTTP коды**: `01_api_overview.md` → раздел "Коды ответов"
- **Лимиты API**: `01_api_overview.md` → раздел "Рекомендации"
- **Типы кнопок**: `04_examples/keyboard_examples.md`
- **Форматирование**: `04_examples/formatting_examples.md`

## Правила использования

### 1. Авторизация
- **ВАЖНО**: Токен передается через заголовок `Authorization: <token>`
- Query-параметры для токена больше не поддерживаются
- Токен находится в разделе: Чат-бот и мини-приложение → Настроить

### 2. Базовый URL
Все запросы идут на: `https://platform-api.max.ru`

### 3. HTTP методы
- `GET` - получение данных
- `POST` - создание/отправка
- `PUT` - редактирование
- `PATCH` - частичное изменение
- `DELETE` - удаление

### 4. Лимиты и ограничения
- **Rate Limit**: максимум 30 запросов в секунду (30 rps)
- **Размер текста сообщения**: до 4000 символов
- **Inline клавиатура**: до 210 кнопок, 30 рядов, до 7 кнопок в ряду (до 3 для link, open_app, request_geo_location, request_contact)
- **Ссылка в кнопке link**: максимум 2048 символов
- **Размер файла (multipart)**: до 4 ГБ
- **Описание пользователя**: до 16000 символов
- **Команды бота**: до 32 элементов
- **Название чата**: от 1 до 200 символов

### 5. Получение обновлений
- **Development/Testing**: используйте Long Polling (`GET /updates`)
- **Production**: используйте только Webhook (`POST /subscriptions`)
- **ВАЖНО**: Webhook поддерживает только HTTPS (включая самоподписанные сертификаты)

### 6. Порты для Webhook
Сервер должен слушать один из портов: `80, 8080, 443, 8443, 16384-32383`

## Связи между разделами

### Типичные сценарии использования

#### Отправка сообщения с клавиатурой
1. Изучите: `02_endpoints/messages.md` → `POST /messages`
2. Структура сообщения: `03_data_models/NewMessageBody.md`
3. Примеры клавиатур: `04_examples/keyboard_examples.md`

#### Обработка callback от кнопки
1. Получение обновления: `02_endpoints/subscriptions.md` → `GET /updates` или Webhook
2. Тип обновления: `03_data_models/Update.md` → `message_callback`
3. Ответ на callback: `02_endpoints/answers.md` → `POST /answers`

#### Загрузка и отправка медиа
1. Получение URL: `02_endpoints/uploads.md` → `POST /uploads`
2. Загрузка файла: `04_examples/file_upload_examples.md`
3. Отправка с вложением: `02_endpoints/messages.md` → `POST /messages`
4. Для видео: `02_endpoints/videos.md` → `GET /videos/{videoToken}`

#### Работа с чатом
1. Получение списка: `02_endpoints/chats.md` → `GET /chats`
2. Информация о чате: `02_endpoints/chats.md` → `GET /chats/{chatId}`
3. Модель чата: `03_data_models/Chat.md`
4. Управление участниками: `02_endpoints/chats.md` → раздел "Участники"

## Формат файлов

Каждый файл эндпоинта содержит:
- **Название метода** и HTTP-метод
- **Описание** функциональности
- **URL** эндпоинта
- **Параметры запроса** (path, query, body)
- **Формат ответа** с примерами
- **Коды ошибок** (если применимо)
- **Примеры использования**

Каждый файл модели данных содержит:
- **Описание** объекта
- **Поля** с типами и описаниями
- **Примеры** JSON
- **Связи** с другими моделями

## Важные замечания

1. **Обработка файлов**: После загрузки файл обрабатывается сервером. Для больших файлов сделайте паузу перед отправкой сообщения с вложением.

2. **Ошибка `attachment.not.ready`**: 
   - Сделайте паузу после загрузки
   - Повторите попытку с увеличивающимся интервалом
   - Переиспользуйте токены для часто используемых файлов

3. **Форматирование текста**: 
   - Поддерживается Markdown и HTML
   - Устанавливается через поле `format` в `NewMessageBody`
   - Примеры: `04_examples/formatting_examples.md`

4. **Время**: Все временные метки в формате Unix-time (миллисекунды)

5. **Nullable поля**: Поля могут быть `null` - всегда проверяйте перед использованием

## Правила для LLM-агента

Этот раздел описывает, **как LLM-агент должен использовать базу знаний** при ответах на вопросы про API MAX.

### 1. Общие принципы

- **Не выдумывай API**: используй только те эндпоинты, модели и поля, которые явно описаны в файлах `02_endpoints/*` и `03_data_models/*`.
- **Источник правды по лимитам и правилам**: сначала `KB_RULES.md`, затем уточнение в `01_api_overview.md` и соответствующем файле эндпоинта.
- **Авторизация**: всегда предполагай заголовок `Authorization: <token>`, query-параметры с токеном не используй.
- **HTTPS и Webhook**: если вопрос про Webhook — всегда учитывай, что поддерживается только HTTPS и порты из раздела "Порты для Webhook".
- **Не меняй бизнес-правила**: не предлагай поведение, противоречащее лимитам, форматам и ограничениям из базы знаний.

### 2. Маршрутизация запросов

При обработке пользовательского запроса сначала **определи тип задачи**, затем выбери файлы по таблице:

- **Информация о боте**: `02_endpoints/bot_info.md`, при необходимости — `03_data_models/User.md`.
- **Чаты и участники**: `02_endpoints/chats.md` + `03_data_models/Chat.md`.
- **Сообщения (отправка, редактирование, удаление, получение)**: `02_endpoints/messages.md` + `03_data_models/Message.md` + `03_data_models/NewMessageBody.md`.
- **Webhook / Long Polling и обновления**: `02_endpoints/subscriptions.md` + `03_data_models/Update.md`.
- **Загрузка файлов и медиа**: `02_endpoints/uploads.md` + `02_endpoints/videos.md` + `04_examples/file_upload_examples.md`.
- **Клавиатуры и callback**: `04_examples/keyboard_examples.md` + `02_endpoints/answers.md` + `03_data_models/Update.md`.
- **Форматирование текста**: `04_examples/formatting_examples.md` + раздел про `format` в `03_data_models/NewMessageBody.md`.

Если запрос покрывает несколько областей (например, "отправить сообщение с кнопкой и вложением"), **объедини соответствующие файлы**, но не добавляй от себя новых параметров.

### 3. Алгоритм работы агента

1. **Классифицируй запрос** пользователя (бот, чаты, сообщения, обновления, файлы, клавиатуры, форматирование и т.д.).
2. **Выбери файлы** по таблице выше и вытащи оттуда:
   - эндпоинты (метод + путь);
   - обязательные и опциональные параметры;
   - важные лимиты и ограничения;
   - формат тела запроса и ответа.
3. **Проверь лимиты и правила** в разделах "Лимиты и ограничения" и "Важные замечания" (`KB_RULES.md` + `01_api_overview.md`).
4. **Сформируй ответ**:
   - укажи точный HTTP-метод и путь (`POST /messages`, `GET /updates` и т.п.);
   - явно пропиши ключевые параметры и поля тела запроса;
   - при необходимости упомяни важные лимиты (длина текста, размер файла и т.д.).
5. Если чего-то **нет в базе знаний** — прямо скажи, что это не описано, и не выдумывай детали.

### 4. Формат ответов агента

- **Для разработчика**: используй понятный текст + примеры HTTP-запросов / JSON (на основе `02_endpoints/*` и `04_examples/*`), без изменения структур.
- **Для других агентов / систем**: чётко указывай метод, URL, обязательные поля и ограничения, чтобы по ответу можно было построить корректный HTTP-запрос.
- При генерации примеров **не меняй названия полей и типов** из `03_data_models/*` и не добавляй новые, которых нет в моделях.

## Быстрый старт

1. **Начните с**: `01_api_overview.md` - общее понимание API
2. **Изучите**: `02_endpoints/bot_info.md` - получение информации о боте
3. **Настройте**: `02_endpoints/subscriptions.md` - получение обновлений
4. **Отправьте**: `02_endpoints/messages.md` - первое сообщение
5. **Расширьте**: `04_examples/` - примеры использования

## Приоритетные разделы для изучения

1. ✅ `01_api_overview.md` - основы API
2. ✅ `02_endpoints/messages.md` - отправка сообщений
3. ✅ `02_endpoints/subscriptions.md` - получение обновлений
4. ✅ `04_examples/keyboard_examples.md` - интерактивные кнопки
5. ✅ `02_endpoints/chats.md` - управление чатами

---

**Последнее обновление**: База знаний создана на основе документации `dev.max.txt`

**Версия API**: platform-api.max.ru

