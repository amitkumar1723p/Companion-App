import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button, Input } from 'antd';
import { ChevronLeft } from 'lucide-react';
import MobileFrame from '@/components/layout/MobileFrame';

const Otp: React.FC = () => {
  const navigate = useNavigate();
  const [code, setCode] = useState('');

  const handleVerify = () => {
    navigate('/main/explore');
  };

  return (
    <MobileFrame>
      <div className="flex-1 flex flex-col p-6">
        <button onClick={() => navigate(-1)} className="w-10 h-10 rounded-full bg-[#1C1C24] flex items-center justify-center text-white mb-8">
          <ChevronLeft size={20} />
        </button>
        
        <h1 className="text-3xl font-bold text-white mb-2">Verification</h1>
        <p className="text-gray-400 mb-10">We've sent a 4-digit code to your phone.</p>
        
        <div className="flex justify-between gap-4 mb-10">
          {[1, 2, 3, 4].map((i) => (
            <Input 
              key={i}
              maxLength={1}
              className="w-16 h-16 text-center text-2xl font-bold bg-[#1C1C24] border-[#2A2A35] focus:border-[#6C5CE7]"
              onChange={(e) => {
                if (e.target.value && i === 4) setCode('1234');
              }}
            />
          ))}
        </div>
        
        <Button 
          type="primary" 
          block 
          size="large"
          className="font-semibold mt-auto mb-4"
          onClick={handleVerify}
        >
          Verify
        </Button>
        <p className="text-center text-gray-500 text-sm">
          Didn't receive code? <span className="text-[#6C5CE7] font-medium">Resend</span>
        </p>
      </div>
    </MobileFrame>
  );
};

export default Otp;