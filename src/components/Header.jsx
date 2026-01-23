import React from 'react';
import { X, Menu, ChevronDown } from 'lucide-react';
import logo from '../assets/images/Unpack logo.svg';

export default function Header({ onMenuOpen }) {
  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <header className="bg-gray-900 text-white p-5 flex items-center justify-between lg:px-8 lg:py-6">
      <div className="flex items-center gap-3">
        <img src={logo} alt="Unpack Logo" className="w-10 h-10 lg:w-12 lg:h-12" />
        <span className="text-2xl font-bold tracking-tight lg:text-3xl">
          <span className="text-red-500">UN</span>PACK
        </span>
      </div>
      
      {/* Mobile/Tablet Menu Button */}
      <button onClick={onMenuOpen} className="p-2 lg:hidden">
        <Menu size={28} strokeWidth={2} />
      </button>
      
      {/* Desktop Navigation */}
      <nav className="hidden lg:flex lg:items-center lg:gap-8">
        <button onClick={() => scrollToSection('home')} className="text-red-500 font-medium text-sm hover:text-red-400 transition-colors">
          HOME
        </button>
        <button onClick={() => scrollToSection('about')} className="text-white font-medium text-sm hover:text-red-500 transition-colors">
          ABOUT US
        </button>
        <button onClick={() => scrollToSection('service')} className="text-white font-medium text-sm hover:text-red-500 transition-colors">
          SERVICE
        </button>
        <button onClick={() => scrollToSection('contact')} className="text-white font-medium text-sm hover:text-red-500 transition-colors">
          CONTACT US
        </button>

        {/* Features Dropdown */}
        <div className="relative group">
          <button className="text-white font-medium text-sm hover:text-red-500 transition-colors flex items-center gap-1">
            FEATURES
            <ChevronDown size={16} className="group-hover:rotate-180 transition-transform" />
          </button>
          {/* Dropdown menu - appears on hover */}
          <div className="absolute top-full left-0 mt-2 bg-white shadow-lg rounded opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 min-w-[150px] z-50">
            <a href="#faq" className="block px-4 py-3 text-gray-700 text-sm hover:bg-gray-100 hover:text-red-500 transition-colors">
              FAQ
            </a>
            <a href="#404" className="block px-4 py-3 text-gray-700 text-sm hover:bg-gray-100 hover:text-red-500 transition-colors">
              404 PAGE
            </a>
          </div>
        </div>
        
        <button onClick={() => scrollToSection('blog')} className="text-white font-medium text-sm hover:text-red-500 transition-colors">
          BLOG
        </button>
      </nav>
      
      {/* Desktop Contact Button */}
      <button className="hidden lg:block bg-red-500 text-white px-6 py-3 font-medium text-sm hover:bg-red-600 transition-colors">
        CONTACT US
      </button>
    </header>
  );
}