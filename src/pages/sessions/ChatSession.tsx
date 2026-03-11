import React, { useState, useEffect, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Input, Button } from 'antd';
import { ChevronLeft, MoreVertical, Phone, Video, Send, Smile, Paperclip } from 'lucide-react';
import MobileFrame from '@/components/layout/MobileFrame';
import { companions, mockMessages } from '@/mock/data';

const ChatSession: React.FC = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const companion = companions.find(c => c.id === id) || companions[0];
  
  const [messages, setMessages] = useState(mockMessages[companion.id] || []);
  const [inputVal, setInputVal] = useState('');
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSend = () => {
    if(!inputVal.trim()) return;
    const newMsg = {
      id: Date.now().toString(),
      senderId: 'u1',
      text: inputVal,
      timestamp: new Date().toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'}),
      isRead: false
    };
    setMessages([...messages, newMsg]);
    setInputVal('');
    
    // Auto reply mock
    setTimeout(() => {
      setMessages(prev => [...prev, {
        id: (Date.now()+1).toString(),
        senderId: companion.id,
        text: "That sounds interesting! Tell me more.",
        timestamp: new Date().toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'}),
        isRead: true
      }]);
    }, 2000);
  };

  return (
    <MobileFrame>
      <div className="flex flex-col h-full bg-[#0F0F14]">
        {/* Header */}
        <div className="h-20 bg-[#1C1C24] border-b border-[#2A2A35] flex items-center justify-between px-4 z-10">
          <div className="flex items-center gap-3">
            <button onClick={() => navigate(-1)} className="text-white"><ChevronLeft size={24} /></button>
            <div className="relative">
              <img src={companion.avatar} alt={companion.name} className="w-10 h-10 rounded-full object-cover" />
              {companion.isOnline && <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 rounded-full border-2 border-[#1C1C24]"></div>}
            </div>
            <div>
              <h2 className="text-white font-bold leading-tight">{companion.name}</h2>
              <p className="text-green-400 text-xs">Online</p>
            </div>
          </div>
          <div className="flex items-center gap-4 text-gray-300">
            <button onClick={() => navigate(`/session/voice/${companion.id}`)}><Phone size={20} /></button>
            <button onClick={() => navigate(`/session/video/${companion.id}`)}><Video size={20} /></button>
            <MoreVertical size={20} />
          </div>
        </div>

        {/* Chat Area */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4 hide-scrollbar">
          <div className="text-center text-xs text-gray-500 my-4">Today</div>
          {messages.map((msg, idx) => {
            const isMe = msg.senderId === 'u1';
            return (
              <div key={idx} className={`flex ${isMe ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[75%] rounded-2xl px-4 py-2 ${
                  isMe ? 'bg-[#6C5CE7] text-white rounded-br-none' 
                       : 'bg-[#2A2A35] text-white rounded-bl-none'
                }`}>
                  <p className="text-sm shadow-sm">{msg.text}</p>
                  <p className={`text-[10px] mt-1 text-right ${isMe ? 'text-indigo-200' : 'text-gray-400'}`}>
                    {msg.timestamp}
                  </p>
                </div>
              </div>
            );
          })}
          <div ref={bottomRef} />
        </div>

        {/* Input Area */}
        <div className="p-4 bg-[#1C1C24] border-t border-[#2A2A35]">
          <div className="flex items-center gap-2">
            <button className="text-gray-400 hover:text-white p-2"><Paperclip size={20} /></button>
            <div className="flex-1 relative">
              <Input 
                value={inputVal}
                onChange={e => setInputVal(e.target.value)}
                onPressEnter={handleSend}
                placeholder="Type a message..."
                className="w-full bg-[#2A2A35] border-none text-white rounded-full py-2.5 pl-4 pr-10 focus:ring-1 focus:ring-[#6C5CE7]"
              />
              <button className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-white">
                <Smile size={20} />
              </button>
            </div>
            <Button 
              type="primary" 
              shape="circle" 
              icon={<Send size={16} />} 
              onClick={handleSend}
              className="bg-[#6C5CE7] flex items-center justify-center border-none shadow-[0_4px_10px_rgba(108,92,231,0.3)]"
            />
          </div>
        </div>
      </div>
    </MobileFrame>
  );
};

export default ChatSession;