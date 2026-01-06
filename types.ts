
export type UserStatus = 'online' | 'offline' | 'away';

export interface User {
  id: string;
  name: string;
  avatar: string;
  status: UserStatus;
  isAI?: boolean;
}

export interface Message {
  id: string;
  senderId: string;
  text: string;
  timestamp: Date;
  isMe: boolean;
  type: 'text' | 'system';
}

export interface ChatSession {
  id: string;
  participant: User;
  messages: Message[];
  lastMessage?: string;
}

export type CallType = 'voice' | 'video' | null;

export interface DailyInsight {
  type: 'bible' | 'news';
  content: string;
  reference?: string;
}
