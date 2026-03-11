import React, { useState } from 'react';
import { Modal, Input, Button } from 'antd';
import { Star } from 'lucide-react';
import { Companion } from '@/types';

interface RatingModalProps {
  open?: boolean;
  onClose?: () => void;
  companion?: Companion;
}

const RatingModal: React.FC<RatingModalProps> = ({ open = false, onClose = () => {}, companion }) => {
  const [rating, setRating] = useState(0);
  const [hover, setHover] = useState(0);

  if (!companion) return null;

  return (
    <Modal
      data-cmp="RatingModal"
      open={open}
      onCancel={onClose}
      footer={null}
      destroyOnClose
      closeIcon={null}
      title={null}
      centered
      className="custom-rating-modal"
      width={360}
    >
      <div className="flex flex-col items-center pt-6 pb-2 text-center">
        <h2 className="text-2xl font-bold text-white mb-2">Session Ended</h2>
        <p className="text-gray-400 text-sm mb-6">How was your experience with {companion.name}?</p>
        
        <img src={companion.avatar} alt="comp" className="w-24 h-24 rounded-full object-cover mb-8 border-4 border-[#2A2A35]" />
        
        <div className="flex gap-2 mb-6">
          {[1, 2, 3, 4, 5].map((star) => (
            <button
              key={star}
              className="focus:outline-none transition-transform hover:scale-110"
              onMouseEnter={() => setHover(star)}
              onMouseLeave={() => setHover(rating)}
              onClick={() => setRating(star)}
            >
              <Star 
                size={32} 
                className={star <= (hover || rating) ? "text-yellow-400 fill-current" : "text-[#2A2A35]"} 
              />
            </button>
          ))}
        </div>

        <Input.TextArea 
          placeholder="Leave a review to help others..."
          className="bg-[#1C1C24] border-[#2A2A35] hover:border-[#6C5CE7] focus:border-[#6C5CE7] text-white rounded-xl mb-6 py-3"
          rows={4}
        />

        <div className="w-full flex gap-3">
          <Button size="large" className="flex-1 bg-transparent border-[#2A2A35] text-gray-400" onClick={onClose}>Skip</Button>
          <Button type="primary" size="large" className="flex-1 font-bold" onClick={onClose} disabled={rating === 0}>Submit</Button>
        </div>
      </div>
    </Modal>
  );
};

export default RatingModal;