import React from 'react';
import experienceimg from '../assets/images/Mask-group Tablet.png';

export default function OurExperience() {
  return (
    <section className="px-5 py-16 md:px-8 md:py-20 lg:px-16 lg:py-28">
      <div className="max-w-6xl mx-auto lg:max-w-7xl xl:max-w-[1400px]">
        {/* Header - Mobile/Tablet only */}
        <div className="text-center mb-12 md:text-left md:mb-16 lg:hidden">
          <div className="flex items-center justify-center gap-3 mb-4 md:justify-start md:mb-5">
            <div className="w-12 h-px bg-red-500 md:w-16"></div>
            <h3 className="text-red-500 text-xs font-medium tracking-widest md:text-sm">OUR EXPERIENCE</h3>
          </div>
          <h2 className="text-3xl md:text-5xl font-semibold md:leading-tight">
            LET THE NUMBERS<br/>
            <span className="text-red-500">SPEAK</span>
          </h2>
        </div>

        <div className="md:flex md:gap-12 md:items-start lg:gap-16 xl:gap-20">
          {/* Stats column with header */}
          <div className="md:flex-1 mt-24">
            {/* Header - Desktop only, aligned with stats */}
            <div className="hidden lg:block lg:mb-12 xl:mb-16 lg:text-right">
              <div className="flex items-center justify-end gap-3 mb-6 xl:mb-8">
                <h3 className="text-red-500 text-base xl:text-lg font-medium tracking-widest">OUR EXPERIENCE</h3>
                <div className="w-20 xl:w-24 h-px bg-red-500"></div>
              </div>
              <h2 className="text-6xl xl:text-7xl font-semibold leading-tight xl:leading-tight">
                <span className="whitespace-nowrap">LET THE NUMBERS</span><br/>
                <span className="text-red-500">SPEAK</span>
              </h2>
            </div>

            {/* Stats bars */}
            <div className="space-y-6 mb-12 md:mb-0 md:space-y-8 lg:space-y-10 xl:space-y-12">
              {/* Warehousing */}
              <div className="flex items-center gap-4 md:gap-6 lg:gap-8 xl:gap-10">
                <div className="w-12 h-12 flex-shrink-0 md:w-14 md:h-14 lg:w-16 lg:h-16 xl:w-20 xl:h-20">
                  <svg className="w-full h-full text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <rect x="3" y="10" width="18" height="11" strokeWidth="1.5"/>
                    <path d="M3 10l9-7 9 7M8 21v-7h8v7" strokeWidth="1.5"/>
                  </svg>
                </div>
                <div className="flex-1">
                  <div className="flex justify-between mb-2 md:mb-3 lg:mb-4 xl:mb-5">
                    <span className="text-sm font-medium text-gray-700 md:text-base md:font-semibold lg:text-lg lg:font-semibold xl:text-xl">WAREHOUSING</span>
                    <span className="text-sm font-semibold text-gray-900 md:text-lg md:font-semibold lg:text-xl lg:font-semibold xl:text-2xl">90%</span>
                  </div>
                  <div className="h-2 bg-gray-200 rounded-full overflow-hidden md:h-3 lg:h-4 xl:h-5">
                    <div className="h-full bg-gray-900" style={{width: '90%'}}></div>
                  </div>
                </div>
              </div>

              {/* Packaging */}
              <div className="flex items-center gap-4 md:gap-6 lg:gap-8 xl:gap-10">
                <div className="w-12 h-12 flex-shrink-0 md:w-14 md:h-14 lg:w-16 lg:h-16 xl:w-20 xl:h-20">
                  <svg className="w-full h-full text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <rect x="3" y="3" width="18" height="18" strokeWidth="1.5"/>
                    <path d="M3 9h18M9 3v18" strokeWidth="1.5"/>
                  </svg>
                </div>
                <div className="flex-1">
                  <div className="flex justify-between mb-2 md:mb-3 lg:mb-4 xl:mb-5">
                    <span className="text-sm font-medium text-gray-700 md:text-base md:font-semibold lg:text-lg lg:font-semibold xl:text-xl">PACKAGING</span>
                    <span className="text-sm font-semibold text-gray-900 md:text-lg md:font-semibold lg:text-xl lg:font-semibold xl:text-2xl">83%</span>
                  </div>
                  <div className="h-2 bg-gray-200 rounded-full overflow-hidden md:h-3 lg:h-4 xl:h-5">
                    <div className="h-full bg-gray-400" style={{width: '83%'}}></div>
                  </div>
                </div>
              </div>

              {/* Shipping */}
              <div className="flex items-center gap-4 md:gap-6 lg:gap-8 xl:gap-10">
                <div className="w-12 h-12 flex-shrink-0 md:w-14 md:h-14 lg:w-16 lg:h-16 xl:w-20 xl:h-20">
                  <svg className="w-full h-full text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <rect x="1" y="6" width="15" height="10" strokeWidth="1.5"/>
                    <path d="M16 11h4l2 3v2h-2M16 16h6" strokeWidth="1.5"/>
                    <circle cx="6" cy="19" r="2" strokeWidth="1.5"/>
                    <circle cx="18" cy="19" r="2" strokeWidth="1.5"/>
                  </svg>
                </div>
                <div className="flex-1">
                  <div className="flex justify-between mb-2 md:mb-3 lg:mb-4 xl:mb-5">
                    <span className="text-sm font-medium text-gray-700 md:text-base md:font-semibold lg:text-lg lg:font-semibold xl:text-xl">SHIPPING</span>
                    <span className="text-sm font-semibold text-gray-900 md:text-lg md:font-semibold lg:text-xl lg:font-semibold xl:text-2xl">95%</span>
                  </div>
                  <div className="h-2 bg-gray-200 rounded-full overflow-hidden md:h-3 lg:h-4 xl:h-5">
                    <div className="h-full bg-gray-900" style={{width: '95%'}}></div>
                  </div>
                </div>
              </div>

              {/* Reliability */}
              <div className="flex items-center gap-4 md:gap-6 lg:gap-8 xl:gap-10">
                <div className="w-12 h-12 flex-shrink-0 md:w-14 md:h-14 lg:w-16 lg:h-16 xl:w-20 xl:h-20">
                  <svg className="w-full h-full text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2L2 7v7c0 5.5 3.8 10.7 10 12 6.2-1.3 10-6.5 10-12V7l-10-5z" strokeWidth="1.5"/>
                    <path d="M9 12l2 2 4-4" strokeWidth="1.5"/>
                  </svg>
                </div>
                <div className="flex-1">
                  <div className="flex justify-between mb-2 md:mb-3 lg:mb-4 xl:mb-5">
                    <span className="text-sm font-medium text-gray-700 md:text-base md:font-semibold lg:text-lg lg:font-semibold xl:text-xl">RELIABILITY</span>
                    <span className="text-sm font-semibold text-gray-900 md:text-lg md:font-semibold lg:text-xl lg:font-semibold xl:text-2xl">85%</span>
                  </div>
                  <div className="h-2 bg-gray-200 rounded-full overflow-hidden md:h-3 lg:h-4 xl:h-5">
                    <div className="h-full bg-gray-400" style={{width: '85%'}}></div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Image - Mobile */}
          <div className="rounded-lg overflow-hidden md:hidden">
            <img 
              src={experienceimg}
              alt="Team member" 
              className="w-full h-auto object-cover"
            />
          </div>

          {/* Image - Tablet */}
          <div className="hidden md:block lg:hidden rounded-lg overflow-hidden md:flex-1 min-h-[400px] -mt-24">
            <img 
              src={experienceimg}
              alt="Team member" 
              className="w-full h-full object-cover"
            />
          </div>

          {/* Image - Desktop */}
          <div className="hidden lg:block rounded-lg overflow-hidden lg:flex-1 lg:max-h-[700px] lg:mt-40 xl:max-h-[800px] xl:mt-0">
            <img 
              src={experienceimg}
              alt="Team member" 
              className="w-full h-full object-cover object-center"
            />
          </div>
        </div>
      </div>
    </section>
  );
}