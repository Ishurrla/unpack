import React from 'react';
import whychooseimg from '../assets/images/mask-group 5.svg';

export default function WhyChooseUs() {
  return (
    <section className="px-5 py-16 bg-gray-50 md:px-8 md:py-20 lg:px-16 lg:py-24">
      <div className="max-w-6xl mx-auto lg:max-w-7xl">
        {/* Header */}
        <div className="text-center mb-8 md:mb-12 lg:mb-16">
          <div className="flex items-center justify-center gap-3 mb-4 md:mb-5 lg:mb-6">
            <div className="w-12 h-px bg-red-500 md:w-16 lg:w-20"></div>
            <h3 className="text-red-500 text-xs font-medium tracking-widest md:text-sm lg:text-sm">WHY CHOOSE US</h3>
          </div>
          <h2 className="text-3xl md:text-5xl font-semibold md:leading-tight lg:text-5xl lg:leading-tight">
            THE <span className="text-red-500">BEST</span> MOVERS AROUND
          </h2>
        </div>

        {/* Mobile Layout */}
        <div className="md:hidden">
          {/* Image */}
          <div className="mb-8 rounded-lg overflow-hidden">
            <img 
              src={whychooseimg}
              alt="Professional mover" 
              className="w-full"
            />
          </div>

          {/* Features List */}
          <div className="space-y-6">
            {/* Professional Service */}
            <div className="flex items-start gap-4">
              <div className="w-14 h-14 bg-gray-200 rounded flex items-center justify-center flex-shrink-0">
                <svg className="w-8 h-8 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <rect x="3" y="3" width="18" height="18" rx="2" strokeWidth="1.5"/>
                  <path d="M9 11l3 3 5-5" strokeWidth="1.5"/>
                  <path d="M3 10h18" strokeWidth="1.5"/>
                </svg>
              </div>
              <div className="flex-1">
                <h4 className="text-base font-semibold mb-2 text-gray-900">PROFESSIONAL SERVICE</h4>
                <p className="text-gray-600 text-sm leading-relaxed">
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor.
                </p>
              </div>
            </div>

            {/* 24 Hours Emergency Service */}
            <div className="flex items-start gap-4">
              <div className="w-14 h-14 bg-red-500 rounded flex items-center justify-center flex-shrink-0">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <rect x="1" y="6" width="15" height="10" strokeWidth="1.5"/>
                  <path d="M16 11h4l2 3v2h-2M16 16h6" strokeWidth="1.5"/>
                  <circle cx="6" cy="19" r="2" strokeWidth="1.5"/>
                  <circle cx="18" cy="19" r="2" strokeWidth="1.5"/>
                  <path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" strokeWidth="1.5"/>
                </svg>
              </div>
              <div className="flex-1">
                <h4 className="text-base font-semibold mb-2 text-gray-900">24 HOURS EMERGENCY SERVICE</h4>
                <p className="text-gray-600 text-sm leading-relaxed">
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor.
                </p>
              </div>
            </div>

            {/* Always On Time */}
            <div className="flex items-start gap-4">
              <div className="w-14 h-14 bg-gray-200 rounded flex items-center justify-center flex-shrink-0">
                <svg className="w-8 h-8 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <circle cx="12" cy="12" r="10" strokeWidth="1.5"/>
                  <path d="M12 6v6l4 2" strokeWidth="1.5"/>
                </svg>
              </div>
              <div className="flex-1">
                <h4 className="text-base font-semibold mb-2 text-gray-900">ALWAYS ON TIME</h4>
                <p className="text-gray-600 text-sm leading-relaxed">
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor.
                </p>
              </div>
            </div>

            {/* Flat Rate Fees */}
            <div className="flex items-start gap-4">
              <div className="w-14 h-14 bg-gray-200 rounded flex items-center justify-center flex-shrink-0">
                <svg className="w-8 h-8 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <rect x="3" y="6" width="18" height="14" rx="2" strokeWidth="1.5"/>
                  <path d="M3 10h18" strokeWidth="1.5"/>
                  <circle cx="12" cy="14" r="2" strokeWidth="1.5"/>
                </svg>
              </div>
              <div className="flex-1">
                <h4 className="text-base font-semibold mb-2 text-gray-900">FLAT RATE FEES</h4>
                <p className="text-gray-600 text-sm leading-relaxed">
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Tablet/Desktop Layout - Image with overlaid icons */}
        <div className="hidden md:block relative max-w-[300px] mx-auto lg:max-w-xl">
          <img 
            src={whychooseimg}
            alt="Professional mover" 
            className="w-full rounded-lg"
          />
          
          {/* Professional Service - Top Left */}
          <div className="absolute top-5 -left-36 text-right w-28 lg:-left-55 lg:w-44">
            <h4 className="text-sm font-semibold mb-2 text-gray-700 lg:text-base lg:mb-2">PROFESSIONAL SERVICE</h4>
            <p className="text-gray-600 text-xs leading-relaxed lg:text-sm lg:leading-relaxed">
              Lorem ipsum dolor sit amet, consectetur.
            </p>
          </div>
          <div className="absolute top-5 -left-7 w-16 h-16 bg-gray-200 rounded flex items-center justify-center lg:-left-10 lg:w-16 lg:h-16">
            <svg className="w-8 h-8 text-gray-600 lg:w-8 lg:h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <rect x="3" y="3" width="18" height="18" rx="2" strokeWidth="1.5"/>
              <path d="M9 11l3 3 5-5" strokeWidth="1.5"/>
              <path d="M3 10h18" strokeWidth="1.5"/>
            </svg>
          </div>

          {/* 24 Hours Emergency - Top Right */}
          <div className="absolute top-5 -right-36 text-left w-28 lg:-right-55 lg:w-44">
            <h4 className="text-sm font-semibold mb-2 text-gray-700 lg:text-base lg:mb-2">24 HOURS EMERGENCY SERVICE</h4>
            <p className="text-gray-600 text-xs leading-relaxed lg:text-sm lg:leading-relaxed">
              Lorem ipsum dolor sit amet, consectetur.
            </p>
          </div>
          <div className="absolute top-5 -right-7 w-16 h-16 bg-red-500 rounded flex items-center justify-center lg:-right-10 lg:w-16 lg:h-16">
            <svg className="w-8 h-8 text-white lg:w-8 lg:h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <rect x="1" y="6" width="15" height="10" strokeWidth="1.5"/>
              <path d="M16 11h4l2 3v2h-2M16 16h6" strokeWidth="1.5"/>
              <circle cx="6" cy="19" r="2" strokeWidth="1.5"/>
              <circle cx="18" cy="19" r="2" strokeWidth="1.5"/>
              <path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" strokeWidth="1.5"/>
            </svg>
          </div>

          {/* Always On Time - Bottom Left */}
          <div className="absolute bottom-5 -left-36 text-right w-28 lg:-left-55 lg:w-44">
            <h4 className="text-sm font-semibold mb-2 text-gray-700 lg:text-base lg:mb-2">ALWAYS ON TIME</h4>
            <p className="text-gray-600 text-xs leading-relaxed lg:text-sm lg:leading-relaxed">
              Lorem ipsum dolor sit amet, consectetur.
            </p>
          </div>
          <div className="absolute bottom-5 -left-7 w-16 h-16 bg-gray-200 rounded flex items-center justify-center lg:-left-10 lg:w-16 lg:h-16">
            <svg className="w-8 h-8 text-gray-600 lg:w-8 lg:h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <circle cx="12" cy="12" r="10" strokeWidth="1.5"/>
              <path d="M12 6v6l4 2" strokeWidth="1.5"/>
            </svg>
          </div>

          {/* Flat Rate Fees - Bottom Right */}
          <div className="absolute bottom-5 -right-36 text-left w-28 lg:-right-55 lg:w-44">
            <h4 className="text-sm font-semibold mb-2 text-gray-700 lg:text-base lg:mb-2">FLAT RATE FEES</h4>
            <p className="text-gray-600 text-xs leading-relaxed lg:text-sm lg:leading-relaxed">
              Lorem ipsum dolor sit amet, consectetur.
            </p>
          </div>
          <div className="absolute bottom-5 -right-7 w-16 h-16 bg-gray-200 rounded flex items-center justify-center lg:-right-10 lg:w-16 lg:h-16">
            <svg className="w-8 h-8 text-gray-600 lg:w-8 lg:h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <rect x="3" y="6" width="18" height="14" rx="2" strokeWidth="1.5"/>
              <path d="M3 10h18" strokeWidth="1.5"/>
              <circle cx="12" cy="14" r="2" strokeWidth="1.5"/>
            </svg>
          </div>
        </div>
      </div>
    </section>
  );
}