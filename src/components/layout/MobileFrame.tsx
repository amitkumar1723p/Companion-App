import React from 'react';

interface MobileFrameProps {
  children: React.ReactNode;
}

const MobileFrame: React.FC<MobileFrameProps> = ({ children }) => {
  return (
    <div data-cmp="MobileFrame" className="min-h-screen w-full bg-zinc-950 flex justify-center items-center p-0 md:p-4 lg:p-8">
      <div className="w-full max-w-[480px] h-[100dvh] md:h-[90vh] md:rounded-[3rem] md:border-[8px] border-[#2A2A35] bg-[#0F0F14] relative overflow-hidden flex flex-col shadow-2xl overflow-y-auto hide-scrollbar">
        {children}
      </div>
    </div>
  );
};

export default MobileFrame;