import React from 'react';
import { ChevronRight, Mail, Phone, MapPin, Send } from 'lucide-react';
import logo from '../assets/images/Unpack logo.svg';

export default function BookingFooter() {
  return (
    <section id="contact" className="relative bg-white overflow-hidden">
      {/* Geometric Background */}
      <div className="absolute inset-0">
        {/* Orange rectangle */}
        <div 
          className="absolute top-0 right-0 w-full h-full bg-[#ff6347] z-[1]" 
          style={{
            clipPath: 'polygon(0 30%, 100% 0, 100% 100%, 0 100%)'
          }}
        ></div>
        
        {/* Black shape */}
        <div 
          className="absolute top-0 right-0 w-full h-full bg-[#2a2a2a] z-[2]" 
          style={{
            clipPath: 'polygon(100% 30%, 0 0, 0 100%, 100% 100%)'
          }}
        ></div>
      </div>
      
      <div className="relative z-10 px-5 py-16 md:px-8 md:py-20 lg:px-16 lg:py-28">
        <div className="max-w-6xl mx-auto lg:max-w-7xl">
          {/* Booking Form */}
          <div className="bg-white rounded-lg p-6 mb-12 shadow-xl md:max-w-lg md:mx-auto lg:max-w-4xl lg:p-12 lg:mb-20">
            <div className="mb-6 text-center lg:mb-10">
              <div className="flex items-center justify-center gap-3 mb-3 lg:mb-5">
                <div className="w-12 h-px bg-red-500 lg:w-16"></div>
                <h3 className="text-red-500 text-xs font-medium tracking-widest lg:text-sm">BOOKING NOW</h3>
              </div>
              <h2 className="text-2xl font-semibold lg:text-5xl lg:leading-tight">
                <span className="text-red-500">MOVING</span> THE WAY YOU WANT
              </h2>
            </div>

            <form className="space-y-4 lg:space-y-6">
              <div className="lg:grid lg:grid-cols-2 lg:gap-6 lg:space-y-0 space-y-4">
                <input
                  type="text"
                  placeholder="NAME"
                  className="w-full px-0 py-3 border-0 border-b-2 border-gray-200 focus:border-red-500 focus:outline-none text-sm placeholder-gray-400 lg:text-base lg:py-4"
                />
                <input
                  type="email"
                  placeholder="EMAIL ADDRESS"
                  className="w-full px-0 py-3 border-0 border-b-2 border-gray-200 focus:border-red-500 focus:outline-none text-sm placeholder-gray-400 lg:text-base lg:py-4"
                />
              </div>
              <div className="lg:grid lg:grid-cols-2 lg:gap-6 lg:space-y-0 space-y-4">
                <input
                  type="tel"
                  placeholder="PHONE NUMBER"
                  className="w-full px-0 py-3 border-0 border-b-2 border-gray-200 focus:border-red-500 focus:outline-none text-sm placeholder-gray-400 lg:text-base lg:py-4"
                />
                <input
                  type="date"
                  placeholder="DATE"
                  className="w-full px-0 py-3 border-0 border-b-2 border-gray-200 focus:border-red-500 focus:outline-none text-sm placeholder-gray-400 lg:text-base lg:py-4"
                />
              </div>
              <textarea
                placeholder="SERVICE DESCRIPTION"
                rows="4"
                className="w-full px-0 py-3 border-0 border-b-2 border-gray-200 focus:border-red-500 focus:outline-none text-sm placeholder-gray-400 resize-none lg:text-base lg:py-4 lg:rows-6"
              ></textarea>

              <div className="flex justify-end pt-4 lg:pt-6">
                <button 
                  type="submit"
                  className="flex items-center gap-3 text-gray-900 hover:text-red-500 transition-colors font-semibold text-sm lg:text-base lg:gap-4"
                >
                  BOOKING NOW
                  <div className="bg-red-500 rounded-full p-2 lg:p-3">
                    <ChevronRight size={16} strokeWidth={3} className="text-white lg:w-5 lg:h-5" />
                  </div>
                </button>
              </div>
            </form>
          </div>

          {/* Footer Content */}
          <div className="text-white md:grid md:grid-cols-3 md:gap-16 lg:gap-20">
            {/* Column 1 - Logo and Contact */}
            <div>
              {/* Logo */}
              <div className="flex items-center gap-3 mb-8 md:mb-12 lg:mb-16">
                <img src={logo} alt="Unpack Logo" className="w-12 h-12 md:w-16 md:h-16 lg:w-20 lg:h-20" />
                <span className="text-3xl font-semibold md:text-4xl lg:text-5xl">
                  <span className="text-red-500">UN</span>PACK
                </span>
              </div>

              {/* Contact Info */}
              <div className="space-y-4 mb-12 md:mb-0 md:space-y-5 lg:space-y-6">
                <div className="flex items-center gap-3 text-sm md:text-base lg:text-lg lg:gap-4">
                  <Mail size={18} className="text-white flex-shrink-0 md:w-5 md:h-5 lg:w-6 lg:h-6" />
                  <span>info@8pxlstudio</span>
                </div>
                <div className="flex items-center gap-3 text-sm md:text-base lg:text-lg lg:gap-4">
                  <Phone size={18} className="text-white flex-shrink-0 md:w-5 md:h-5 lg:w-6 lg:h-6" />
                  <span>+01234456789</span>
                </div>
                <div className="flex items-center gap-3 text-sm md:text-base lg:text-lg lg:gap-4">
                  <MapPin size={18} className="text-white flex-shrink-0 md:w-5 md:h-5 lg:w-6 lg:h-6" />
                  <span>021 Hollywood Boulevard, LA</span>
                </div>
              </div>
            </div>

            {/* Column 2 - Discover More */}
            <div className="mb-12 md:mb-0 md:mt-20 lg:mt-24">
              <h4 className="text-white font-semibold text-sm mb-4 tracking-wider md:text-base md:mb-6 lg:text-lg lg:mb-8">DISCOVER MORE</h4>
              <div className="space-y-3 text-sm text-gray-400 md:space-y-4 md:text-base lg:space-y-5 lg:text-lg">
                <div><a href="#about" className="hover:text-red-500 transition-colors">ABOUT US</a></div>
                <div><a href="#service" className="hover:text-red-500 transition-colors">SERVICE</a></div>
                <div><a href="#features" className="hover:text-red-500 transition-colors">FEATURES</a></div>
              </div>
            </div>

            {/* Column 3 - Newsletter */}
            <div className="md:mt-20 lg:mt-24">
              <h4 className="text-white font-semibold text-sm mb-4 tracking-wider md:text-base md:mb-6 lg:text-lg lg:mb-8">JOIN OUR NEWSLETTER</h4>
              <div className="flex gap-2 mb-8 md:mb-10 lg:mb-12">
                <input
                  type="email"
                  placeholder="EMAIL ADDRESS"
                  className="flex-1 min-w-0 bg-gray-800 border border-gray-700 px-4 py-3 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-red-500 md:text-base lg:text-lg lg:px-6 lg:py-4"
                />
                <button className="bg-red-500 p-3 hover:bg-red-600 transition-colors flex items-center justify-center flex-shrink-0 md:p-4 lg:p-5">
                  <Send size={20} className="text-white md:w-5 md:h-5 lg:w-6 lg:h-6" />
                </button>
              </div>

              {/* Social Icons */}
              <div className="flex gap-3 md:gap-4 lg:gap-5">
                <a href="#" className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-red-500 transition-colors md:w-12 md:h-12 lg:w-14 lg:h-14">
                  <svg className="w-4 h-4 md:w-5 md:h-5 lg:w-6 lg:h-6" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M23 3a10.9 10.9 0 01-3.14 1.53 4.48 4.48 0 00-7.86 3v1A10.66 10.66 0 013 4s-4 9 5 13a11.64 11.64 0 01-7 2c9 5 20 0 20-11.5a4.5 4.5 0 00-.08-.83A7.72 7.72 0 0023 3z"/>
                  </svg>
                </a>
                <a href="#" className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-red-500 transition-colors md:w-12 md:h-12 lg:w-14 lg:h-14">
                  <svg className="w-4 h-4 md:w-5 md:h-5 lg:w-6 lg:h-6" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z"/>
                  </svg>
                </a>
                <a href="#" className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-red-500 transition-colors md:w-12 md:h-12 lg:w-14 lg:h-14">
                  <svg className="w-4 h-4 md:w-5 md:h-5 lg:w-6 lg:h-6" fill="currentColor" viewBox="0 0 24 24">
                    <circle cx="12" cy="12" r="10"/>
                  </svg>
                </a>
                <a href="#" className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-red-500 transition-colors md:w-12 md:h-12 lg:w-14 lg:h-14">
                  <svg className="w-4 h-4 md:w-5 md:h-5 lg:w-6 lg:h-6" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6zM2 9h4v12H2z"/>
                    <circle cx="4" cy="4" r="2"/>
                  </svg>
                </a>
                <a href="#" className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-red-500 transition-colors md:w-12 md:h-12 lg:w-14 lg:h-14">
                  <svg className="w-4 h-4 md:w-5 md:h-5 lg:w-6 lg:h-6" fill="currentColor" viewBox="0 0 24 24">
                    <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
                    <path fill="rgb(31, 41, 55)" d="M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37zm1.5-4.87h.01"/>
                  </svg>
                </a>
              </div>
            </div>
          </div>

          {/* Copyright */}
          <div className="hidden md:block border-t border-gray-700 mt-16 pt-8 lg:mt-20 lg:pt-10">
            <p className="text-center text-gray-400 text-sm lg:text-base">© 2025 Unpack. All Rights Reserved.</p>
          </div>
        </div>
      </div>
    </section>
  );
}