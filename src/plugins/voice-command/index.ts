/**
 * Voice Command Plugin for Even Realities G2
 * 
 * Tap R1 ring → speak → audio captured via G2 mic →
 * PCM sent to server → Whisper transcription → 
 * command dispatched to OpenClaw agent system →
 * result displayed on glasses HUD
 * 
 * Features:
 * - Push-to-talk via R1 ring
 * - Whisper STT for transcription
 * - Route commands to appropriate agent
 * - Display agent response on HUD
 */

export interface VoiceCommand {
  transcript: string;
  confidence: number;
  targetAgent?: string;
  timestamp: number;
}
