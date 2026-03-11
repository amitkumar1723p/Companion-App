import React from 'react';
import { Drawer, Button, Slider, Checkbox, Radio, Space } from 'antd';
import { SlidersHorizontal } from 'lucide-react';

interface FilterDrawerProps {
  open?: boolean;
  onClose?: () => void;
}

const FilterDrawer: React.FC<FilterDrawerProps> = ({ open = false, onClose = () => {} }) => {
  return (
    <Drawer
      data-cmp="FilterDrawer"
      title={<span className="text-white font-bold">Filters</span>}
      placement="bottom"
      onClose={onClose}
      open={open}
      height={500}
      className="rounded-t-3xl overflow-hidden"
      closeIcon={<span className="text-gray-400">✕</span>}
      styles={{ body: { paddingBottom: 80 } }}
    >
      <div className="space-y-6">
        <div>
          <h4 className="text-gray-400 font-medium mb-3">Price Range ($/min)</h4>
          <Slider range defaultValue={[1, 5]} max={10} trackStyle={[{ backgroundColor: '#6C5CE7' }]} />
          <div className="flex justify-between text-xs text-gray-500 font-medium">
            <span>$0</span>
            <span>$10+</span>
          </div>
        </div>
        
        <div className="h-px w-full bg-[#2A2A35]"></div>
        
        <div>
          <h4 className="text-gray-400 font-medium mb-3">Service Type</h4>
          <Radio.Group defaultValue="all" className="w-full">
            <Space direction="vertical" className="w-full">
              <Radio value="all"><span className="text-white">All Services</span></Radio>
              <Radio value="video"><span className="text-white">Video Call</span></Radio>
              <Radio value="voice"><span className="text-white">Voice Call</span></Radio>
              <Radio value="chat"><span className="text-white">Text Chat</span></Radio>
            </Space>
          </Radio.Group>
        </div>
        
        <div className="h-px w-full bg-[#2A2A35]"></div>
        
        <div>
          <h4 className="text-gray-400 font-medium mb-3">Sort By</h4>
          <Space direction="vertical" className="w-full text-white">
            <Checkbox><span className="text-white">Highest Rated</span></Checkbox>
            <Checkbox><span className="text-white">Online Now</span></Checkbox>
            <Checkbox><span className="text-white">Newest Additions</span></Checkbox>
          </Space>
        </div>
      </div>
      
      <div className="absolute bottom-0 left-0 right-0 p-4 bg-[#1C1C24] border-t border-[#2A2A35] flex gap-4">
        <Button size="large" className="bg-[#2A2A35] border-none text-white w-1/3" onClick={onClose}>Reset</Button>
        <Button type="primary" size="large" className="flex-1" onClick={onClose}>Apply Filters</Button>
      </div>
    </Drawer>
  );
};

export default FilterDrawer;