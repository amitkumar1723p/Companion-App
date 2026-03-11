import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Companion } from '@/types';
import { Star, Video, Mic, MessageCircle } from 'lucide-react';

interface CompanionCardProps {
  companion?: Companion;
}

const CompanionCard: React.FC<CompanionCardProps> = ({ 
  companion = {
    id: 'mock', name: 'Mock Data', avatar: '', rating: 5, reviewsCount: 0, 
    bio: '', location: '', tags: [], isOnline: false, services: { chat: 1, voice: 2, video: 3 }, features: []
  } 
}) => {
  const navigate = useNavigate();

  return (
    <div 
      data-cmp="CompanionCard"
      onClick={() => navigate(`/companion/${companion.id}`)}
      className="bg-[#1C1C24] rounded-2xl overflow-hidden cursor-pointer active:scale-[0.98] transition-all border border-[#2A2A35] hover:border-[#6C5CE7]/50"
    >
      <div className="relative h-48 w-full">
        <img src={companion.avatar} alt={companion.name} className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#1C1C24] via-transparent to-transparent"></div>
        {companion.isOnline && (
          <div className="absolute top-3 right-3 bg-green-500/20 text-green-400 px-2 py-1 rounded-full text-xs font-semibold backdrop-blur-md flex items-center">
            <div className="w-1.5 h-1.5 rounded-full bg-green-400 mr-1.5 animate-pulse"></div>
            Online
          </div>
        )}
        <div className="absolute bottom-3 left-3 right-3 flex justify-between items-end">
          <div>
            <h3 className="text-lg font-bold text-white leading-tight">{companion.name}</h3>
            <div className="flex items-center text-sm text-gray-300 mt-1">
              <Star size={14} className="text-yellow-400 fill-current mr-1" />
              <span className="font-semibold mr-1">{companion.rating}</span>
              <span className="text-gray-400">({companion.reviewsCount})</span>
            </div>
          </div>
          <div className="flex gap-1">
            {companion.services.chat > 0 && <div className="bg-[#6C5CE7]/20 p-1.5 rounded-lg"><MessageCircle size={14} className="text-[#6C5CE7]" /></div>}
            {companion.services.voice > 0 && <div className="bg-[#FF4D6D]/20 p-1.5 rounded-lg"><Mic size={14} className="text-[#FF4D6D]" /></div>}
            {companion.services.video > 0 && <div className="bg-purple-500/20 p-1.5 rounded-lg"><Video size={14} className="text-purple-400" /></div>}
          </div>
        </div>
      </div>
      <div className="p-4">
        <div className="flex flex-wrap gap-2 mb-3">
          {companion.tags.slice(0, 3).map(tag => (
            <span key={tag} className="text-[10px] uppercase tracking-wider font-semibold bg-[#2A2A35] text-gray-300 px-2 py-1 rounded">
              {tag}
            </span>
          ))}
        </div>
        <div className="flex items-center justify-between text-sm">
          <span className="text-gray-400">Starts from</span>
          <span className="text-white font-bold text-lg">${Math.min(companion.services.chat, companion.services.voice, companion.services.video)}<span className="text-gray-500 text-sm font-normal">/min</span></span>
        </div>
      </div>
    </div>
  );
};

export default CompanionCard;