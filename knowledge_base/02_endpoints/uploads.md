# Загрузка файлов

## POST /uploads

Возвращает URL для последующей загрузки файла.

## URL

```
POST https://platform-api.max.ru/uploads
```

## Типы загрузки

Поддерживаются два типа загрузки:

### Multipart upload

Более простой, но менее надёжный способ. В этом случае используется заголовок `Content-Type: multipart/form-data`.

**Ограничения:**
- Максимальный размер файла: 4 ГБ
- Можно загружать только один файл за раз
- Невозможно перезапустить загрузку, если она была остановлена

### Resumable upload

Более надёжный способ, если заголовок `Content-Type` не равен `multipart/form-data`. Этот способ позволяет загружать файл частями и возобновить загрузку с последней успешно загруженной части в случае ошибок.

## Параметры запроса (query)

| Параметр | Тип | Обязательный | Описание |
|----------|-----|--------------|----------|
| `type` | `enum UploadType` | Да | Тип загружаемого файла. Возможные значения: `"image"`, `"video"`, `"audio"`, `"file"` |

## Пример получения ссылки для загрузки

```bash
curl -X POST "https://platform-api.max.ru/uploads?type=file" \
  -H "Authorization: {access_token}"
```

## Формат ответа

### Для image и file

```json
{
  "url": "https://upload.example.com/upload.do?sig=...&expires=..."
}
```

### Для video и audio

```json
{
  "url": "https://vu.mycdn.me/upload.do?sig=...&expires=...",
  "token": "_3Rarhcf1PtlMXy8jpgie8Ai_KARnVFYNQTtmIRWNh4"
}
```

**ВАЖНО**: Для видео и аудио вместе с `url` в ответе приходит `token`, который нужно использовать в сообщении (когда формируете body с attachments) в `POST /messages`.

## Пример загрузки файла по полученному URL

### Multipart upload

```bash
curl -X POST "%UPLOAD_URL%" \
  -H "Authorization: {access_token}" \
  -F "data=@example.mp4"
```

Или:

```bash
curl -i -X POST \
  -H "Content-Type: multipart/form-data" \
  -F "data=@movie.pdf" "%UPLOAD_URL%"
```

Где `%UPLOAD_URL%` — это URL из результата метода в примере cURL запроса.

## Особенности загрузки видео и аудио

### Процесс загрузки

1. **Получите URL для загрузки** (POST /uploads с type = video или type = audio)
   ```bash
   curl -X POST "https://platform-api.max.ru/uploads?type=video" \
     -H "Authorization: {access_token}"
   ```
   
   Ответ:
   ```json
   {
     "url": "https://vu.mycdn.me/upload.do…"
   }
   ```

2. **Загрузите видео по URL**
   ```bash
   curl -X POST \
     -H "Content-Type: multipart/form-data" \
     -F "data=@movie.mp4" \
     "https://vu.mycdn.me/upload.do?sig={signature}&expires={timestamp}"
   ```
   
   Ответ:
   ```json
   {
     "token": "_3Rarhcf1PtlMXy8jpgie8Ai_KARnVFYNQTtmIRWNh4"
   }
   ```

3. **Отправьте сообщение с вложением**
   ```json
   {
     "text": "Message with video",
     "attachments": [
       {
         "type": "video",
         "payload": {
           "token": "_3Rarhcf1PtlMXy8jpgie8Ai_KARnVFYNQTtmIRWNh4"
         }
       }
     ]
   }
   ```

**ВАЖНО**: Механика отличается от `type = image | file`, где token возвращается в ответе на загрузку изображения или файла.

## Прикрепление медиа

Медиафайлы прикрепляются к сообщениям поэтапно:

1. Получите URL для загрузки медиафайлов
2. Загрузите файл по полученному URL
3. После успешной загрузки получите JSON-объект в ответе. Используйте этот объект для создания вложения. Структура вложения:
   - `type`: тип медиа (например, "video")
   - `payload`: JSON-объект, который вы получили

## Обработка файлов

После успешной загрузки сервер обрабатывает файл. Файлы от нескольких мегабайт обрабатываются дольше.

### Ошибка attachment.not.ready

Если отправить сообщение с вложением сразу после загрузки, может возникнуть ошибка:

```json
{
  "code": "attachment.not.ready",
  "message": "Key: errors.process.attachment.file.not.processed"
}
```

### Как избежать ошибки

1. После загрузки файла сделайте паузу перед отправкой сообщения
2. Если отправка не удалась, повторите попытку через некоторое время. Увеличивайте интервал с каждой попыткой
3. Загружайте часто используемые файлы заранее и переиспользуйте токен

## Авторизация

Токен передается через заголовок `Authorization: <token>`.

**ВАЖНО**: Передача токена через query-параметры больше не поддерживается.

## См. также

- [Примеры загрузки файлов](../04_examples/file_upload_examples.md)
- [Отправка сообщений с вложениями](messages.md#отправка-сообщения)
- [01_api_overview.md](../01_api_overview.md) - Общая информация об API
- [KB_RULES.md](../KB_RULES.md) - Правила использования базы знаний




