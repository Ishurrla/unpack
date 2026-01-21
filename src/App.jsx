import React, { useState } from 'react';
import Header from './components/Header';
import MobileMenu from './components/MobileMenu';
import Hero from './components/Hero';
import PromoCard from './components/Promocard';
import AboutUs from './components/AboutUs';
import Services from './components/Services';
import OurExperience from './components/OurExperience';
import WhyChooseUs from './components/WhyChooseUs';
import Testimonials from './components/Testimonial';
import Fleet from './components/Fleet';
import Blog from './components/Blog';
import BookingFooter from './components/BookingFooter';

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  
  return (
    <div className="min-h-screen bg-white">
      <Header onMenuOpen={() => setMenuOpen(true)} />
      <MobileMenu isOpen={menuOpen} onClose={() => setMenuOpen(false)} />
      
      <main>
        <Hero />
        <PromoCard />
        <AboutUs />
        <Services />
        <OurExperience />
        <WhyChooseUs />
        <Testimonials />
        <Fleet />
        <Blog />
        <BookingFooter />
      </main>
    </div>
  );
}