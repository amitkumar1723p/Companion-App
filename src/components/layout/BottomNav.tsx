import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Compass, CalendarDays, MessageSquare, User } from 'lucide-react';

const BottomNav: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const navItems = [
    { id: 'explore', icon: Compass, label: 'Explore', path: '/main/explore' },
    { id: 'bookings', icon: CalendarDays, label: 'Bookings', path: '/main/bookings' },
    { id: 'messages', icon: MessageSquare, label: 'Messages', path: '/main/messages' },
    { id: 'profile', icon: User, label: 'Profile', path: '/main/profile' },
  ];

  return (
    <div data-cmp="BottomNav" className="absolute bottom-0 left-0 right-0 h-20 bg-[#1C1C24]/90 backdrop-blur-lg border-t border-[#2A2A35] flex items-center justify-around px-6 z-50 rounded-b-[2.5rem] md:rounded-b-[inherit]">
      {navItems.map((item) => {
        const isActive = location.pathname.includes(item.path);
        const Icon = item.icon;
        
        return (
          <button
            key={item.id}
            onClick={() => navigate(item.path)}
            className={`flex flex-col items-center justify-center w-16 h-full transition-colors ${isActive ? 'text-[#6C5CE7]' : 'text-gray-500 hover:text-gray-300'}`}
          >
            <div className={`p-2 rounded-xl mb-1 transition-all ${isActive ? 'bg-[#6C5CE7]/10' : ''}`}>
              <Icon size={24} strokeWidth={isActive ? 2.5 : 2} />
            </div>
            <span className="text-[10px] font-medium">{item.label}</span>
          </button>
        );
      })}
    </div>
  );
};

export default BottomNav;