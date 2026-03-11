import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button, Input } from 'antd';
import { Phone } from 'lucide-react';
import MobileFrame from '@/components/layout/MobileFrame';

const Login: React.FC = () => {
  const navigate = useNavigate();
  const [phone, setPhone] = useState('');

  const handleContinue = () => {
    if (phone.length > 5) navigate('/otp');
  };

  return (
    <MobileFrame>
      <div className="flex-1 flex flex-col p-6">
        <div className="flex-1 flex flex-col justify-center">
          <h1 className="text-3xl font-bold text-white mb-2">Welcome Back</h1>
          <p className="text-gray-400 mb-10">Enter your phone number to continue exploring the marketplace.</p>
          
          <div className="space-y-6">
            <Input 
              size="large" 
              placeholder="Phone Number" 
              prefix={<Phone size={18} className="text-gray-500 mr-2" />}
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="bg-[#1C1C24] border-[#2A2A35] hover:border-[#6C5CE7] focus:border-[#6C5CE7]"
            />
            
            <Button 
              type="primary" 
              block 
              size="large"
              className="font-semibold"
              onClick={handleContinue}
              disabled={phone.length < 5}
            >
              Continue
            </Button>
          </div>
          
          <div className="mt-8 text-center flex items-center justify-center space-x-4">
            <div className="h-px bg-[#2A2A35] flex-1"></div>
            <span className="text-gray-500 text-sm">Or connect with</span>
            <div className="h-px bg-[#2A2A35] flex-1"></div>
          </div>
          
          <div className="mt-6 flex gap-4">
            <Button className="flex-1 bg-[#1C1C24] border-[#2A2A35] hover:text-[#6C5CE7] text-white" size="large">Google</Button>
            <Button className="flex-1 bg-[#1C1C24] border-[#2A2A35] hover:text-[#6C5CE7] text-white" size="large">Apple</Button>
          </div>
        </div>
      </div>
    </MobileFrame>
  );
};

export default Login;