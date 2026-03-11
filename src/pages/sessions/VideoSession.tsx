import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Mic, MicOff, PhoneOff, Video, VideoOff, Maximize, MessageCircle } from 'lucide-react';
import MobileFrame from '@/components/layout/MobileFrame';
import RatingModal from '@/components/RatingModal';
import { companions, currentUser } from '@/mock/data';

const VideoSession: React.FC = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [isMuted, setIsMuted] = useState(false);
  const [isVideoOff, setIsVideoOff] = useState(false);
  const [timer, setTimer] = useState(0);
  const [ratingOpen, setRatingOpen] = useState(false);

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
    setRatingOpen(true);
  };

  const onRatingClose = () => {
    setRatingOpen(false);
    navigate(-1);
  };

  return (
    <MobileFrame>
      <div className="flex-1 relative bg-black">
        {/* Main Video (Companion) */}
        <div className="absolute inset-0">
          <img src={companion.avatar} alt="remote" className="w-full h-full object-cover opacity-80" />
          <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-transparent to-black/80"></div>
        </div>

        {/* Top Bar */}
        <div className="absolute top-0 left-0 right-0 p-6 flex justify-between items-center z-10">
          <div className="flex items-center gap-3">
            <div className="bg-black/50 backdrop-blur-md px-3 py-1.5 rounded-full text-white font-mono text-sm border border-white/10 flex items-center">
              <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse mr-2"></span>
              {formatTime(timer)}
            </div>
          </div>
          <button className="w-10 h-10 rounded-full bg-black/50 backdrop-blur-md flex items-center justify-center text-white border border-white/10">
            <Maximize size={18} />
          </button>
        </div>

        {/* Self Camera (Picture in Picture) */}
        <div className="absolute top-24 right-4 w-28 h-40 rounded-2xl overflow-hidden border-2 border-[#1C1C24] shadow-2xl z-20">
          {isVideoOff ? (
            <div className="w-full h-full bg-[#1C1C24] flex items-center justify-center">
              <VideoOff size={24} className="text-gray-500" />
            </div>
          ) : (
            <img src={currentUser.avatar} alt="self" className="w-full h-full object-cover" />
          )}
        </div>

        {/* Companion Info Bottom Left */}
        <div className="absolute bottom-28 left-6 z-10">
          <h2 className="text-2xl font-bold text-white drop-shadow-md">{companion.name}</h2>
          <p className="text-[#6C5CE7] font-semibold drop-shadow-md">Professional Listener</p>
        </div>

        {/* Controls Bar */}
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex items-center gap-4 bg-[#1C1C24]/80 backdrop-blur-xl p-3 rounded-[2rem] border border-[#2A2A35] z-10">
          <button 
            className={`w-12 h-12 rounded-full flex items-center justify-center transition-colors ${isMuted ? 'bg-red-500/20 text-red-500' : 'bg-[#2A2A35] text-white hover:bg-[#3A3A45]'}`}
            onClick={() => setIsMuted(!isMuted)}
          >
            {isMuted ? <MicOff size={20} /> : <Mic size={20} />}
          </button>
          
          <button 
            className={`w-12 h-12 rounded-full flex items-center justify-center transition-colors ${isVideoOff ? 'bg-red-500/20 text-red-500' : 'bg-[#2A2A35] text-white hover:bg-[#3A3A45]'}`}
            onClick={() => setIsVideoOff(!isVideoOff)}
          >
            {isVideoOff ? <VideoOff size={20} /> : <Video size={20} />}
          </button>

          <button 
            className="w-12 h-12 rounded-full flex items-center justify-center bg-[#2A2A35] text-white hover:bg-[#3A3A45]"
            onClick={() => navigate(`/session/chat/${companion.id}`)}
          >
            <MessageCircle size={20} />
          </button>
          
          <button 
            className="w-14 h-14 rounded-full bg-[#FF4D6D] flex items-center justify-center text-white shadow-[0_0_15px_rgba(255,77,109,0.5)] ml-2"
            onClick={handleEnd}
          >
            <PhoneOff size={24} />
          </button>
        </div>
      </div>

      <RatingModal open={ratingOpen} onClose={onRatingClose} companion={companion} />
    </MobileFrame>
  );
};

export default VideoSession;