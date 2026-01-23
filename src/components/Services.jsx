import React from 'react';
import serviceimg from '../assets/images/Mask-group 3.svg';

export default function Services() {
  return (
    <section id="service" className="relative px-5 py-16 md:px-8 md:py-20 lg:px-16 lg:py-28">
      {/* Background image */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-gray-800" 
        style={{
          backgroundImage: serviceimg ? `url(${serviceimg})` : 'none',
        }}
      >
        <div className="absolute inset-0 bg-gray-900/75 md:bg-transparent"></div>
      </div>
      
      <div className="relative max-w-6xl mx-auto lg:max-w-7xl">
        {/* Header */}
        <div className="text-center mb-12 md:mb-16 lg:mb-20">
          <div className="flex items-center justify-center gap-3 mb-4 md:mb-5 lg:mb-6">
            <div className="w-12 h-px bg-red-500 md:w-16 lg:w-20"></div>
            <h3 className="text-red-500 text-xs font-medium tracking-widest md:text-sm lg:text-base">OUR SERVICE</h3>
          </div>
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-2 md:leading-tight lg:text-6xl lg:leading-tight">
            PRECISE &<br/>
            <span className="text-red-500">HARDWORKING</span>
          </h2>
        </div>
        
        <div className="space-y-6 md:flex md:gap-8 md:space-y-0 md:items-stretch lg:gap-10">
          {/* World Moving - White Card */}
          <div className="bg-white rounded-lg p-6 text-center shadow-lg md:flex-1 md:p-8 lg:p-10">
            <div className="w-16 h-16 bg-gray-900 rounded-full flex items-center justify-center mx-auto mb-4 -mt-12 md:w-20 md:h-20 md:-mt-16 md:mb-6 lg:w-24 lg:h-24 lg:-mt-20 lg:mb-8">
              <svg className="w-8 h-8 text-white md:w-10 md:h-10 lg:w-12 lg:h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <circle cx="12" cy="12" r="10" strokeWidth="2"/>
                <path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" strokeWidth="2"/>
              </svg>
            </div>
            <h3 className="text-xl font-bold mb-3 text-gray-900 md:text-2xl md:mb-4 lg:text-2xl lg:mb-5">WORLD MOVING</h3>
            <p className="text-gray-600 text-sm leading-relaxed mb-4 md:text-base md:mb-6 lg:text-lg lg:leading-relaxed lg:mb-8">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor.
            </p>
            <button className="text-gray-400 text-sm font-medium hover:text-red-500 transition-colors md:text-base lg:text-lg">
              GET STARTED
            </button>
          </div>

          {/* Storage Units - Orange Card */}
          <div className="bg-red-500 rounded-lg p-6 text-center shadow-lg md:flex-1 md:p-8 lg:p-10">
            <div className="w-16 h-16 bg-gray-900 rounded-full flex items-center justify-center mx-auto mb-4 -mt-12 md:w-20 md:h-20 md:-mt-16 md:mb-6 lg:w-24 lg:h-24 lg:-mt-20 lg:mb-8">
              <svg className="w-8 h-8 text-white md:w-10 md:h-10 lg:w-12 lg:h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <rect x="3" y="3" width="18" height="18" rx="2" strokeWidth="2"/>
                <path d="M3 9h18M9 21V9" strokeWidth="2"/>
              </svg>
            </div>
            <h3 className="text-xl font-bold mb-3 text-white md:text-2xl md:mb-4 lg:text-2xl lg:mb-5">STORAGE UNITS</h3>
            <p className="text-white text-sm leading-relaxed mb-4 md:text-base md:mb-6 lg:text-lg lg:leading-relaxed lg:mb-8">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor.
            </p>
            <button className="text-white text-sm font-medium hover:text-gray-900 transition-colors md:text-base lg:text-lg">
              GET STARTED
            </button>
          </div>

          {/* Moving Kits - White Card */}
          <div className="bg-white rounded-lg p-6 text-center shadow-lg md:flex-1 md:p-8 lg:p-10">
            <div className="w-16 h-16 bg-gray-900 rounded-full flex items-center justify-center mx-auto mb-4 -mt-12 md:w-20 md:h-20 md:-mt-16 md:mb-6 lg:w-24 lg:h-24 lg:-mt-20 lg:mb-8">
              <svg className="w-8 h-8 text-white md:w-10 md:h-10 lg:w-12 lg:h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <rect x="1" y="3" width="15" height="13" strokeWidth="2"/>
                <path d="M16 8a4 4 0 0 1 8 0v5H16V8z" strokeWidth="2"/>
                <circle cx="5.5" cy="18.5" r="2.5" strokeWidth="2"/>
                <circle cx="18.5" cy="18.5" r="2.5" strokeWidth="2"/>
              </svg>
            </div>
            <h3 className="text-xl font-bold mb-3 text-gray-900 md:text-2xl md:mb-4 lg:text-2xl lg:mb-5">MOVING KITS</h3>
            <p className="text-gray-600 text-sm leading-relaxed mb-4 md:text-base md:mb-6 lg:text-lg lg:leading-relaxed lg:mb-8">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor.
            </p>
            <button className="text-gray-400 text-sm font-medium hover:text-red-500 transition-colors md:text-base lg:text-lg">
              GET STARTED
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}