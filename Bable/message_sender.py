"""
Module for sending messages via MAX API.

This module provides functionality to send text messages, messages with attachments,
keyboards, and formatted messages to users or chats using the MAX platform API.
"""

import os
import requests
from typing import Optional, List, Dict, Any, Literal
from dataclasses import dataclass, field


# Base API URL
BASE_URL = "https://platform-api.max.ru"


@dataclass
class MessageButton:
    """Represents a button in inline keyboard."""
    
    type: Literal["callback", "link", "request_contact", "request_geo_location", "open_app", "message"]
    text: str
    payload: Optional[str] = None  # Required for callback type
    url: Optional[str] = None  # Required for link type
    
    def to_dict(self) -> Dict[str, Any]:
        """Convert button to dictionary."""
        result = {
            "type": self.type,
            "text": self.text
        }
        if self.payload is not None:
            result["payload"] = self.payload
        if self.url is not None:
            result["url"] = self.url
        return result


@dataclass
class Attachment:
    """Represents message attachment."""
    
    type: Literal["photo", "video", "audio", "file", "inline_keyboard"]
    payload: Dict[str, Any]
    
    def to_dict(self) -> Dict[str, Any]:
        """Convert attachment to dictionary."""
        return {
            "type": self.type,
            "payload": self.payload
        }


class MessageSender:
    """Client for sending messages via MAX API."""
    
    def __init__(self, token: Optional[str] = None):
        """
        Initialize MessageSender.
        
        Args:
            token: API token. If not provided, will try to get from MAX_API_TOKEN env variable.
        """
        self.token = token or os.getenv("MAX_API_TOKEN")
        if not self.token:
            raise ValueError(
                "Token is required. Provide it as argument or set MAX_API_TOKEN environment variable."
            )
        self.base_url = BASE_URL
        self.session = requests.Session()
        self.session.headers.update({
            "Authorization": self.token,
            "Content-Type": "application/json"
        })
    
    def send_message(
        self,
        text: str,
        user_id: Optional[int] = None,
        chat_id: Optional[int] = None,
        format: Optional[Literal["markdown", "html"]] = None,
        attachments: Optional[List[Attachment]] = None,
        notify: bool = True,
        disable_link_preview: bool = False
    ) -> Dict[str, Any]:
        """
        Send a message to user or chat.
        
        Args:
            text: Message text (up to 4000 characters)
            user_id: User ID to send message to user
            chat_id: Chat ID to send message to chat
            format: Text format ("markdown" or "html")
            attachments: List of attachments
            notify: Whether to notify chat members (default: True)
            disable_link_preview: Disable link preview (default: False)
            
        Returns:
            Response from API containing message object
            
        Raises:
            ValueError: If neither user_id nor chat_id is provided
            requests.RequestException: If request fails
        """
        if not user_id and not chat_id:
            raise ValueError("Either user_id or chat_id must be provided")
        
        if len(text) > 4000:
            raise ValueError(f"Text length ({len(text)}) exceeds maximum (4000 characters)")
        
        url = f"{self.base_url}/messages"
        params = {}
        if user_id:
            params["user_id"] = user_id
        if chat_id:
            params["chat_id"] = chat_id
        if disable_link_preview:
            params["disable_link_preview"] = disable_link_preview
        
        body = {
            "text": text,
            "notify": notify
        }
        
        if format:
            body["format"] = format
        
        if attachments:
            body["attachments"] = [att.to_dict() for att in attachments]
        
        response = self.session.post(url, params=params, json=body)
        response.raise_for_status()
        return response.json()
    
    def send_text_message(
        self,
        text: str,
        user_id: Optional[int] = None,
        chat_id: Optional[int] = None,
        format: Optional[Literal["markdown", "html"]] = None
    ) -> Dict[str, Any]:
        """
        Send simple text message.
        
        Args:
            text: Message text
            user_id: User ID
            chat_id: Chat ID
            format: Text format
            
        Returns:
            API response
        """
        return self.send_message(text=text, user_id=user_id, chat_id=chat_id, format=format)
    
    def send_message_with_keyboard(
        self,
        text: str,
        buttons: List[List[MessageButton]],
        user_id: Optional[int] = None,
        chat_id: Optional[int] = None
    ) -> Dict[str, Any]:
        """
        Send message with inline keyboard.
        
        Args:
            text: Message text
            buttons: List of button rows (each row is a list of buttons)
            user_id: User ID
            chat_id: Chat ID
            
        Returns:
            API response
        """
        keyboard = Attachment(
            type="inline_keyboard",
            payload={
                "buttons": [[btn.to_dict() for btn in row] for row in buttons]
            }
        )
        return self.send_message(
            text=text,
            user_id=user_id,
            chat_id=chat_id,
            attachments=[keyboard]
        )
    
    def send_photo(
        self,
        text: str,
        photo_url: str,
        user_id: Optional[int] = None,
        chat_id: Optional[int] = None
    ) -> Dict[str, Any]:
        """
        Send message with photo.
        
        Args:
            text: Message text
            photo_url: URL of the photo
            user_id: User ID
            chat_id: Chat ID
            
        Returns:
            API response
        """
        photo = Attachment(
            type="photo",
            payload={"url": photo_url}
        )
        return self.send_message(
            text=text,
            user_id=user_id,
            chat_id=chat_id,
            attachments=[photo]
        )
    
    def send_video(
        self,
        text: str,
        video_token: str,
        user_id: Optional[int] = None,
        chat_id: Optional[int] = None
    ) -> Dict[str, Any]:
        """
        Send message with video.
        
        Args:
            text: Message text
            video_token: Video token (obtained from upload endpoint)
            user_id: User ID
            chat_id: Chat ID
            
        Returns:
            API response
        """
        video = Attachment(
            type="video",
            payload={"token": video_token}
        )
        return self.send_message(
            text=text,
            user_id=user_id,
            chat_id=chat_id,
            attachments=[video]
        )
    
    def edit_message(
        self,
        message_id: str,
        text: Optional[str] = None,
        attachments: Optional[List[Attachment]] = None,
        format: Optional[Literal["markdown", "html"]] = None,
        notify: bool = True
    ) -> Dict[str, Any]:
        """
        Edit existing message.
        
        Args:
            message_id: ID of message to edit
            text: New text (None to keep existing)
            attachments: New attachments (None to keep existing, [] to remove all)
            format: Text format
            notify: Whether to notify users
            
        Returns:
            API response
        """
        url = f"{self.base_url}/messages"
        params = {"message_id": message_id}
        
        body: Dict[str, Any] = {"notify": notify}
        if text is not None:
            body["text"] = text
        if attachments is not None:
            body["attachments"] = [att.to_dict() for att in attachments]
        if format:
            body["format"] = format
        
        response = self.session.put(url, params=params, json=body)
        response.raise_for_status()
        return response.json()
    
    def delete_message(self, message_id: str) -> Dict[str, Any]:
        """
        Delete message.
        
        Args:
            message_id: ID of message to delete
            
        Returns:
            API response
        """
        url = f"{self.base_url}/messages"
        params = {"message_id": message_id}
        
        response = self.session.delete(url, params=params)
        response.raise_for_status()
        return response.json()


def create_callback_button(text: str, payload: str) -> MessageButton:
    """Helper to create callback button."""
    return MessageButton(type="callback", text=text, payload=payload)


def create_link_button(text: str, url: str) -> MessageButton:
    """Helper to create link button."""
    return MessageButton(type="link", text=text, url=url)


# Example usage
if __name__ == "__main__":
    # Example 1: Simple text message
    sender = MessageSender(token="your_token_here")
    
    try:
        # Send to user
        response = sender.send_text_message(
            text="Привет! Это тестовое сообщение.",
            user_id=123456
        )
        print("Message sent:", response)
        
        # Send to chat
        response = sender.send_text_message(
            text="Сообщение в чат",
            chat_id=789012
        )
        print("Message sent to chat:", response)
        
        # Send with keyboard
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
        print("Message with keyboard sent:", response)
        
    except requests.RequestException as e:
        print(f"Error: {e}")
        if hasattr(e, 'response') and e.response is not None:
            print(f"Response: {e.response.text}")
