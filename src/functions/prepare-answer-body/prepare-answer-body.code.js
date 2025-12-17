function prepareAnswerBody(parameters) {
  const body = {};
  
  // Message object (optional) - can update the message
  if (parameters && (parameters.message_text || parameters.message_parse_mode || parameters.message_reply_markup)) {
    body.message = {};
    
    // Text
    if (parameters.message_text && parameters.message_text !== '') {
      body.message.text = parameters.message_text;
    }
    
    // Parse Mode -> format
    if (parameters.message_parse_mode && parameters.message_parse_mode !== '') {
      body.message.format = parameters.message_parse_mode;
    }
    
    // Disable Notifications -> notify (inverted)
    if (parameters.message_disable_notifications !== undefined && parameters.message_disable_notifications !== '') {
      body.message.notify = parameters.message_disable_notifications === 'true' ? false : true;
    }
    
    // Reply Markup -> attachments (inline_keyboard)
    if (parameters.message_reply_markup && parameters.message_reply_markup !== '') {
      try {
        const replyMarkup = typeof parameters.message_reply_markup === 'string' 
          ? JSON.parse(parameters.message_reply_markup) 
          : parameters.message_reply_markup;
        
        // Handle inline_keyboard format
        if (replyMarkup && replyMarkup.inline_keyboard && Array.isArray(replyMarkup.inline_keyboard)) {
          body.message.attachments = [{
            type: 'inline_keyboard',
            payload: {
              buttons: replyMarkup.inline_keyboard
            }
          }];
        }
        // Handle keyboard format
        else if (replyMarkup && replyMarkup.keyboard && Array.isArray(replyMarkup.keyboard)) {
          const buttons = replyMarkup.keyboard.map(row => {
            if (Array.isArray(row)) {
              return row.map(button => {
                if (typeof button === 'string') {
                  return {
                    type: 'message',
                    text: button
                  };
                }
                return button;
              });
            }
            return row;
          });
          
          body.message.attachments = [{
            type: 'inline_keyboard',
            payload: {
              buttons: buttons
            }
          }];
        }
      } catch (e) {
        console.error('Failed to parse message_reply_markup:', e);
      }
    }
  }
  
  // Notification (optional) - one-time notification
  if (parameters && parameters.notification && parameters.notification !== '') {
    body.notification = parameters.notification;
  }
  
  return body;
}
