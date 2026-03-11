export interface User {
  id: string;
  name: string;
  phone: string;
  avatar: string;
  isPremium: boolean;
}

export interface Companion {
  id: string;
  name: string;
  avatar: string;
  rating: number;
  reviewsCount: number;
  bio: string;
  location: string;
  tags: string[];
  isOnline: boolean;
  services: {
    chat: number; // price per minute or session
    voice: number;
    video: number;
  };
  features: string[];
}

export interface Message {
  id: string;
  senderId: string;
  text: string;
  timestamp: string;
  isRead: boolean;
}

export interface Booking {
  id: string;
  companionId: string;
  type: 'chat' | 'voice' | 'video';
  date: string;
  time: string;
  duration: number; // minutes
  status: 'pending' | 'accepted' | 'completed' | 'rejected';
  totalPrice: number;
}