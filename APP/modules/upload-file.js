/**
 * Модуль: Загрузка файла
 * 
 * POST /uploads
 * 
 * Получает URL для загрузки файла и возвращает токен вложения.
 */

module.exports = {
  name: 'upload_file',
  label: 'Upload File',
  description: 'Загрузить файл и получить токен вложения',
  type: 'action',
  connection: 'max-api',
  
  parameters: [
    {
      name: 'file',
      type: 'file',
      required: true,
      label: 'File',
      helpText: 'Файл для загрузки (до 4 ГБ)'
    }
  ],
  
  async execute($) {
    const { file } = $.parameters;
    
    // Шаг 1: Получить URL для загрузки
    const uploadResponse = await $.http.post({
      url: 'https://platform-api.max.ru/uploads',
      headers: {
        'Authorization': $.auth.data.token,
        'Content-Type': 'application/json'
      },
      data: {
        filename: file.name || 'file',
        size: file.size
      }
    });
    
    const { upload_url, attachment_token } = uploadResponse.data;
    
    // Шаг 2: Загрузить файл на полученный URL
    const formData = new FormData();
    formData.append('file', file.data, file.name);
    
    await $.http.put({
      url: upload_url,
      data: formData,
      headers: {
        'Content-Type': 'multipart/form-data'
      }
    });
    
    // Возвращаем токен вложения
    // ВАЖНО: После загрузки нужно сделать паузу перед использованием токена
    return {
      data: [{
        attachment_token: attachment_token,
        upload_url: upload_url,
        message: 'Файл загружен. Используйте attachment_token в модуле Send Message. Рекомендуется сделать паузу перед отправкой сообщения.'
      }]
    };
  }
};
