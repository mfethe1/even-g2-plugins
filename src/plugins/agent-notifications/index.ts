/**
 * Agent Notifications Plugin for Even Realities G2
 * 
 * Receives alerts from OpenClaw agents (Lenny, Macklemore, Rosie, Winnie)
 * and displays them on the glasses HUD.
 * 
 * Features:
 * - Priority-based display (critical = persistent, info = brief flash)
 * - Ring tap to acknowledge/dismiss
 * - Swipe to see notification history
 */

export interface AgentNotification {
  agent: string;
  priority: 'critical' | 'high' | 'normal' | 'low';
  title: string;
  body: string;
  timestamp: number;
}
