/**
 * Модуль: Редактирование сообщения
 * 
 * PUT /messages
 * 
 * Редактирует существующее сообщение.
 */

module.exports = {
  name: 'edit_message',
  label: 'Edit Message',
  description: 'Редактировать существующее сообщение',
  type: 'action',
  connection: 'max-api',
  
  parameters: [
    {
      name: 'message_id',
      type: 'number',
      required: true,
      label: 'Message ID',
      helpText: 'ID сообщения для редактирования'
    },
    {
      name: 'text',
      type: 'text',
      required: true,
      label: 'New Text',
      helpText: 'Новый текст сообщения (до 4000 символов)'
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
      name: 'keyboard',
      type: 'collection',
      required: false,
      label: 'Keyboard',
      helpText: 'Новая inline клавиатура',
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
                  { value: 'open_app', label: 'Open App' }
                ]
              }
            },
            {
              name: 'value',
              type: 'text',
              required: false,
              label: 'Value'
            }
          ]
        }
      ]
    }
  ],
  
  async execute($) {
    const { message_id, text, format, keyboard } = $.parameters;
    
    const body = {
      message_id: message_id,
      text: text
    };
    
    if (format) body.format = format;
    if (keyboard) body.keyboard = keyboard;
    
    const response = await $.http.put({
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
