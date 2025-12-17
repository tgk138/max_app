# Примеры клавиатур

## Описание

Клавиатура позволяет отправлять боту запросы кнопками, а не сообщениями. В MAX поддерживается inline-клавиатура, которая размещается под сообщением бота.

## Ограничения

- До **210 кнопок** всего
- До **30 рядов**
- До **7 кнопок** в каждом ряду
- До **3 кнопок** в ряду для типов: `link`, `open_app`, `request_geo_location`, `request_contact`
- Максимальный размер ссылки в кнопке `link`: **2048 символов**

## Особенности отображения

- Текст на кнопке выравнивается по центру и обрезается, если выходит за её границы
- Кнопки в одной строке всегда одинаковой ширины
- Ширина каждого ряда кнопок равна ширине клавиатуры
- Высота у всех кнопок по умолчанию одинаковая

## Типы кнопок

### callback

Сервер MAX отправляет событие с типом `message_callback` (через Webhook или Long polling).

```json
{
  "type": "callback",
  "text": "Нажмите меня",
  "payload": "button1_pressed"
}
```

**Использование**: Для интерактивных действий, которые обрабатываются ботом.

### link

Позволяет открыть ссылку в новой вкладке.

```json
{
  "type": "link",
  "text": "Открыть сайт",
  "url": "https://example.com"
}
```

**Ограничение**: Максимальный размер ссылки - 2048 символов.

### request_contact

Запрашивает у пользователя его контакт и номер телефона.

```json
{
  "type": "request_contact",
  "text": "Поделиться контактом"
}
```

### request_geo_location

Запрашивает у пользователя его местоположение.

```json
{
  "type": "request_geo_location",
  "text": "Поделиться местоположением"
}
```

### open_app

Открывает мини-приложение.

```json
{
  "type": "open_app",
  "text": "Открыть приложение"
}
```

### message

Отправляет боту текстовое сообщение.

```json
{
  "type": "message",
  "text": "Отправить сообщение"
}
```

## Примеры

### Простая клавиатура с одной кнопкой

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
              "text": "Нажмите меня",
              "payload": "button_pressed"
            }
          ]
        ]
      }
    }
  ]
}
```

### Клавиатура с несколькими кнопками в ряду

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
            },
            {
              "type": "callback",
              "text": "Кнопка 3",
              "payload": "action_3"
            }
          ]
        ]
      }
    }
  ]
}
```

### Клавиатура с несколькими рядами

```json
{
  "text": "Меню:",
  "attachments": [
    {
      "type": "inline_keyboard",
      "payload": {
        "buttons": [
          [
            {
              "type": "callback",
              "text": "Опция 1",
              "payload": "option_1"
            },
            {
              "type": "callback",
              "text": "Опция 2",
              "payload": "option_2"
            }
          ],
          [
            {
              "type": "callback",
              "text": "Опция 3",
              "payload": "option_3"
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
  ]
}
```

### Клавиатура с кнопкой-ссылкой

```json
{
  "text": "Посетите наш сайт:",
  "attachments": [
    {
      "type": "inline_keyboard",
      "payload": {
        "buttons": [
          [
            {
              "type": "link",
              "text": "Откройте сайт",
              "url": "https://example.com"
            }
          ]
        ]
      }
    }
  ]
}
```

### Клавиатура с запросом контакта

```json
{
  "text": "Поделитесь своим контактом:",
  "attachments": [
    {
      "type": "inline_keyboard",
      "payload": {
        "buttons": [
          [
            {
              "type": "request_contact",
              "text": "Поделиться контактом"
            }
          ]
        ]
      }
    }
  ]
}
```

### Клавиатура с запросом местоположения

```json
{
  "text": "Поделитесь своим местоположением:",
  "attachments": [
    {
      "type": "inline_keyboard",
      "payload": {
        "buttons": [
          [
            {
              "type": "request_geo_location",
              "text": "Поделиться местоположением"
            }
          ]
        ]
      }
    }
  ]
}
```

### Комплексная клавиатура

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
              "text": "Действие 1",
              "payload": "action_1"
            },
            {
              "type": "callback",
              "text": "Действие 2",
              "payload": "action_2"
            }
          ],
          [
            {
              "type": "link",
              "text": "Открыть сайт",
              "url": "https://example.com"
            },
            {
              "type": "open_app",
              "text": "Открыть приложение"
            }
          ],
          [
            {
              "type": "request_contact",
              "text": "Поделиться контактом"
            }
          ]
        ]
      }
    }
  ]
}
```

## Обработка callback

Когда пользователь нажимает на кнопку типа `callback`, вы получаете обновление типа `message_callback`:

```json
{
  "update_type": "message_callback",
  "callback": {
    "callback_id": "123",
    "payload": "button_pressed",
    "user": {
      "user_id": 456
    }
  }
}
```

Затем отправьте ответ через `POST /answers`:

```bash
curl -X POST "https://platform-api.max.ru/answers?callback_id=123" \
  -H "Authorization: {access_token}" \
  -H "Content-Type: application/json" \
  -d '{
    "message": {
      "text": "Кнопка нажата!"
    }
  }'
```

## См. также

- [Отправка сообщений](../02_endpoints/messages.md#отправка-сообщения)
- [Ответ на callback](../02_endpoints/answers.md)
- [Получение обновлений](../02_endpoints/subscriptions.md)
- [NewMessageBody](../03_data_models/NewMessageBody.md)
- [Update](../03_data_models/Update.md)




