import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Mic, MicOff, PhoneOff, Volume2, UserPlus } from 'lucide-react';
import MobileFrame from '@/components/layout/MobileFrame';
import { companions } from '@/mock/data';

const VoiceSession: React.FC = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [isMuted, setIsMuted] = useState(false);
  const [timer, setTimer] = useState(0);

  const companion = companions.find(c => c.id === id) || companions[0];

  useEffect(() => {
    const int = setInterval(() => setTimer(t => t + 1), 1000);
    return () => clearInterval(int);
  }, []);

  const formatTime = (secs: number) => {
    const m = Math.floor(secs / 60);
    const s = secs % 60;
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  const handleEnd = () => {
    navigate(-1);
  };

  return (
    <MobileFrame>
      <div className="flex-1 flex flex-col bg-gradient-to-br from-[#1C1C24] to-[#0F0F14] relative overflow-hidden">
        {/* Animated Background Rings */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] border border-[#6C5CE7]/20 rounded-full animate-ping" style={{ animationDuration: '3s' }}></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] border border-[#FF4D6D]/10 rounded-full animate-ping" style={{ animationDuration: '4s', animationDelay: '1s' }}></div>

        <div className="flex-1 flex flex-col items-center justify-center z-10">
          <div className="relative mb-8">
            <img src={companion.avatar} alt={companion.name} className="w-36 h-36 rounded-full object-cover border-4 border-[#6C5CE7] shadow-[0_0_30px_rgba(108,92,231,0.5)]" />
            <div className="absolute -bottom-2 -right-2 bg-[#1C1C24] p-2 rounded-full border border-[#2A2A35]">
              <Volume2 className="text-[#6C5CE7] animate-pulse" size={20} />
            </div>
          </div>
          
          <h2 className="text-3xl font-bold text-white mb-2">{companion.name}</h2>
          <p className="text-gray-400 font-mono tracking-widest">{formatTime(timer)}</p>
          <div className="mt-4 bg-[#6C5CE7]/10 text-[#6C5CE7] px-4 py-1.5 rounded-full text-sm font-semibold border border-[#6C5CE7]/30">
            Active Session
          </div>
        </div>

        <div className="h-40 bg-[#1C1C24]/80 backdrop-blur-xl border-t border-[#2A2A35] flex items-center justify-center gap-8 rounded-t-3xl z-10">
          <button 
            className={`w-14 h-14 rounded-full flex items-center justify-center transition-colors ${isMuted ? 'bg-red-500/20 text-red-500' : 'bg-[#2A2A35] text-white hover:bg-[#3A3A45]'}`}
            onClick={() => setIsMuted(!isMuted)}
          >
            {isMuted ? <MicOff size={24} /> : <Mic size={24} />}
          </button>
          
          <button 
            className="w-20 h-20 rounded-full bg-[#FF4D6D] flex items-center justify-center text-white shadow-[0_0_20px_rgba(255,77,109,0.4)] hover:scale-105 transition-transform"
            onClick={handleEnd}
          >
            <PhoneOff size={32} />
          </button>
          
          <button className="w-14 h-14 rounded-full flex items-center justify-center bg-[#2A2A35] text-white hover:bg-[#3A3A45]">
            <UserPlus size={24} />
          </button>
        </div>
      </div>
    </MobileFrame>
  );
};

export default VoiceSession;