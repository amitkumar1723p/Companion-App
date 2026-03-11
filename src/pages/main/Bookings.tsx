import React, { useState } from 'react';
import { Tabs, Tag } from 'antd';
import { Calendar, Clock, Video, Mic, MessageCircle } from 'lucide-react';
import { mockBookings, companions } from '@/mock/data';

const Bookings: React.FC = () => {
  const [activeTab, setActiveTab] = useState('upcoming');

  const upcomingBookings = mockBookings.filter(b => b.status === 'accepted' || b.status === 'pending');
  const pastBookings = mockBookings.filter(b => b.status === 'completed' || b.status === 'rejected');

  const renderBookingCard = (booking: any) => {
    const companion = companions.find(c => c.id === booking.companionId);
    if (!companion) return null;

    const StatusTag = () => {
      switch(booking.status) {
        case 'accepted': return <Tag color="green">Confirmed</Tag>;
        case 'pending': return <Tag color="orange">Pending</Tag>;
        case 'completed': return <Tag color="default">Completed</Tag>;
        default: return <Tag color="red">Cancelled</Tag>;
      }
    };

    const TypeIcon = () => {
      switch(booking.type) {
        case 'video': return <Video size={16} className="text-purple-400" />;
        case 'voice': return <Mic size={16} className="text-[#FF4D6D]" />;
        case 'chat': return <MessageCircle size={16} className="text-[#6C5CE7]" />;
        default: return null;
      }
    };

    return (
      <div key={booking.id} className="bg-[#1C1C24] p-4 rounded-2xl mb-4 border border-[#2A2A35]">
        <div className="flex justify-between items-start mb-4">
          <div className="flex items-center gap-3">
            <img src={companion.avatar} alt={companion.name} className="w-12 h-12 rounded-full object-cover" />
            <div>
              <h4 className="text-white font-bold">{companion.name}</h4>
              <div className="flex items-center text-gray-400 text-xs mt-1 capitalize gap-1">
                <TypeIcon />
                <span>{booking.type} Session</span>
              </div>
            </div>
          </div>
          <StatusTag />
        </div>
        
        <div className="bg-[#0F0F14] rounded-xl p-3 flex justify-between items-center mb-4 border border-[#2A2A35]">
          <div className="flex items-center gap-2 text-gray-300 text-sm">
            <Calendar size={16} className="text-[#6C5CE7]" />
            <span>{booking.date}</span>
          </div>
          <div className="flex items-center gap-2 text-gray-300 text-sm">
            <Clock size={16} className="text-[#FF4D6D]" />
            <span>{booking.time} ({booking.duration}m)</span>
          </div>
        </div>
        
        <div className="flex gap-3">
          {booking.status === 'accepted' && (
            <button className="flex-1 bg-gradient-to-r from-[#6C5CE7] to-[#8E7CFF] text-white py-2.5 rounded-xl font-semibold opacity-50 cursor-not-allowed text-sm">
              Join Session (Starts soon)
            </button>
          )}
          {booking.status === 'completed' && (
            <button className="flex-1 bg-[#2A2A35] text-white py-2.5 rounded-xl font-semibold hover:bg-[#6C5CE7]/20 transition-colors text-sm">
              Leave Review
            </button>
          )}
        </div>
      </div>
    );
  };

  return (
    <div className="p-6 h-full">
      <h1 className="text-2xl font-bold text-white mb-6">Your Sessions</h1>
      
      <Tabs 
        activeKey={activeTab} 
        onChange={setActiveTab}
        items={[
          {
            key: 'upcoming',
            label: 'Upcoming',
            children: (
              <div className="mt-4">
                {upcomingBookings.length > 0 ? upcomingBookings.map(renderBookingCard) : <p className="text-center text-gray-500 mt-10">No upcoming sessions</p>}
              </div>
            )
          },
          {
            key: 'past',
            label: 'Past',
            children: (
              <div className="mt-4">
                {pastBookings.length > 0 ? pastBookings.map(renderBookingCard) : <p className="text-center text-gray-500 mt-10">No past sessions</p>}
              </div>
            )
          }
        ]}
      />
    </div>
  );
};

export default Bookings;