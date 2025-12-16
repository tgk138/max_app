// Test cases for prepare-send-photo-body function
// Function returns body object with all processed fields

// Test 1: Basic photo with URL
const test1 = prepareSendPhotoBody({
  send_by: "url",
  file_url: "https://example.com/photo.jpg",
  caption: "Test photo"
});
console.log("Test 1 (photo with URL):", JSON.stringify(test1, null, 2));
// Expected: { text: "Test photo", attachments: [{ type: "photo", payload: { url: "https://example.com/photo.jpg" } }] }

// Test 2: Photo with token
const test2 = prepareSendPhotoBody({
  send_by: "file_id",
  file_token: "token123",
  caption: "Photo with token"
});
console.log("Test 2 (photo with token):", JSON.stringify(test2, null, 2));
// Expected: { text: "Photo with token", attachments: [{ type: "photo", payload: { token: "token123" } }] }

// Test 3: Photo with parse mode
const test3 = prepareSendPhotoBody({
  send_by: "url",
  file_url: "https://example.com/photo.jpg",
  caption: "**Bold** text",
  parse_mode: "markdown"
});
console.log("Test 3 (photo with parse_mode):", JSON.stringify(test3, null, 2));
// Expected: { text: "**Bold** text", format: "markdown", attachments: [{ type: "photo", payload: { url: "https://example.com/photo.jpg" } }] }

// Test 4: Photo with disable notifications (Yes -> false)
const test4 = prepareSendPhotoBody({
  send_by: "url",
  file_url: "https://example.com/photo.jpg",
  disable_notifications: "true"
});
console.log("Test 4 (disable notifications = Yes):", JSON.stringify(test4, null, 2));
// Expected: { notify: false, attachments: [{ type: "photo", payload: { url: "https://example.com/photo.jpg" } }] }

// Test 5: Photo with disable notifications (No -> true)
const test5 = prepareSendPhotoBody({
  send_by: "url",
  file_url: "https://example.com/photo.jpg",
  disable_notifications: "false"
});
console.log("Test 5 (disable notifications = No):", JSON.stringify(test5, null, 2));
// Expected: { notify: true, attachments: [{ type: "photo", payload: { url: "https://example.com/photo.jpg" } }] }

// Test 6: Photo with original message ID (reply)
const test6 = prepareSendPhotoBody({
  send_by: "url",
  file_url: "https://example.com/photo.jpg",
  original_message_id: "mid123"
});
console.log("Test 6 (with original_message_id):", JSON.stringify(test6, null, 2));
// Expected: { link: { type: "reply", mid: "mid123" }, attachments: [{ type: "photo", payload: { url: "https://example.com/photo.jpg" } }] }

// Test 7: Photo with reply markup (inline_keyboard)
const test7 = prepareSendPhotoBody({
  send_by: "url",
  file_url: "https://example.com/photo.jpg",
  reply_markup: '{"inline_keyboard":[[{"text":"Button","url":"https://example.com"}]]}'
});
console.log("Test 7 (with inline_keyboard):", JSON.stringify(test7, null, 2));
// Expected: { attachments: [{ type: "photo", payload: { url: "..." } }, { type: "inline_keyboard", payload: { buttons: [...] } }] }

// Test 8: Photo with reply markup (keyboard)
const test8 = prepareSendPhotoBody({
  send_by: "url",
  file_url: "https://example.com/photo.jpg",
  reply_markup: '{"keyboard":[["Yes","No"],["Maybe"]]}'
});
console.log("Test 8 (with keyboard):", JSON.stringify(test8, null, 2));
// Expected: { attachments: [{ type: "photo", payload: { url: "..." } }, { type: "inline_keyboard", payload: { buttons: [...] } }] }
