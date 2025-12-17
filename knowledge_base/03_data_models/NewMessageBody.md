# NewMessageBody - Тело нового сообщения

## Описание

Модель для создания или редактирования сообщения. Используется в запросах `POST /messages`, `PUT /messages` и `POST /answers`.

## Поля

| Поле | Тип | Обязательный | Описание |
|------|-----|--------------|----------|
| `text` | `string` \| `null` | Нет | Новый текст сообщения. До 4000 символов |
| `attachments` | `AttachmentRequest[]` \| `null` | Нет | Вложения сообщения. Если пусто, все вложения будут удалены |
| `link` | `object NewMessageLink` \| `null` | Нет | Ссылка на сообщение |
| `notify` | `boolean` | Нет | Если `false`, участники чата не будут уведомлены. По умолчанию: `true` |
| `format` | `enum TextFormat` \| `null` | Нет | Если установлен, текст сообщения будет форматирован данным способом |

## TextFormat

Возможные значения:
- `"markdown"` - форматирование Markdown
- `"html"` - форматирование HTML

## AttachmentRequest

Вложение сообщения. Может быть одного из типов:

### Photo

```json
{
  "type": "photo",
  "payload": {
    "url": "https://example.com/photo.jpg"
  }
}
```

### Video

```json
{
  "type": "video",
  "payload": {
    "token": "_3Rarhcf1PtlMXy8jpgie8Ai_KARnVFYNQTtmIRWNh4"
  }
}
```

### Audio

```json
{
  "type": "audio",
  "payload": {
    "token": "audio_token_123"
  }
}
```

### File

```json
{
  "type": "file",
  "payload": {
    "token": "file_token_123"
  }
}
```

### Inline Keyboard

```json
{
  "type": "inline_keyboard",
  "payload": {
    "buttons": [
      [
        {
          "type": "callback",
          "text": "Нажмите",
          "payload": "button_pressed"
        }
      ]
    ]
  }
}
```

## NewMessageLink

Ссылка на сообщение (для ответов и пересылки).

## Пример объекта

### Простое текстовое сообщение

```json
{
  "text": "Привет! Это простое сообщение",
  "notify": true
}
```

### Сообщение с форматированием

```json
{
  "text": "Это **жирный** текст и *курсив*",
  "format": "markdown",
  "notify": true
}
```

### Сообщение с клавиатурой

```json
{
  "text": "Выберите действие:",
  "attachments": [
    {
      "type": "inline_keyboard",
      "payload": {
        "buttons": [
          [
            {
              "type": "callback",
              "text": "Кнопка 1",
              "payload": "action_1"
            },
            {
              "type": "callback",
              "text": "Кнопка 2",
              "payload": "action_2"
            }
          ],
          [
            {
              "type": "link",
              "text": "Открыть сайт",
              "url": "https://example.com"
            }
          ]
        ]
      }
    }
  ],
  "notify": true
}
```

### Сообщение с фото

```json
{
  "text": "Вот фото:",
  "attachments": [
    {
      "type": "photo",
      "payload": {
        "url": "https://example.com/photo.jpg"
      }
    }
  ],
  "notify": true
}
```

### Сообщение с видео

```json
{
  "text": "Вот видео:",
  "attachments": [
    {
      "type": "video",
      "payload": {
        "token": "_3Rarhcf1PtlMXy8jpgie8Ai_KARnVFYNQTtmIRWNh4"
      }
    }
  ],
  "notify": true
}
```

## Важные замечания

1. **Удаление вложений**: Если в поле `attachments` передан пустой список `[]`, все вложения будут удалены. Если передано `null`, вложения не изменяются.

2. **Форматирование**: Для использования форматирования установите поле `format` в `"markdown"` или `"html"`. Подробнее см. [Примеры форматирования](../04_examples/formatting_examples.md).

3. **Размер текста**: Максимальный размер текста сообщения - 4000 символов.

4. **Уведомления**: По умолчанию участники чата получают уведомления. Установите `notify: false`, чтобы отключить уведомления.

## Использование

Модель `NewMessageBody` используется в следующих эндпоинтах:

- `POST /messages` - создание нового сообщения
- `PUT /messages` - редактирование существующего сообщения
- `POST /answers` - ответ на callback (в поле `message`)

## См. также

- [Message](../03_data_models/Message.md) - модель сообщения (результат)
- [Отправка сообщений](../02_endpoints/messages.md#отправка-сообщения)
- [Редактирование сообщений](../02_endpoints/messages.md#редактирование-сообщения)
- [Примеры клавиатур](../04_examples/keyboard_examples.md)
- [Примеры форматирования](../04_examples/formatting_examples.md)




