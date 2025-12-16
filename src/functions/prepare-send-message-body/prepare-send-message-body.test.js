// Test cases for prepare-send-message-body function
// Function returns body object with all processed fields

// Test 1: Basic message with text only
const test1 = prepareSendMessageBody({
  text: "Hello",
  chat_id: "123"
});
console.log("Test 1 (basic message):", JSON.stringify(test1, null, 2));
// Expected: { text: "Hello" }

// Test 2: With parse mode
const test2 = prepareSendMessageBody({
  text: "Hello",
  parse_mode: "markdown"
});
console.log("Test 2 (with parse_mode):", JSON.stringify(test2, null, 2));
// Expected: { text: "Hello", format: "markdown" }

// Test 3: With disable notifications (Yes -> false)
const test3 = prepareSendMessageBody({
  text: "Hello",
  disable_notifications: "true"
});
console.log("Test 3 (disable_notifications = true):", JSON.stringify(test3, null, 2));
// Expected: { text: "Hello", notify: false }

// Test 4: With disable notifications (No -> true)
const test4 = prepareSendMessageBody({
  text: "Hello",
  disable_notifications: "false"
});
console.log("Test 4 (disable_notifications = false):", JSON.stringify(test4, null, 2));
// Expected: { text: "Hello", notify: true }

// Test 5: With original message ID
const test5 = prepareSendMessageBody({
  text: "Reply",
  original_message_id: "msg_123"
});
console.log("Test 5 (with original_message_id):", JSON.stringify(test5, null, 2));
// Expected: { text: "Reply", link: { message_id: "msg_123" } }

// Test 6: With reply markup (inline_keyboard) as JSON string
const test6 = prepareSendMessageBody({
  text: "Hello",
  reply_markup: JSON.stringify({
    inline_keyboard: [[
      { type: "callback", text: "Button", payload: "action" }
    ]]
  })
});
console.log("Test 6 (inline_keyboard string):", JSON.stringify(test6, null, 2));
// Expected: { text: "Hello", attachments: [{ type: 'inline_keyboard', payload: { buttons: [[{ type: 'callback', text: 'Button', payload: 'action' }]] } }] }

// Test 7: With keyboard format (should convert to inline_keyboard)
const test7 = prepareSendMessageBody({
  text: "Hello",
  reply_markup: JSON.stringify({
    keyboard: [["Yes", "No"], ["Maybe"]]
  })
});
console.log("Test 7 (keyboard format):", JSON.stringify(test7, null, 2));
// Expected: { text: "Hello", attachments: [{ type: 'inline_keyboard', payload: { buttons: [[{ type: 'message', text: 'Yes' }, { type: 'message', text: 'No' }], [{ type: 'message', text: 'Maybe' }]] } }] }

// Test 8: Full example with all fields
const test8 = prepareSendMessageBody({
  text: "**Test** message",
  parse_mode: "markdown",
  disable_notifications: "true",
  original_message_id: "msg_123",
  reply_markup: JSON.stringify({
    inline_keyboard: [[
      { type: "link", text: "Open site", url: "https://example.com" }
    ]]
  })
});
console.log("Test 8 (full example):", JSON.stringify(test8, null, 2));
// Expected: { text: "**Test** message", format: "markdown", notify: false, link: { message_id: "msg_123" }, attachments: [{ type: 'inline_keyboard', payload: { buttons: [[{ type: 'link', text: 'Open site', url: 'https://example.com' }]] } }] }
