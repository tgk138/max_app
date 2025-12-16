/**
 * Модуль: Ответ на callback
 * 
 * POST /answers
 * 
 * Отправляет ответ на callback от кнопки.
 */

module.exports = {
  name: 'answer_callback',
  label: 'Answer Callback',
  description: 'Отправить ответ на callback от кнопки',
  type: 'action',
  connection: 'max-api',
  
  parameters: [
    {
      name: 'callback_id',
      type: 'text',
      required: true,
      label: 'Callback ID',
      helpText: 'ID callback из обновления message_callback'
    },
    {
      name: 'text',
      type: 'text',
      required: false,
      label: 'Text',
      helpText: 'Текст ответа (опционально)'
    },
    {
      name: 'show_alert',
      type: 'boolean',
      required: false,
      label: 'Show Alert',
      default: false,
      helpText: 'Показать alert вместо уведомления'
    },
    {
      name: 'url',
      type: 'text',
      required: false,
      label: 'URL',
      helpText: 'URL для открытия (опционально)'
    }
  ],
  
  async execute($) {
    const { callback_id, text, show_alert, url } = $.parameters;
    
    const body = {
      callback_id: callback_id
    };
    
    if (text) body.text = text;
    if (show_alert !== undefined) body.show_alert = show_alert;
    if (url) body.url = url;
    
    const response = await $.http.post({
      url: 'https://platform-api.max.ru/answers',
      headers: {
        'Authorization': $.auth.data.token,
        'Content-Type': 'application/json'
      },
      data: body
    });
    
    return {
      data: [response.data]
    };
  }
};
