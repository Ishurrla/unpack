import React from 'react';
import { ChevronRight } from 'lucide-react';
import heroBg from '../assets/images/truck.png';

export default function Hero() {
  return (
    <section className="relative text-white pb-18 md:pb-34 lg:pb-42">
      {/* Three-layer Geometric Background */}
      <div className="absolute inset-0 w-full h-full overflow-hidden">
        {/* Black shape - z-[2] - Mobile */}
        <div 
          className="absolute top-0 left-0 w-full h-full bg-[#2a2a2a] z-[2] md:hidden" 
          style={{ clipPath: 'polygon(100% 85%, 0 100%, 0 0, 100% 0)' }}
        ></div>
        
        {/* Black shape - z-[2] - Tablet */}
        <div 
          className="absolute top-0 left-0 w-full h-full bg-[#2a2a2a] z-[2] hidden md:block lg:hidden" 
          style={{ clipPath: 'polygon(100% 88%, 0 100%, 0 0, 100% 0)' }}
        ></div>

        {/* Black shape - z-[2] - Desktop */}
        <div 
          className="absolute top-0 left-0 w-full h-full bg-[#2a2a2a] z-[2] hidden lg:block" 
          style={{ clipPath: 'polygon(100% 80%, 0 100%, 0 0, 100% 0)' }}
        ></div>
        
        {/* Orange rectangle - z-[1] - Mobile */}
        <div 
          className="absolute top-0 right-0 w-full h-full bg-[#ff6347] z-[1] md:hidden" 
          style={{ clipPath: 'polygon(0 90%, 100% 100%, 100% 0, 0 0)' }}
        ></div>

        {/* Orange rectangle - z-[1] - Tablet */}
        <div 
          className="absolute top-0 right-0 w-full h-full bg-[#ff6347] z-[1] hidden md:block lg:hidden" 
          style={{ clipPath: 'polygon(0 88%, 100% 100%, 100% 0, 0 0)' }}
        ></div>

        {/* Orange rectangle - z-[1] - Desktop */}
        <div 
          className="absolute top-0 right-0 w-full h-full bg-[#ff6347] z-[1] hidden lg:block" 
          style={{ clipPath: 'polygon(0 85%, 100% 100%, 100% 0, 0 0)' }}
        ></div>

        {/* Gray rectangle - z-[3] (for truck image) - Mobile */}
        <div 
          className="absolute top-0 left-0 w-full h-full bg-[#2a2a2a] z-[3] md:hidden" 
          style={{ clipPath: 'polygon(100% 90%, 0 100%, 0 0, 100% 0)' }}
        ></div>

        {/* Gray rectangle - z-[3] (for truck image) - Tablet */}
        <div 
          className="absolute top-0 left-0 w-full h-full bg-gray-800 z-[3] hidden md:block lg:hidden" 
          style={{ clipPath: 'polygon(100% 88%, 0 100%, 0 0, 100% 0)' }}
        ></div>

        {/* Gray rectangle - z-[3] (for truck image) - Desktop */}
        <div 
          className="absolute top-0 left-0 w-full h-full bg-gray-800 z-[3] hidden lg:block" 
          style={{ clipPath: 'polygon(100% 80%, 0 100%, 0 0, 100% 0)' }}
        ></div>
      </div>

      {/* Background image overlay on gray section - Mobile */}
      <div 
        className="absolute inset-0 bg-cover bg-bottom z-[4] opacity-30 md:hidden" 
        style={{
          backgroundImage: `url(${heroBg})`,
          clipPath: 'polygon(100% 90%, 0 100%, 0 0, 100% 0)'
        }}
      ></div>

      {/* Background image overlay on gray section - Tablet */}
      <div 
        className="absolute inset-0 bg-cover bg-center z-[4] opacity-30 hidden md:block lg:hidden" 
        style={{
          backgroundImage: `url(${heroBg})`,
          clipPath: 'polygon(100% 88%, 0 100%, 0 0, 100% 0)'
        }}
      ></div>

      {/* Background image overlay on gray section - Desktop */}
      <div 
        className="absolute inset-0 bg-cover bg-center z-[4] opacity-30 hidden lg:block" 
        style={{
          backgroundImage: `url(${heroBg})`,
          clipPath: 'polygon(100% 80%, 0 100%, 0 0, 100% 0)'
        }}
      ></div>
      
      {/* Content */}
      <div className="relative px-5 pt-12 pb-20 md:px-8 md:pt-16 md:pb-32 lg:px-16 lg:pt-24 lg:pb-40 z-[5]">
        <div className="max-w-6xl mx-auto lg:max-w-7xl">
          <div className="md:flex md:items-center md:justify-between">
            {/* Left Content */}
            <div className="text-center md:text-left md:flex-1 lg:max-w-2xl">
              {/* Top text with line before */}
              <div className="flex items-center justify-center md:justify-start gap-3 mb-6 md:mb-8 lg:mb-10">
                <div className="w-16 h-px bg-white md:w-20 lg:w-24"></div>
                <p className="text-white text-xs font-medium tracking-widest md:text-sm lg:text-base">
                  FAST & SECURE MOVE
                </p>
              </div>
              
              <h1 className="text-5xl md:text-6xl font-semibold mb-6 md:mb-10 leading-tight md:leading-tight lg:text-7xl lg:mb-12 lg:leading-tight">
                MOVING WAS<br />NEVER<br />
                <span className="text-red-500">SO EASY</span>
              </h1>
              
              <div className="flex items-center justify-center md:justify-start gap-4 mb-12 md:mb-0 lg:gap-5">
                <span className="text-white font-semibold text-base md:text-lg lg:text-xl">GET STARTED</span>
                <button className="bg-red-500 rounded-full p-2.5 hover:bg-red-600 transition-colors md:p-3 lg:p-4">
                  <ChevronRight size={20} strokeWidth={3} className="text-white md:w-6 md:h-6 lg:w-7 lg:h-7" />
                </button>
              </div>
            </div>

            {/* Right Stats */}
            <div className="flex justify-center gap-12 md:flex-col md:gap-10 md:items-end lg:gap-14">
              <div className="text-center md:text-right">
                <div className="text-red-500 text-xs font-medium mb-2 tracking-wide md:text-sm md:mb-3 lg:text-base lg:mb-4">RELOCATION</div>
                <div className="text-4xl md:text-6xl font-semibold lg:text-7xl">80<span className="text-red-500 text-2xl ml-1 md:text-3xl lg:text-4xl">+</span></div>
              </div>
              <div className="text-center md:text-right">
                <div className="text-red-500 text-xs font-medium mb-2 tracking-wide md:text-sm md:mb-3 lg:text-base lg:mb-4">CLIENT</div>
                <div className="text-4xl md:text-6xl font-semibold lg:text-7xl">12<span className="text-red-500 text-2xl ml-1 md:text-3xl lg:text-4xl">K</span></div>
              </div>
              <div className="text-center md:text-right">
                <div className="text-red-500 text-xs font-medium mb-2 tracking-wide md:text-sm md:mb-3 lg:text-base lg:mb-4">MOVING HOUSE</div>
                <div className="text-4xl md:text-6xl font-semibold lg:text-7xl">150<span className="text-red-500 text-2xl ml-1 md:text-3xl lg:text-4xl">+</span></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}