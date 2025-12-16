# Message Sender для MAX API

Модуль для отправки сообщений через MAX Platform API.

## Установка

1. Создайте виртуальное окружение (рекомендуется):

```bash
python -m venv venv
venv\Scripts\activate  # Windows
# или
source venv/bin/activate  # Linux/Mac
```

2. Установите зависимости:

```bash
pip install -r requirements.txt
```

## Настройка

Создайте файл `.env` в корне проекта или установите переменную окружения:

```bash
# Windows PowerShell
$env:MAX_API_TOKEN = "your_token_here"

# Windows CMD
set MAX_API_TOKEN=your_token_here

# Linux/Mac
export MAX_API_TOKEN=your_token_here
```

Или передайте токен напрямую при создании объекта:

```python
sender = MessageSender(token="your_token_here")
```

**Важно**: Токен можно получить в разделе: Чат-бот и мини-приложение → Настроить

## Использование

### Простое текстовое сообщение

```python
from message_sender import MessageSender

sender = MessageSender()

# Отправить пользователю
response = sender.send_text_message(
    text="Привет!",
    user_id=123456
)

# Отправить в чат
response = sender.send_text_message(
    text="Сообщение в чат",
    chat_id=789012
)
```

### Сообщение с форматированием

```python
# Markdown
response = sender.send_text_message(
    text="Это **жирный** текст и *курсив*",
    user_id=123456,
    format="markdown"
)

# HTML
response = sender.send_text_message(
    text="Это <b>жирный</b> текст",
    user_id=123456,
    format="html"
)
```

### Сообщение с клавиатурой

```python
from message_sender import MessageSender, create_callback_button, create_link_button

sender = MessageSender()

buttons = [
    [
        create_callback_button("Кнопка 1", "action_1"),
        create_callback_button("Кнопка 2", "action_2")
    ],
    [
        create_link_button("Открыть сайт", "https://example.com")
    ]
]

response = sender.send_message_with_keyboard(
    text="Выберите действие:",
    buttons=buttons,
    user_id=123456
)
```

### Сообщение с фото

```python
response = sender.send_photo(
    text="Вот фото:",
    photo_url="https://example.com/photo.jpg",
    user_id=123456
)
```

### Сообщение с видео

```python
# video_token получается после загрузки видео через /uploads
response = sender.send_video(
    text="Вот видео:",
    video_token="video_token_here",
    user_id=123456
)
```

### Редактирование сообщения

```python
response = sender.edit_message(
    message_id="msg_123",
    text="Новый текст сообщения"
)
```

### Удаление сообщения

```python
response = sender.delete_message(message_id="msg_123")
```

## Ограничения

- Максимальная длина текста: 4000 символов
- Rate Limit: 30 запросов в секунду
- Inline клавиатура: до 210 кнопок, 30 рядов, до 7 кнопок в ряду
- Размер файла: до 4 ГБ

## API документация

Полная документация API находится в папке `knowledge_base/`:
- [Отправка сообщений](../knowledge_base/02_endpoints/messages.md)
- [Примеры клавиатур](../knowledge_base/04_examples/keyboard_examples.md)
- [Примеры форматирования](../knowledge_base/04_examples/formatting_examples.md)
