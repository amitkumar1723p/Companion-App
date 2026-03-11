import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Button, Tag } from 'antd';
import { ChevronLeft, Star, Heart, Share2, Video, Mic, MessageCircle, MapPin, CheckCircle2 } from 'lucide-react';
import MobileFrame from '@/components/layout/MobileFrame';
import BookingModal from '@/components/BookingModal';
import { companions } from '@/mock/data';

const CompanionDetail: React.FC = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [bookingOpen, setBookingOpen] = useState(false);
  const [isLiked, setIsLiked] = useState(false);

  const companion = companions.find(c => c.id === id) || companions[0];

  return (
    <MobileFrame>
      <div className="flex-1 overflow-y-auto pb-24 hide-scrollbar bg-[#0F0F14]">
        {/* Header Image */}
        <div className="relative h-[350px] w-full">
          <img src={companion.avatar} alt={companion.name} className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-transparent to-[#0F0F14]"></div>
          
          <div className="absolute top-0 left-0 right-0 p-4 flex justify-between items-center z-10">
            <button onClick={() => navigate(-1)} className="w-10 h-10 rounded-full bg-black/40 backdrop-blur-md flex items-center justify-center text-white">
              <ChevronLeft size={24} />
            </button>
            <div className="flex gap-2">
              <button className="w-10 h-10 rounded-full bg-black/40 backdrop-blur-md flex items-center justify-center text-white" onClick={() => setIsLiked(!isLiked)}>
                <Heart size={20} className={isLiked ? "fill-[#FF4D6D] text-[#FF4D6D]" : ""} />
              </button>
              <button className="w-10 h-10 rounded-full bg-black/40 backdrop-blur-md flex items-center justify-center text-white">
                <Share2 size={20} />
              </button>
            </div>
          </div>

          <div className="absolute bottom-4 left-6 pr-6">
            <h1 className="text-3xl font-black text-white leading-tight drop-shadow-md">{companion.name}</h1>
            <div className="flex items-center text-sm text-gray-200 mt-2 gap-3">
              <span className="flex items-center"><MapPin size={14} className="mr-1 text-[#FF4D6D]" /> {companion.location}</span>
              <span className="flex items-center bg-black/40 px-2 py-0.5 rounded-full backdrop-blur-sm">
                <Star size={12} className="text-yellow-400 fill-current mr-1" />
                <span className="font-bold mr-1">{companion.rating}</span>
                ({companion.reviewsCount})
              </span>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="p-6 space-y-8">
          {/* Quick Actions / Services */}
          <div>
            <h3 className="text-white font-bold mb-4">Availability & Rates</h3>
            <div className="grid grid-cols-3 gap-3">
              <div className="bg-[#1C1C24] p-3 rounded-xl border border-[#2A2A35] flex flex-col items-center justify-center gap-2 active:border-[#6C5CE7] transition-all">
                <MessageCircle size={24} className="text-[#6C5CE7]" />
                <span className="text-gray-300 text-xs font-medium">Text Chat</span>
                <span className="text-white font-bold text-sm">${companion.services.chat}/m</span>
              </div>
              <div className="bg-[#1C1C24] p-3 rounded-xl border border-[#2A2A35] flex flex-col items-center justify-center gap-2 active:border-[#FF4D6D] transition-all">
                <Mic size={24} className="text-[#FF4D6D]" />
                <span className="text-gray-300 text-xs font-medium">Voice Call</span>
                <span className="text-white font-bold text-sm">${companion.services.voice}/m</span>
              </div>
              <div className="bg-[#1C1C24] p-3 rounded-xl border border-[#2A2A35] flex flex-col items-center justify-center gap-2 active:border-purple-400 transition-all">
                <Video size={24} className="text-purple-400" />
                <span className="text-gray-300 text-xs font-medium">Video Call</span>
                <span className="text-white font-bold text-sm">${companion.services.video}/m</span>
              </div>
            </div>
          </div>

          <div>
            <h3 className="text-white font-bold mb-3">About {companion.name.split(' ')[0]}</h3>
            <p className="text-gray-400 text-sm leading-relaxed">{companion.bio}</p>
          </div>

          <div>
            <h3 className="text-white font-bold mb-3">Interests & Tags</h3>
            <div className="flex flex-wrap gap-2">
              {companion.tags.map(tag => (
                <Tag key={tag} className="bg-[#2A2A35] border-none text-gray-200 px-3 py-1 rounded-full m-0 text-xs shadow-sm">
                  {tag}
                </Tag>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-white font-bold mb-3">Features</h3>
            <div className="space-y-2">
              {companion.features.map(feat => (
                <div key={feat} className="flex items-center text-sm text-gray-300">
                  <CheckCircle2 size={16} className="text-green-400 mr-2" />
                  {feat}
                </div>
              ))}
            </div>
          </div>
          
          {/* Spacer to allow scrolling past the fixed footer */}
          <div className="h-4"></div>
        </div>
      </div>

      {/* Fixed Bottom Action */}
      <div className="absolute bottom-0 left-0 right-0 p-4 bg-[#1C1C24]/90 backdrop-blur-lg border-t border-[#2A2A35] flex gap-3">
        <Button size="large" className="w-14 h-14 rounded-2xl bg-[#2A2A35] border-none" onClick={() => navigate(`/session/chat/${companion.id}`)}>
          <MessageCircle size={22} className="text-white m-auto" />
        </Button>
        <Button type="primary" size="large" className="flex-1 h-14 rounded-2xl font-bold text-lg" onClick={() => setBookingOpen(true)}>
          Book Session
        </Button>
      </div>

      <BookingModal open={bookingOpen} onClose={() => setBookingOpen(false)} companion={companion} />
    </MobileFrame>
  );
};

export default CompanionDetail;