import React from 'react';
import { Switch, Button } from 'antd';
import { currentUser } from '@/mock/data';
import { Crown, Settings, Wallet, Heart, HelpCircle, LogOut, ChevronRight } from 'lucide-react';

const Profile: React.FC = () => {
  return (
    <div className="p-6 h-full">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-white">Profile</h1>
        <button className="w-10 h-10 rounded-full bg-[#1C1C24] flex items-center justify-center">
          <Settings size={20} className="text-gray-300" />
        </button>
      </div>

      <div className="flex items-center gap-4 mb-8">
        <img src={currentUser.avatar} alt={currentUser.name} className="w-20 h-20 rounded-full object-cover border-2 border-[#6C5CE7]" />
        <div>
          <h2 className="text-xl font-bold text-white">{currentUser.name}</h2>
          <p className="text-gray-400 text-sm">{currentUser.phone}</p>
        </div>
      </div>

      <div className="bg-gradient-to-r from-[#6C5CE7] to-[#FF4D6D] p-1 rounded-2xl mb-8">
        <div className="bg-[#1C1C24] rounded-xl p-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-[#FF4D6D]/20 rounded-full flex items-center justify-center">
              <Crown className="text-[#FF4D6D]" size={20} />
            </div>
            <div>
              <h3 className="text-white font-bold">Aura Premium</h3>
              <p className="text-xs text-gray-400">Unlock unlimited messages</p>
            </div>
          </div>
          <Button type="primary" size="small" className="bg-[#FF4D6D] border-none font-semibold">Upgrade</Button>
        </div>
      </div>

      <div className="space-y-2 mb-8">
        {[
          { icon: Wallet, label: 'Wallet & Payments', value: '$120.00' },
          { icon: Heart, label: 'Favorites', value: '12' },
          { icon: Settings, label: 'Account Settings', value: '' },
          { icon: HelpCircle, label: 'Help & Support', value: '' },
        ].map((item, idx) => (
          <div key={idx} className="flex items-center justify-between p-4 bg-[#1C1C24] rounded-2xl cursor-pointer hover:bg-[#2A2A35] transition-colors">
            <div className="flex items-center gap-3">
              <item.icon size={20} className="text-gray-400" />
              <span className="text-white font-medium">{item.label}</span>
            </div>
            <div className="flex items-center gap-2">
              {item.value && <span className="text-sm font-bold text-[#6C5CE7]">{item.value}</span>}
              <ChevronRight size={16} className="text-gray-500" />
            </div>
          </div>
        ))}
      </div>

      <div className="bg-[#1C1C24] p-4 rounded-2xl flex items-center justify-between mb-8">
        <div>
          <h4 className="text-white font-bold">Companion Mode</h4>
          <p className="text-xs text-gray-400">Switch account to earn</p>
        </div>
        <Switch />
      </div>

      <Button type="text" danger block size="large" className="bg-[#FF4D6D]/10 text-[#FF4D6D] font-bold h-14 rounded-2xl">
        <LogOut size={18} className="mr-2 inline" /> Log Out
      </Button>
    </div>
  );
};

export default Profile;