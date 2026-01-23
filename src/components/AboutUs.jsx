import React from 'react';
import aboutusimg from '../assets/images/about.svg';

export default function AboutUs() {
  return (
    <section id="about" className="px-5 py-16 md:px-8 md:py-20 lg:px-16 lg:py-24">
      <div className="max-w-6xl mx-auto lg:max-w-7xl">
        <div className="md:flex md:gap-12 md:items-center lg:gap-16">
          {/* Image with experience badge */}
          <div className="relative mb-8 md:mb-0 md:flex-1">
            <img 
              src={aboutusimg}
              alt="Delivery person" 
              className="w-full rounded-lg"
            />
            <div className="absolute -bottom-2 -right-2 bg-red-500 text-white px-5 py-3 flex items-center gap-3 md:px-6 md:py-4 lg:px-8 lg:py-6">
              <div className="text-5xl font-semibold leading-none md:text-6xl lg:text-7xl">23</div>
              <div className="text-xs font-semibold leading-tight uppercase md:text-sm lg:text-base">
                YEARS<br/>OF<br/>EXPERIENCE
              </div>
            </div>
          </div>
          
          {/* Content */}
          <div className="md:flex-1">
            <div className="mb-4 md:mb-6 lg:mb-8">
              <div className="flex items-center gap-3 mb-3 md:mb-4 lg:mb-5">
                <div className="w-12 h-px bg-red-500 md:w-16 lg:w-20"></div>
                <h3 className="text-red-500 text-sm font-medium tracking-wider md:text-base lg:text-lg">ABOUT US</h3>
              </div>
              <h2 className="text-3xl md:text-5xl font-bold mb-4 md:mb-6 md:leading-tight lg:text-6xl lg:mb-8 lg:leading-tight">
                TRANSPORT & <span className="text-red-500">LOGISTICS</span>
              </h2>
            </div>
            
            <p className="text-gray-600 text-sm leading-relaxed mb-4 md:text-base md:leading-relaxed md:mb-6 lg:text-lg lg:leading-relaxed lg:mb-8">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate.
            </p>
            
            <p className="text-gray-600 text-sm leading-relaxed mb-8 md:text-base md:leading-relaxed md:mb-10 lg:text-lg lg:leading-relaxed lg:mb-12">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
            </p>
            
            {/* Social Icons */}
            <div className="flex gap-4 justify-end md:gap-5 lg:gap-6">
              <a href="#" className="w-12 h-12 border-2 border-gray-300 rounded-full flex items-center justify-center text-gray-400 hover:border-red-500 hover:text-red-500 transition-colors md:w-14 md:h-14 lg:w-16 lg:h-16">
                <svg className="w-5 h-5 md:w-6 md:h-6 lg:w-7 lg:h-7" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M23 3a10.9 10.9 0 01-3.14 1.53 4.48 4.48 0 00-7.86 3v1A10.66 10.66 0 013 4s-4 9 5 13a11.64 11.64 0 01-7 2c9 5 20 0 20-11.5a4.5 4.5 0 00-.08-.83A7.72 7.72 0 0023 3z"/>
                </svg>
              </a>
              <a href="#" className="w-12 h-12 border-2 border-gray-300 rounded-full flex items-center justify-center text-gray-400 hover:border-red-500 hover:text-red-500 transition-colors md:w-14 md:h-14 lg:w-16 lg:h-16">
                <svg className="w-5 h-5 md:w-6 md:h-6 lg:w-7 lg:h-7" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z"/>
                </svg>
              </a>
              <a href="#" className="w-12 h-12 border-2 border-gray-300 rounded-full flex items-center justify-center text-gray-400 hover:border-red-500 hover:text-red-500 transition-colors md:w-14 md:h-14 lg:w-16 lg:h-16">
                <svg className="w-5 h-5 md:w-6 md:h-6 lg:w-7 lg:h-7" fill="currentColor" viewBox="0 0 24 24">
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
                  <path fill="white" d="M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37zm1.5-4.87h.01"/>
                </svg>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}