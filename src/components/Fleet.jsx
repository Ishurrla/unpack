import React from 'react';
import { ChevronRight } from 'lucide-react';
import deliveryman from '../assets/images/Delivery Man 1.png';

export default function Fleet() {
  return (
    <section className="relative overflow-hidden">
      
      {/* New Geometric Background */}
      <div className="absolute inset-0 w-full h-full overflow-hidden">
        {/* Orange rectangle - left side */}
        <div 
          className="absolute top-0 left-0 w-full h-full bg-[#ff6347] z-[1]" 
          style={{ clipPath: 'polygon(100% 30%, 0 0, 0 100%, 100% 100%)' }}
        ></div>
        
        {/* Black shape - right side */}
        <div 
          className="absolute top-0 right-0 w-full h-full bg-[#2a2a2a] z-[2]" 
          style={{ clipPath: 'polygon(0 30%, 100% 0, 100% 100%, 0 100%)' }}
        ></div>
      </div>

      {/* Mobile Layout */}
      <div className="relative px-5 py-14 z-10 md:hidden">
        <div className="max-w-md mx-auto">
          {/* First line of text */}
          <h2 className="text-2xl font-semibold text-white leading-tight -mb-6">
            OUR FLEET IS READY TO SHIP
          </h2>
          
          <div className="flex items-end justify-between gap-4">
            {/* Second line of text and button */}
            <div>
              <h2 className="text-2xl font-semibold text-red-500 leading-tight -mb-16">
                WORLDWIDE
              </h2>
              
              <button className="flex items-center gap-3 text-white hover:text-red-400 transition-colors mt-16 -mb-2">
                <span className="text-sm font-semibold">CALL US NOW</span>
                <div className="bg-red-500 rounded-full p-2">
                  <ChevronRight size={16} strokeWidth={3} />
                </div>
              </button>
            </div>
            
            {/* Delivery man - small, at bottom */}
            <div className="w-34 -mb-14 -mt-2 flex-shrink-0">
              <img 
                src={deliveryman}
                alt="Delivery man"
                className="w-full h-auto object-contain"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Tablet Layout */}
      <div className="hidden md:block lg:hidden relative px-8 pt-12 pb-5 z-10">
        <div className="max-w-4xl mx-auto">
          <div className="flex items-end justify-between gap-8">
            {/* Text and button */}
            <div className="flex-1 mb-8 mt-16">
              <h2 className="text-5xl font-semibold text-white leading-tight mb-8">
                OUR FLEET IS READY TO<br />
                SHIP <span className="text-red-500">WORLDWIDE</span>
              </h2>
              
              <button className="flex items-center gap-4 text-white hover:text-red-400 transition-colors -mt-2">
                <span className="text-base font-semibold">CALL US NOW</span>
                <div className="bg-red-500 rounded-full p-3">
                  <ChevronRight size={20} strokeWidth={3} className="w-5 h-5" />
                </div>
              </button>
            </div>
            
            {/* Delivery man - medium, cap extends above */}
            <div className="w-112 -mb-5 -mt-5 flex-shrink-0">
              <img 
                src={deliveryman}
                alt="Delivery man"
                className="w-full h-auto object-contain"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Desktop Layout */}
      <div className="hidden lg:block relative px-16 pt-20 py-10 z-10">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-end justify-between gap-16">
            {/* Text and button */}
            <div className="flex-1">
              <h2 className="text-6xl font-semibold text-white leading-tight mb-10">
                OUR FLEET IS READY TO SHIP{" "}
                <span className="text-red-500">WORLDWIDE</span>
              </h2>
              
              <button className="flex items-center gap-5 text-white hover:text-red-400 transition-colors -mt-8">
                <span className="text-lg font-semibold">CALL US NOW</span>
                <div className="bg-red-500 rounded-full p-4">
                  <ChevronRight size={24} strokeWidth={3} className="w-6 h-6" />
                </div>
              </button>
            </div>
            
            {/* Delivery man - large, head extends above */}
            <div className="w-140 -mb-18 -mt-18 flex-shrink-0">
              <img 
                src={deliveryman}
                alt="Delivery man"
                className="w-full h-auto object-contain"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}