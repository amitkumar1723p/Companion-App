import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import MobileFrame from '@/components/layout/MobileFrame';
import { Sparkles } from 'lucide-react';

const Splash: React.FC = () => {
  const navigate = useNavigate();

  useEffect(() => {
    const timer = setTimeout(() => {
      navigate('/login');
    }, 2000);
    return () => clearTimeout(timer);
  }, [navigate]);

  return (
    <MobileFrame>
      <div className="flex-1 flex flex-col items-center justify-center bg-gradient-to-b from-[#1C1C24] to-[#0F0F14]">
        <div className="w-24 h-24 rounded-full bg-gradient-to-tr from-[#6C5CE7] to-[#FF4D6D] flex items-center justify-center animate-pulse shadow-[0_0_40px_rgba(108,92,231,0.4)]">
          <Sparkles size={40} className="text-white" />
        </div>
        <h1 className="text-3xl font-bold mt-8 text-white tracking-widest">AURA</h1>
        <p className="text-gray-400 mt-2 text-sm">Your Virtual Companion</p>
      </div>
    </MobileFrame>
  );
};

export default Splash;