// src/types/AgentMessage.ts
export type Role = "system" | "user" | "assistant";

export interface AgentMessage {
  role: Role;
  content: string;
  metadata?: Record<string, any>;
}
