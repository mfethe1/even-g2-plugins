/**
 * Telegram HUD Plugin for Even Realities G2
 * 
 * Features:
 * - Display incoming Telegram messages on glasses HUD
 * - Voice reply: tap ring → speak → Whisper transcription → send
 * - Swipe to navigate conversations
 * - Tap to mark read / dismiss
 * 
 * Architecture:
 * - Plugin server connects to Telegram Bot API (or user MTProto session)
 * - Messages pushed to glasses via Even Hub SDK containers
 * - Voice captured via glasses mic PCM → sent to server → Whisper API → text reply
 */

// TODO: Implement Telegram message polling/webhook
// TODO: Implement voice-to-text reply flow
// TODO: Implement conversation navigation with ring gestures

export interface TelegramMessage {
  chatId: string;
  chatName: string;
  sender: string;
  text: string;
  timestamp: number;
}

export function formatMessageForHUD(msg: TelegramMessage): string {
  const time = new Date(msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  return `${msg.sender} (${time})\n${msg.text}`;
}
