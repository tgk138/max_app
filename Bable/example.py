"""
Example usage of MessageSender.

Before running, set your API token:
- Set MAX_API_TOKEN environment variable, or
- Pass token directly to MessageSender(token="your_token")
"""

from message_sender import MessageSender, create_callback_button, create_link_button


def main():
    # Initialize sender
    # Option 1: Use environment variable MAX_API_TOKEN
    sender = MessageSender()
    
    # Option 2: Pass token directly
    # sender = MessageSender(token="your_token_here")
    
    # Example 1: Simple text message
    print("Example 1: Sending simple text message...")
    try:
        response = sender.send_text_message(
            text="Привет! Это тестовое сообщение от бота.",
            user_id=123456  # Replace with actual user ID
        )
        print(f"✓ Message sent successfully: {response}")
    except Exception as e:
        print(f"✗ Error: {e}")
    
    print("\n" + "="*50 + "\n")
    
    # Example 2: Message with markdown formatting
    print("Example 2: Sending message with markdown formatting...")
    try:
        response = sender.send_text_message(
            text="Это **жирный** текст, *курсив* и `код`.",
            user_id=123456,
            format="markdown"
        )
        print(f"✓ Formatted message sent: {response}")
    except Exception as e:
        print(f"✗ Error: {e}")
    
    print("\n" + "="*50 + "\n")
    
    # Example 3: Message with inline keyboard
    print("Example 3: Sending message with inline keyboard...")
    try:
        buttons = [
            [
                create_callback_button("Кнопка 1", "action_1"),
                create_callback_button("Кнопка 2", "action_2")
            ],
            [
                create_link_button("Открыть сайт", "https://example.com")
            ]
        ]
        response = sender.send_message_with_keyboard(
            text="Выберите действие:",
            buttons=buttons,
            user_id=123456
        )
        print(f"✓ Message with keyboard sent: {response}")
    except Exception as e:
        print(f"✗ Error: {e}")
    
    print("\n" + "="*50 + "\n")
    
    # Example 4: Send to chat
    print("Example 4: Sending message to chat...")
    try:
        response = sender.send_text_message(
            text="Сообщение для участников чата",
            chat_id=789012  # Replace with actual chat ID
        )
        print(f"✓ Message sent to chat: {response}")
    except Exception as e:
        print(f"✗ Error: {e}")
    
    print("\n" + "="*50 + "\n")
    
    # Example 5: Message with photo
    print("Example 5: Sending message with photo...")
    try:
        response = sender.send_photo(
            text="Вот интересное фото:",
            photo_url="https://example.com/photo.jpg",
            user_id=123456
        )
        print(f"✓ Photo message sent: {response}")
    except Exception as e:
        print(f"✗ Error: {e}")


if __name__ == "__main__":
    print("MAX API Message Sender - Examples\n")
    print("⚠️  Note: Replace user_id and chat_id with actual values before running!")
    print("⚠️  Make sure MAX_API_TOKEN environment variable is set or pass token directly.\n")
    
    main()
