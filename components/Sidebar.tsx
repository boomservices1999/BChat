
import React from 'react';
import { User } from '../types';

interface SidebarProps {
  users: User[];
  activeId: string;
  onSelect: (id: string) => void;
  isOpen: boolean;
  onToggle: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({ users, activeId, onSelect, isOpen, onToggle }) => {
  return (
    <div className={`${isOpen ? 'w-full md:w-80' : 'w-0'} transition-all duration-300 bg-white border-r border-gray-100 flex flex-col z-40 h-full fixed md:relative overflow-hidden`}>
      <div className="p-6 border-b border-gray-50 flex justify-between items-center">
        <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">BChat</h1>
        <button onClick={onToggle} className="md:hidden text-gray-400 hover:text-gray-600">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" /></svg>
        </button>
      </div>

      <div className="flex-1 overflow-y-auto custom-scrollbar py-4 px-2 space-y-2">
        <div className="px-4 mb-2">
          <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Messages</p>
        </div>
        
        {users.map(user => (
          <button
            key={user.id}
            onClick={() => {
              onSelect(user.id);
              if (window.innerWidth < 768) onToggle();
            }}
            className={`w-full flex items-center p-3 rounded-2xl transition-all duration-200 group ${
              activeId === user.id ? 'bg-blue-50' : 'hover:bg-gray-50'
            }`}
          >
            <div className="relative">
              <img src={user.avatar} alt={user.name} className="w-12 h-12 rounded-full object-cover border-2 border-white shadow-sm" />
              <div className={`absolute bottom-0 right-0 w-3 h-3 rounded-full border-2 border-white ${
                user.status === 'online' ? 'bg-green-500' : user.status === 'away' ? 'bg-yellow-500' : 'bg-gray-300'
              }`} />
            </div>
            <div className="ml-4 text-left flex-1 min-w-0">
              <div className="flex justify-between items-center">
                <span className={`font-semibold truncate ${activeId === user.id ? 'text-blue-700' : 'text-gray-900'}`}>
                  {user.name}
                  {user.isAI && <span className="ml-2 px-1.5 py-0.5 text-[10px] bg-indigo-100 text-indigo-600 rounded-md">LOVE AI</span>}
                </span>
              </div>
              <p className="text-xs text-gray-500 truncate mt-0.5">
                {user.id === 'love-ai' ? "Biblical wisdom awaits..." : "Active now"}
              </p>
            </div>
          </button>
        ))}
      </div>

      <div className="p-4 border-t border-gray-50 flex items-center gap-3">
        <img src="https://picsum.photos/seed/me/200" className="w-10 h-10 rounded-full" />
        <div className="flex-1 overflow-hidden">
          <p className="text-sm font-semibold truncate">My Profile</p>
          <p className="text-xs text-green-500">Securely Connected</p>
        </div>
        <button className="text-gray-400 hover:text-gray-600">
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
        </button>
      </div>
    </div>
  );
};

export default Sidebar;
