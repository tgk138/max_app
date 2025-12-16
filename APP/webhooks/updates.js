/**
 * Webhook: Получение обновлений от MAX Platform
 * 
 * Instant Trigger для получения обновлений через webhook
 * 
 * Типы обновлений:
 * - message_created - создано новое сообщение
 * - message_callback - пользователь нажал на кнопку
 * - bot_started - бот был запущен пользователем
 */

module.exports = {
  name: 'watch_updates',
  label: 'Watch Updates',
  description: 'Получать обновления от MAX Platform (webhook)',
  type: 'instant_trigger',
  connection: 'max-api',
  
  webhook: {
    name: 'max_updates',
    label: 'MAX Updates Webhook',
    type: 'webhook',
    connection: 'max-api',
    
    // Верификация webhook (если требуется)
    verification: {
      condition: '{{if(body.update_type, true, false)}}',
      respond: {
        status: 200,
        type: 'json',
        body: {
          ok: true
        }
      }
    }
  },
  
  parameters: [
    {
      name: 'update_types',
      type: 'multiselect',
      required: false,
      label: 'Update Types',
      options: {
        choices: [
          { value: 'message_created', label: 'Message Created' },
          { value: 'message_callback', label: 'Message Callback' },
          { value: 'bot_started', label: 'Bot Started' }
        ]
      },
      helpText: 'Типы обновлений для получения. Если не указано, будут получаться все типы.'
    }
  ],
  
  // Функция attach - регистрация webhook в MAX Platform
  async attach($) {
    const webhookUrl = $.webhookUrl;
    const { update_types } = $.parameters;
    
    // Регистрируем webhook в MAX Platform
    const response = await $.http.post({
      url: 'https://platform-api.max.ru/subscriptions',
      headers: {
        'Authorization': $.auth.data.token,
        'Content-Type': 'application/json'
      },
      data: {
        url: webhookUrl,
        update_types: update_types || ['message_created', 'message_callback', 'bot_started']
      }
    });
    
    // Сохраняем subscription_id для последующего удаления
    return {
      subscription_id: response.data.subscription_id || response.data.id
    };
  },
  
  // Функция detach - отписка от webhook
  async detach($) {
    const subscriptionId = $.webhookData.subscription_id;
    
    if (subscriptionId) {
      await $.http.delete({
        url: `https://platform-api.max.ru/subscriptions/${subscriptionId}`,
        headers: {
          'Authorization': $.auth.data.token
        }
      });
    }
  },
  
  // Обработка входящего webhook
  async execute($) {
    const update = $.request.body;
    
    // Валидация типа обновления (если указаны фильтры)
    const { update_types } = $.parameters;
    if (update_types && update_types.length > 0) {
      if (!update_types.includes(update.update_type)) {
        return {
          data: []
        };
      }
    }
    
    // Возвращаем обновление как bundle
    return {
      data: [update]
    };
  }
};
