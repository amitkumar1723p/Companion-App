import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import MobileFrame from '@/components/layout/MobileFrame';
import BottomNav from '@/components/layout/BottomNav';

// Sub-pages
import Explore from './main/Explore';
import Bookings from './main/Bookings';
import Messages from './main/Messages';
import Profile from './main/Profile';

const MainLayout: React.FC = () => {
  return (
    <MobileFrame>
      <div className="flex-1 overflow-y-auto pb-24 hide-scrollbar">
        <Routes>
          <Route path="explore" element={<Explore />} />
          <Route path="bookings" element={<Bookings />} />
          <Route path="messages" element={<Messages />} />
          <Route path="profile" element={<Profile />} />
          <Route path="*" element={<Navigate to="explore" replace />} />
        </Routes>
      </div>
      <BottomNav />
    </MobileFrame>
  );
};

export default MainLayout;