# Примеры загрузки файлов

## Описание

Этот файл содержит примеры загрузки различных типов файлов через API MAX.

## Процесс загрузки

Медиафайлы прикрепляются к сообщениям поэтапно:

1. Получите URL для загрузки медиафайлов
2. Загрузите файл по полученному URL
3. После успешной загрузки получите JSON-объект в ответе
4. Используйте этот объект для создания вложения в сообщении

## Типы загрузки

### Multipart upload

Более простой, но менее надёжный способ. Используется заголовок `Content-Type: multipart/form-data`.

**Ограничения:**
- Максимальный размер файла: 4 ГБ
- Можно загружать только один файл за раз
- Невозможно перезапустить загрузку, если она была остановлена

### Resumable upload

Более надёжный способ. Позволяет загружать файл частями и возобновить загрузку с последней успешно загруженной части в случае ошибок.

## Загрузка изображения

### Шаг 1: Получение URL для загрузки

```bash
curl -X POST "https://platform-api.max.ru/uploads?type=image" \
  -H "Authorization: {access_token}"
```

Ответ:
```json
{
  "url": "https://upload.example.com/upload.do?sig=...&expires=..."
}
```

### Шаг 2: Загрузка файла

```bash
curl -X POST "https://upload.example.com/upload.do?sig=...&expires=..." \
  -H "Authorization: {access_token}" \
  -F "data=@photo.jpg"
```

Ответ:
```json
{
  "token": "image_token_123"
}
```

### Шаг 3: Отправка сообщения с изображением

```bash
curl -X POST "https://platform-api.max.ru/messages?user_id=123" \
  -H "Authorization: {access_token}" \
  -H "Content-Type: application/json" \
  -d '{
    "text": "Вот фото:",
    "attachments": [
      {
        "type": "photo",
        "payload": {
          "token": "image_token_123"
        }
      }
    ]
  }'
```

## Загрузка файла

### Шаг 1: Получение URL для загрузки

```bash
curl -X POST "https://platform-api.max.ru/uploads?type=file" \
  -H "Authorization: {access_token}"
```

Ответ:
```json
{
  "url": "https://upload.example.com/upload.do?sig=...&expires=..."
}
```

### Шаг 2: Загрузка файла

```bash
curl -X POST "https://upload.example.com/upload.do?sig=...&expires=..." \
  -H "Authorization: {access_token}" \
  -F "data=@document.pdf"
```

Ответ:
```json
{
  "token": "file_token_123"
}
```

### Шаг 3: Отправка сообщения с файлом

```bash
curl -X POST "https://platform-api.max.ru/messages?user_id=123" \
  -H "Authorization: {access_token}" \
  -H "Content-Type: application/json" \
  -d '{
    "text": "Вот документ:",
    "attachments": [
      {
        "type": "file",
        "payload": {
          "token": "file_token_123"
        }
      }
    ]
  }'
```

## Загрузка видео

**ВАЖНО**: Для видео и аудио процесс отличается от изображений и файлов.

### Шаг 1: Получение URL для загрузки

```bash
curl -X POST "https://platform-api.max.ru/uploads?type=video" \
  -H "Authorization: {access_token}"
```

Ответ:
```json
{
  "url": "https://vu.mycdn.me/upload.do?sig=...&expires=...",
  "token": "_3Rarhcf1PtlMXy8jpgie8Ai_KARnVFYNQTtmIRWNh4"
}
```

**Примечание**: Для видео `token` приходит сразу в ответе на запрос URL!

### Шаг 2: Загрузка видео

```bash
curl -X POST "https://vu.mycdn.me/upload.do?sig=...&expires=..." \
  -H "Content-Type: multipart/form-data" \
  -F "data=@movie.mp4"
```

Ответ:
```json
{
  "token": "_3Rarhcf1PtlMXy8jpgie8Ai_KARnVFYNQTtmIRWNh4"
}
```

### Шаг 3: Отправка сообщения с видео

```bash
curl -X POST "https://platform-api.max.ru/messages?user_id=123" \
  -H "Authorization: {access_token}" \
  -H "Content-Type: application/json" \
  -d '{
    "text": "Вот видео:",
    "attachments": [
      {
        "type": "video",
        "payload": {
          "token": "_3Rarhcf1PtlMXy8jpgie8Ai_KARnVFYNQTtmIRWNh4"
        }
      }
    ]
  }'
```

## Загрузка аудио

Процесс аналогичен загрузке видео.

### Шаг 1: Получение URL для загрузки

```bash
curl -X POST "https://platform-api.max.ru/uploads?type=audio" \
  -H "Authorization: {access_token}"
```

Ответ:
```json
{
  "url": "https://vu.mycdn.me/upload.do?sig=...&expires=...",
  "token": "audio_token_123"
}
```

### Шаг 2: Загрузка аудио

```bash
curl -X POST "https://vu.mycdn.me/upload.do?sig=...&expires=..." \
  -H "Content-Type: multipart/form-data" \
  -F "data=@audio.mp3"
```

Ответ:
```json
{
  "token": "audio_token_123"
}
```

### Шаг 3: Отправка сообщения с аудио

```bash
curl -X POST "https://platform-api.max.ru/messages?user_id=123" \
  -H "Authorization: {access_token}" \
  -H "Content-Type: application/json" \
  -d '{
    "text": "Вот аудио:",
    "attachments": [
      {
        "type": "audio",
        "payload": {
          "token": "audio_token_123"
        }
      }
    ]
  }'
```

## Обработка ошибок

### Ошибка attachment.not.ready

После успешной загрузки сервер обрабатывает файл. Файлы от нескольких мегабайт обрабатываются дольше.

Если отправить сообщение с вложением сразу после загрузки, может возникнуть ошибка:

```json
{
  "code": "attachment.not.ready",
  "message": "Key: errors.process.attachment.file.not.processed"
}
```

### Решения

1. **Сделайте паузу после загрузки** перед отправкой сообщения
2. **Повторите попытку** через некоторое время, если отправка не удалась. Увеличивайте интервал с каждой попыткой
3. **Переиспользуйте токены** для часто используемых файлов (загружайте их заранее)

### Пример обработки ошибки

```python
import time
import requests

def send_message_with_attachment(token, user_id, attachment_token, max_retries=3):
    for attempt in range(max_retries):
        # Пауза перед отправкой (увеличивается с каждой попыткой)
        if attempt > 0:
            time.sleep(2 ** attempt)  # 2, 4, 8 секунд
        
        response = requests.post(
            "https://platform-api.max.ru/messages",
            params={"user_id": user_id},
            headers={"Authorization": token},
            json={
                "text": "Вот файл:",
                "attachments": [{
                    "type": "file",
                    "payload": {"token": attachment_token}
                }]
            }
        )
        
        if response.status_code == 200:
            return response.json()
        
        error = response.json()
        if error.get("code") != "attachment.not.ready":
            raise Exception(f"Ошибка: {error}")
    
    raise Exception("Не удалось отправить сообщение после нескольких попыток")
```

## Получение информации о видео

После загрузки видео можно получить дополнительную информацию:

```bash
curl -X GET "https://platform-api.max.ru/videos/_3Rarhcf1PtlMXy8jpgie8Ai_KARnVFYNQTtmIRWNh4" \
  -H "Authorization: {access_token}"
```

Ответ:
```json
{
  "token": "_3Rarhcf1PtlMXy8jpgie8Ai_KARnVFYNQTtmIRWNh4",
  "urls": {
    "download": "https://example.com/video.mp4",
    "stream": "https://example.com/video.m3u8"
  },
  "thumbnail": {
    "url": "https://example.com/thumbnail.jpg"
  },
  "width": 1920,
  "height": 1080,
  "duration": 120
}
```

## См. также

- [Загрузка файлов](../02_endpoints/uploads.md)
- [Информация о видео](../02_endpoints/videos.md)
- [Отправка сообщений](../02_endpoints/messages.md#отправка-сообщения)
- [01_api_overview.md](../01_api_overview.md) - Общая информация об API




