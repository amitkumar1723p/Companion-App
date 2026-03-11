import React from 'react';
import { Input, Badge } from 'antd';
import { Search } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { companions } from '@/mock/data';

const Messages: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="p-6 h-full">
      <h1 className="text-2xl font-bold text-white mb-6">Messages</h1>
      
      <Input 
        size="large"
        placeholder="Search conversations..." 
        prefix={<Search size={18} className="text-gray-500 mr-2" />}
        className="mb-6 bg-[#1C1C24] border-[#2A2A35] hover:border-[#6C5CE7] focus:border-[#6C5CE7] rounded-xl"
      />

      <div className="flex gap-4 mb-8 overflow-x-auto hide-scrollbar pb-2">
        <div className="flex flex-col items-center gap-1 min-w-[70px]">
          <div className="w-16 h-16 rounded-full bg-[#1C1C24] border-2 border-dashed border-[#6C5CE7] flex items-center justify-center text-[#6C5CE7]">+</div>
          <span className="text-xs text-gray-400">Add Story</span>
        </div>
        {companions.filter(c => c.isOnline).map(c => (
          <div key={c.id} className="relative min-w-[70px] flex flex-col items-center gap-1 cursor-pointer">
            <div className="w-16 h-16 rounded-full border-2 border-[#6C5CE7] p-0.5">
              <img src={c.avatar} alt={c.name} className="w-full h-full rounded-full object-cover" />
            </div>
            <div className="absolute bottom-5 right-1 w-3 h-3 bg-green-500 rounded-full border-2 border-[#0F0F14]"></div>
            <span className="text-xs text-gray-300 truncate w-full text-center">{c.name.split(' ')[0]}</span>
          </div>
        ))}
      </div>

      <div className="space-y-4">
        {companions.map((c, i) => (
          <div 
            key={c.id} 
            className="flex items-center gap-4 p-3 rounded-2xl hover:bg-[#1C1C24] active:bg-[#2A2A35] cursor-pointer transition-colors"
            onClick={() => navigate(`/session/chat/${c.id}`)}
          >
            <div className="relative">
              <img src={c.avatar} alt={c.name} className="w-14 h-14 rounded-full object-cover" />
              {c.isOnline && <div className="absolute bottom-0 right-0 w-3.5 h-3.5 bg-green-500 rounded-full border-2 border-[#0F0F14]"></div>}
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex justify-between items-baseline mb-1">
                <h4 className="text-white font-semibold text-base truncate">{c.name}</h4>
                <span className="text-xs text-gray-500">{i === 0 ? '10:02 AM' : 'Yesterday'}</span>
              </div>
              <p className="text-gray-400 text-sm truncate">
                {i === 0 ? 'Looking forward to our session!' : 'Thank you for the amazing talk :)'}
              </p>
            </div>
            {i === 0 && (
              <Badge count={2} color="#FF4D6D" />
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default Messages;