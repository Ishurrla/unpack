import React, { useState } from 'react';
import { X, ChevronDown } from 'lucide-react';
import logo from '../assets/images/Unpack logo.svg';

export default function MobileMenu({ isOpen, onClose }) {
  const [featuresOpen, setFeaturesOpen] = useState(false);
  
  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
      onClose(); 
    }
  };
  
  if (!isOpen) return null;
  
  return (
    <div className="fixed inset-0 bg-white z-50 overflow-y-auto">
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b border-gray-200 md:px-8 md:py-6">
        <div className="flex items-center gap-2">
          <img src={logo} alt="Unpack Logo" className="w-10 h-10 md:w-12 md:h-12" />
          <span className="text-2xl font-bold md:text-3xl">
            <span className="text-red-500">UN</span>
            <span className="text-gray-900">PACK</span>
          </span>
        </div>
        <button onClick={onClose} className="p-2">
          <X size={28} strokeWidth={2} className="md:w-8 md:h-8" />
        </button>
      </div>
      
      {/* Menu Items */}
      <nav className="flex flex-col py-8 md:py-12">
        <button onClick={() => scrollToSection('home')} className="px-6 py-6 text-center text-red-500 font-medium text-lg md:text-xl md:py-8">
          HOME
        </button>
        <button onClick={() => scrollToSection('about')} className="px-6 py-6 text-center text-gray-900 font-medium text-lg md:text-xl md:py-8">
          ABOUT US
        </button>
        <button onClick={() => scrollToSection('service')} className="px-6 py-6 text-center text-gray-900 font-medium text-lg md:text-xl md:py-8">
          SERVICE
        </button>
        <button onClick={() => scrollToSection('contact')} className="px-6 py-6 text-center text-gray-900 font-medium text-lg md:text-xl md:py-8">
          CONTACT US
        </button>
        
        {/* Features Dropdown */}
        <div>
          <button 
            onClick={() => setFeaturesOpen(!featuresOpen)}
            className="w-full px-6 py-6 text-center text-gray-900 font-medium text-lg flex items-center justify-center gap-2 md:text-xl md:py-8"
          >
            FEATURES
            <ChevronDown 
              size={20} 
              className={`transition-transform md:w-6 md:h-6 ${featuresOpen ? 'rotate-180' : ''}`}
            />
          </button>
          {featuresOpen && (
            <div className="bg-gray-50">
              <a href="#faq" className="block px-6 py-4 text-center text-gray-400 text-base md:text-lg md:py-6">
                FAQ
              </a>
              <a href="#404" className="block px-6 py-4 text-center text-gray-400 text-base md:text-lg md:py-6">
                404 PAGE
              </a>
            </div>
          )}
        </div>
        
        <button onClick={() => scrollToSection('blog')} className="px-6 py-6 text-center text-gray-900 font-medium text-lg md:text-xl md:py-8">
          BLOG
        </button>
      </nav>
      
      {/* Contact Button */}
      <div className="fixed bottom-0 left-0 right-0 p-4 bg-white border-t border-gray-200 md:px-8 md:py-6">
        <button className="w-full bg-red-500 text-white py-4 rounded font-medium text-lg md:text-xl md:py-5">
          CONTACT US
        </button>
      </div>
    </div>
  );
}