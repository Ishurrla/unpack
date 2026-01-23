import React from 'react';

export default function PromoCard() {
  return (
    <section className="px-5 py-8 -mt-4 md:px-8 lg:px-16">
      <div className="relative rounded-2xl overflow-hidden shadow-lg max-w-md mx-auto md:max-w-4xl lg:max-w-7xl">
        {/* Background gradient */}
        <div className="absolute inset-0">
          <div className="w-full h-full bg-gradient-to-br from-red-500 to-orange-400"></div>
        </div>
        
        {/* Diagonal stripe accent */}
        <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-br from-orange-400 to-red-400 opacity-40 md:w-1/3" style={{
          clipPath: 'polygon(40% 0, 100% 0, 100% 100%, 0% 100%)'
        }}></div>
        
        <div className="relative p-6 text-white md:p-10 md:flex md:items-center md:justify-between md:gap-8 lg:py-12 lg:px-16 lg:gap-12">
          {/* Left Content */}
          <div className="md:flex-1">
            {/* Top text */}
            <p className="text-xs italic mb-3 font-light md:text-sm md:mb-4 lg:text-base lg:mb-6">MADE BY 8AMDESIGN</p>
            
            {/* Main heading */}
            <h2 className="text-xl font-light italic mb-6 leading-relaxed md:text-3xl md:mb-0 md:leading-relaxed lg:text-5xl lg:leading-relaxed">
              IF YOU WANT TO ACCESS FULL PAGE<br className="hidden lg:inline"/> DOWNLOAD HERE
            </h2>
          </div>
          
          {/* Right Button */}
          <div className="md:flex-shrink-0">
            <a 
              href="#download" 
              className="inline-flex items-center justify-center gap-2 bg-yellow-400 text-black font-bold px-6 py-3 rounded-full hover:bg-yellow-300 transition-colors text-sm w-full md:w-auto md:px-10 md:py-4 md:text-base md:gap-3 lg:px-14 lg:py-5 lg:text-lg lg:gap-4"
            >
              DOWNLOAD HERE
              <svg className="w-4 h-4 md:w-5 md:h-5 lg:w-6 lg:h-6" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                <path d="M7 17L17 7M17 7H7M17 7V17"/>
              </svg>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}