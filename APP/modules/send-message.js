/**
 * Модуль: Отправка сообщения
 * 
 * POST /messages
 * 
 * Отправляет новое сообщение пользователю или в чат.
 */

module.exports = {
  name: 'send_message',
  label: 'Send Message',
  description: 'Отправить сообщение пользователю или в чат',
  type: 'action',
  connection: 'max-api',
  
  parameters: [
    {
      name: 'text',
      type: 'text',
      required: true,
      label: 'Text',
      helpText: 'Текст сообщения (до 4000 символов)'
    },
    {
      name: 'user_id',
      type: 'number',
      required: false,
      label: 'User ID',
      helpText: 'ID пользователя для отправки сообщения'
    },
    {
      name: 'chat_id',
      type: 'number',
      required: false,
      label: 'Chat ID',
      helpText: 'ID чата для отправки сообщения'
    },
    {
      name: 'format',
      type: 'select',
      required: false,
      label: 'Format',
      options: {
        choices: [
          { value: 'plain', label: 'Plain text' },
          { value: 'markdown', label: 'Markdown' },
          { value: 'html', label: 'HTML' }
        ]
      },
      helpText: 'Формат текста сообщения'
    },
    {
      name: 'reply_to_message_id',
      type: 'number',
      required: false,
      label: 'Reply To Message ID',
      helpText: 'ID сообщения, на которое отвечаем'
    },
    {
      name: 'keyboard',
      type: 'collection',
      required: false,
      label: 'Keyboard',
      helpText: 'Inline клавиатура (до 210 кнопок, 30 рядов)',
      fields: [
        {
          name: 'buttons',
          type: 'collection',
          required: true,
          label: 'Buttons',
          fields: [
            {
              name: 'text',
              type: 'text',
              required: true,
              label: 'Button Text'
            },
            {
              name: 'type',
              type: 'select',
              required: true,
              label: 'Button Type',
              options: {
                choices: [
                  { value: 'callback', label: 'Callback' },
                  { value: 'link', label: 'Link' },
                  { value: 'open_app', label: 'Open App' },
                  { value: 'request_geo_location', label: 'Request Geo Location' },
                  { value: 'request_contact', label: 'Request Contact' }
                ]
              }
            },
            {
              name: 'value',
              type: 'text',
              required: false,
              label: 'Value',
              helpText: 'Значение для callback или URL для link'
            }
          ]
        }
      ]
    },
    {
      name: 'attachment_token',
      type: 'text',
      required: false,
      label: 'Attachment Token',
      helpText: 'Токен вложения (полученный через upload)'
    }
  ],
  
  async execute($) {
    const { text, user_id, chat_id, format, reply_to_message_id, keyboard, attachment_token } = $.parameters;
    
    // Валидация: должен быть указан либо user_id, либо chat_id
    if (!user_id && !chat_id) {
      throw new Error('Необходимо указать либо User ID, либо Chat ID');
    }
    
    const body = {
      text: text
    };
    
    if (user_id) body.user_id = user_id;
    if (chat_id) body.chat_id = chat_id;
    if (format) body.format = format;
    if (reply_to_message_id) body.reply_to_message_id = reply_to_message_id;
    if (keyboard) body.keyboard = keyboard;
    if (attachment_token) body.attachment_token = attachment_token;
    
    const response = await $.http.post({
      url: 'https://platform-api.max.ru/messages',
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
