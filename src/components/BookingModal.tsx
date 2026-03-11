import React, { useState } from 'react';
import { Modal, Button, Calendar, Select } from 'antd';
import { Companion } from '@/types';
import { Video, Mic, MessageCircle, Clock, Calendar as CalIcon } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

interface BookingModalProps {
  open?: boolean;
  onClose?: () => void;
  companion?: Companion;
}

const BookingModal: React.FC<BookingModalProps> = ({ 
  open = false, 
  onClose = () => {},
  companion 
}) => {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [type, setType] = useState('video');
  const [duration, setDuration] = useState(30);
  
  if (!companion) return null;

  const handleNext = () => {
    if (step < 3) setStep(step + 1);
    else {
      // Complete booking
      setTimeout(() => {
        onClose();
        navigate('/main/bookings');
      }, 1000);
    }
  };

  const totalPrice = companion.services[type as keyof typeof companion.services] * duration;

  return (
    <Modal
      data-cmp="BookingModal"
      open={open}
      onCancel={onClose}
      footer={null}
      destroyOnClose
      closeIcon={<span className="text-gray-400">✕</span>}
      title={null}
      width={400}
      centered
      className="custom-booking-modal"
    >
      <div className="pt-4">
        <div className="flex justify-between items-center mb-6 px-2">
          {[1, 2, 3].map(s => (
            <div key={s} className="flex flex-col items-center flex-1 relative">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold z-10 ${step >= s ? 'bg-[#6C5CE7] text-white' : 'bg-[#2A2A35] text-gray-500'}`}>
                {s}
              </div>
              {s < 3 && <div className={`absolute top-4 left-1/2 w-full h-0.5 -z-0 ${step > s ? 'bg-[#6C5CE7]' : 'bg-[#2A2A35]'}`}></div>}
            </div>
          ))}
        </div>

        {step === 1 && (
          <div className="space-y-4 animate-in fade-in slide-in-from-bottom-4">
            <h3 className="text-xl font-bold text-white mb-4 text-center">Select Service</h3>
            
            <div 
              className={`p-4 rounded-xl border-2 cursor-pointer transition-all flex items-center justify-between ${type === 'video' ? 'border-[#6C5CE7] bg-[#6C5CE7]/10' : 'border-[#2A2A35] bg-[#1C1C24]'}`}
              onClick={() => setType('video')}
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-purple-500/20 flex items-center justify-center"><Video size={20} className="text-purple-400" /></div>
                <div>
                  <h4 className="text-white font-semibold">Video Call</h4>
                  <p className="text-gray-400 text-sm">${companion.services.video}/min</p>
                </div>
              </div>
              <div className={`w-5 h-5 rounded-full border-2 ${type === 'video' ? 'border-[#6C5CE7] bg-[#6C5CE7]' : 'border-gray-500'}`}></div>
            </div>

            <div 
              className={`p-4 rounded-xl border-2 cursor-pointer transition-all flex items-center justify-between ${type === 'voice' ? 'border-[#FF4D6D] bg-[#FF4D6D]/10' : 'border-[#2A2A35] bg-[#1C1C24]'}`}
              onClick={() => setType('voice')}
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-[#FF4D6D]/20 flex items-center justify-center"><Mic size={20} className="text-[#FF4D6D]" /></div>
                <div>
                  <h4 className="text-white font-semibold">Voice Call</h4>
                  <p className="text-gray-400 text-sm">${companion.services.voice}/min</p>
                </div>
              </div>
              <div className={`w-5 h-5 rounded-full border-2 ${type === 'voice' ? 'border-[#FF4D6D] bg-[#FF4D6D]' : 'border-gray-500'}`}></div>
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-4 animate-in fade-in slide-in-from-bottom-4">
            <h3 className="text-xl font-bold text-white mb-2 text-center">Schedule Details</h3>
            
            <div className="bg-[#1C1C24] p-4 rounded-xl border border-[#2A2A35]">
              <div className="flex items-center gap-2 mb-2 text-gray-300">
                <CalIcon size={16} /> <span className="text-sm font-medium">Select Date & Time</span>
              </div>
              <div className="grid grid-cols-2 gap-2 mt-4">
                <div className="bg-[#2A2A35] p-3 rounded-lg text-center text-white border border-[#6C5CE7]">Today, 14:00</div>
                <div className="bg-[#0F0F14] p-3 rounded-lg text-center text-gray-400">Today, 15:00</div>
                <div className="bg-[#0F0F14] p-3 rounded-lg text-center text-gray-400">Tomorrow, 10:00</div>
                <div className="bg-[#0F0F14] p-3 rounded-lg text-center text-gray-400">Custom...</div>
              </div>
            </div>

            <div className="bg-[#1C1C24] p-4 rounded-xl border border-[#2A2A35] mt-4">
              <div className="flex items-center gap-2 mb-2 text-gray-300">
                <Clock size={16} /> <span className="text-sm font-medium">Duration (Minutes)</span>
              </div>
              <Select 
                value={duration}
                onChange={setDuration}
                className="w-full mt-2"
                options={[
                  { value: 15, label: '15 Minutes' },
                  { value: 30, label: '30 Minutes' },
                  { value: 60, label: '1 Hour' },
                ]}
              />
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="space-y-4 animate-in fade-in slide-in-from-bottom-4">
            <h3 className="text-xl font-bold text-white mb-4 text-center">Review & Pay</h3>
            
            <div className="bg-[#1C1C24] p-4 rounded-xl border border-[#2A2A35] mb-4">
              <div className="flex items-center gap-3 pb-4 border-b border-[#2A2A35] mb-4">
                <img src={companion.avatar} alt="comp" className="w-12 h-12 rounded-full object-cover" />
                <div>
                  <h4 className="text-white font-bold">{companion.name}</h4>
                  <p className="text-gray-400 text-sm capitalize">{type} Session</p>
                </div>
              </div>
              
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-400">Date</span>
                  <span className="text-white">Today, 14:00</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">Duration</span>
                  <span className="text-white">{duration} min</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">Rate</span>
                  <span className="text-white">${companion.services[type as keyof typeof companion.services]}/min</span>
                </div>
              </div>
            </div>

            <div className="flex justify-between items-center text-lg font-bold bg-[#6C5CE7]/10 p-4 rounded-xl text-white border border-[#6C5CE7]/30">
              <span>Total</span>
              <span className="text-[#6C5CE7]">${totalPrice.toFixed(2)}</span>
            </div>
          </div>
        )}

        <Button 
          type="primary" 
          block 
          size="large" 
          className="mt-6 font-bold"
          onClick={handleNext}
        >
          {step === 3 ? 'Confirm & Book' : 'Continue'}
        </Button>
      </div>
    </Modal>
  );
};

export default BookingModal;