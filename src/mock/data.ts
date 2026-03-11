import { Companion, User, Message, Booking } from '../types';

export const currentUser: User = {
  id: 'u1',
  name: 'Alex Traveler',
  phone: '+1 234 567 8900',
  avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150&h=150&fit=crop',
  isPremium: false,
};

export const companions: Companion[] = [
  {
    id: 'c1',
    name: 'Elena Rostova',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=400&fit=crop',
    rating: 4.9,
    reviewsCount: 124,
    bio: 'Professional listener and gamer. Let\'s chat about life, universe, and everything in between!',
    location: 'New York, US',
    tags: ['Gamer', 'Listener', 'Movies'],
    isOnline: true,
    services: { chat: 0.5, voice: 1.5, video: 3.0 },
    features: ['Instant Booking', 'Fluent English', 'Verified ID']
  },
  {
    id: 'c2',
    name: 'Marcus Chen',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=400&fit=crop',
    rating: 4.7,
    reviewsCount: 89,
    bio: 'Tech enthusiast and fitness coach. Need motivation or just someone to vent to? I am here.',
    location: 'London, UK',
    tags: ['Fitness', 'Tech', 'Music'],
    isOnline: false,
    services: { chat: 0.3, voice: 1.0, video: 2.5 },
    features: ['Mentorship', 'Casual Chat']
  },
  {
    id: 'c3',
    name: 'Sophia Loren',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&h=400&fit=crop',
    rating: 5.0,
    reviewsCount: 256,
    bio: 'Art historian and travel lover. I can guide you through virtual museum tours or practice languages with you.',
    location: 'Rome, Italy',
    tags: ['Art', 'Travel', 'Languages'],
    isOnline: true,
    services: { chat: 0.8, voice: 2.0, video: 4.5 },
    features: ['Premium Member', 'Language Tutor']
  }
];

export const mockMessages: Record<string, Message[]> = {
  'c1': [
    { id: 'm1', senderId: 'c1', text: 'Hey Alex! Looking forward to our session.', timestamp: '10:00 AM', isRead: true },
    { id: 'm2', senderId: 'u1', text: 'Hi Elena! Me too.', timestamp: '10:02 AM', isRead: true },
  ]
};

export const mockBookings: Booking[] = [
  {
    id: 'b1',
    companionId: 'c1',
    type: 'video',
    date: '2023-11-15',
    time: '14:00',
    duration: 30,
    status: 'accepted',
    totalPrice: 90
  },
  {
    id: 'b2',
    companionId: 'c2',
    type: 'voice',
    date: '2023-11-10',
    time: '18:00',
    duration: 15,
    status: 'completed',
    totalPrice: 15
  }
];