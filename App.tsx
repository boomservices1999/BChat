
import React, { useState, useEffect, useCallback, useRef } from 'react';
import { User, Message, ChatSession, CallType, DailyInsight } from './types';
import Sidebar from './components/Sidebar';
import ChatWindow from './components/ChatWindow';
import CallView from './components/CallView';
import InsightBanner from './components/InsightBanner';
import { getLoveAIResponse, getRandomTeaching } from './services/geminiService';

const LOVE_AI: User = {
  id: 'love-ai',
  name: 'Love',
  avatar: 'https://picsum.photos/seed/love/200',
  status: 'online',
  isAI: true
};

const MOCK_USERS: User[] = [
  LOVE_AI,
  { id: '2', name: 'Sarah Miller', avatar: 'https://picsum.photos/seed/sarah/200', status: 'online' },
  { id: '3', name: 'James Wilson', avatar: 'https://picsum.photos/seed/james/200', status: 'away' },
  { id: '4', name: 'Tech Support', avatar: 'https://picsum.photos/seed/tech/200', status: 'online' },
];

const App: React.FC = () => {
  const [activeChatId, setActiveChatId] = useState<string>(LOVE_AI.id);
  const [chats, setChats] = useState<ChatSession[]>(() => {
    return MOCK_USERS.map(user => ({
      id: user.id,
      participant: user,
      messages: user.isAI ? [
        {
          id: '1',
          senderId: user.id,
          text: "Hello, precious soul! I'm Love. How can I brighten your day with wisdom today?",
          timestamp: new Date(),
          isMe: false,
          type: 'text'
        }
      ] : [],
      lastMessage: user.isAI ? "How can I brighten your day?" : "No messages yet"
    }));
  });

  const [activeCall, setActiveCall] = useState<CallType>(null);
  const [insight, setInsight] = useState<DailyInsight | null>(null);
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);

  // Simulate 10x daily teaching logic
  useEffect(() => {
    const fetchInsight = async () => {
      const data = await getRandomTeaching();
      setInsight({
        type: Math.random() > 0.5 ? 'bible' : 'news',
        content: Math.random() > 0.5 ? data.teaching : data.news,
        reference: data.reference
      });
      // Show for 15 seconds
      setTimeout(() => setInsight(null), 15000);
    };

    // Initial fetch
    fetchInsight();
    
    // Interval for simulation (random intervals)
    const interval = setInterval(() => {
       if (Math.random() > 0.7) fetchInsight();
    }, 60000 * 5); // Check every 5 mins

    return () => clearInterval(interval);
  }, []);

  const handleSendMessage = useCallback(async (text: string) => {
    if (!text.trim()) return;

    const newMessage: Message = {
      id: Date.now().toString(),
      senderId: 'me',
      text,
      timestamp: new Date(),
      isMe: true,
      type: 'text'
    };

    setChats(prev => prev.map(chat => {
      if (chat.id === activeChatId) {
        return {
          ...chat,
          messages: [...chat.messages, newMessage],
          lastMessage: text
        };
      }
      return chat;
    }));

    // AI logic
    if (activeChatId === LOVE_AI.id) {
      const aiResponseText = await getLoveAIResponse(text);
      const aiResponse: Message = {
        id: (Date.now() + 1).toString(),
        senderId: LOVE_AI.id,
        text: aiResponseText,
        timestamp: new Date(),
        isMe: false,
        type: 'text'
      };

      setChats(prev => prev.map(chat => {
        if (chat.id === LOVE_AI.id) {
          return {
            ...chat,
            messages: [...chat.messages, aiResponse],
            lastMessage: aiResponseText.slice(0, 30) + "..."
          };
        }
        return chat;
      }));
    }
  }, [activeChatId]);

  const activeChat = chats.find(c => c.id === activeChatId) || chats[0];

  return (
    <div className="flex h-screen bg-white overflow-hidden">
      {/* Mobile sidebar toggle overlay */}
      {!isSidebarOpen && (
        <button 
          onClick={() => setIsSidebarOpen(true)}
          className="md:hidden fixed bottom-6 right-6 z-50 bg-blue-600 text-white p-4 rounded-full shadow-lg"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" /></svg>
        </button>
      )}

      <Sidebar 
        users={MOCK_USERS} 
        activeId={activeChatId} 
        onSelect={setActiveChatId} 
        isOpen={isSidebarOpen}
        onToggle={() => setIsSidebarOpen(!isSidebarOpen)}
      />

      <main className="flex-1 flex flex-col relative">
        {insight && <InsightBanner insight={insight} onClose={() => setInsight(null)} />}
        
        <ChatWindow 
          chat={activeChat} 
          onSendMessage={handleSendMessage} 
          onStartCall={(type) => setActiveCall(type)}
        />
      </main>

      {activeCall && (
        <CallView 
          type={activeCall} 
          participant={activeChat.participant} 
          onClose={() => setActiveCall(null)} 
        />
      )}
    </div>
  );
};

export default App;
