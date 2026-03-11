import React, { useState } from 'react';
import { Input } from 'antd';
import { Search, SlidersHorizontal, Bell } from 'lucide-react';
import CompanionCard from '@/components/CompanionCard';
import FilterDrawer from '@/components/FilterDrawer';
import { companions } from '@/mock/data';

const Explore: React.FC = () => {
  const [filterOpen, setFilterOpen] = useState(false);

  return (
    <div className="p-6 h-full">
      <div className="flex justify-between items-center mb-6">
        <div>
          <p className="text-gray-400 text-sm">Location</p>
          <h2 className="text-white font-bold flex items-center">
            Global Universe <span className="ml-1 text-[#6C5CE7]">▾</span>
          </h2>
        </div>
        <div className="w-10 h-10 rounded-full bg-[#1C1C24] border border-[#2A2A35] flex items-center justify-center relative">
          <Bell size={20} className="text-gray-300" />
          <div className="absolute top-2 right-2 w-2 h-2 bg-[#FF4D6D] rounded-full border border-[#1C1C24]"></div>
        </div>
      </div>

      <div className="flex gap-3 mb-8">
        <Input 
          size="large"
          placeholder="Find companion by name or tag..." 
          prefix={<Search size={18} className="text-gray-500 mr-2" />}
          className="flex-1 bg-[#1C1C24] border-[#2A2A35] hover:border-[#6C5CE7] focus:border-[#6C5CE7] rounded-xl"
        />
        <button 
          onClick={() => setFilterOpen(true)}
          className="w-12 h-12 flex items-center justify-center bg-[#6C5CE7] rounded-xl text-white shadow-[0_4px_20px_rgba(108,92,231,0.3)]"
        >
          <SlidersHorizontal size={20} />
        </button>
      </div>

      <div className="flex flex-col gap-6">
        <div>
          <div className="flex justify-between items-end mb-4">
            <h3 className="text-xl font-bold text-white">Recommended</h3>
            <span className="text-[#6C5CE7] text-sm font-medium">See all</span>
          </div>
          <div className="grid grid-cols-1 gap-4">
            {companions.map(comp => (
              <CompanionCard key={comp.id} companion={comp} />
            ))}
          </div>
        </div>
      </div>

      <FilterDrawer open={filterOpen} onClose={() => setFilterOpen(false)} />
    </div>
  );
};

export default Explore;