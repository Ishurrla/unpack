import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Star } from 'lucide-react';
import testimonialBg from '../assets/images/mask-group 6.png';
import testiimg1 from '../assets/images/Testi-Image 1.jpg';
import testiimg2 from '../assets/images/Testi-Image 2.jpg';

export default function Testimonials() {
  const [currentSlide, setCurrentSlide] = useState(0);
  
  const testimonials = [
    {
      text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna.",
      name: "DAVID CRAIG",
      location: "CHICAGO",
      image: testiimg1
    },
    {
      text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna.",
      name: "ELIZABETH WRIGHT",
      location: "SEATTLE",
      image: testiimg2
    },
    {
      text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna.",
      name: "SARAH JONES",
      location: "LOS ANGELES",
      image: testiimg1
    }
  ];

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % testimonials.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  return (
    <section className="px-5 py-16 bg-white md:px-8 md:py-20 lg:px-16 lg:py-28 2xl:px-24 2xl:py-32">
      <div className="max-w-md mx-auto md:max-w-6xl lg:max-w-7xl xl:max-w-[1400px] 2xl:max-w-[1800px]">
        {/* Header */}
        <div className="text-center mb-12 md:text-right md:mb-16 lg:text-right lg:mb-20 xl:mb-24 2xl:mb-32">
          <div className="flex items-center justify-center gap-3 mb-4 md:justify-end md:mb-5 lg:justify-end lg:mb-6 xl:mb-8 2xl:mb-10">
            <div className="w-12 h-px bg-red-500 md:w-16 lg:w-20 xl:w-24 2xl:w-32"></div>
            <h3 className="text-red-500 text-xs font-medium tracking-widest md:text-sm lg:text-base xl:text-lg 2xl:text-xl">TESTIMONIALS</h3>
          </div>
          <h2 className="text-3xl font-semibold md:text-5xl md:leading-tight lg:text-6xl lg:leading-tight xl:text-7xl xl:leading-tight 2xl:text-8xl 2xl:leading-tight">
            OUR <span className="text-red-500">HAPPY</span> CUSTOMERS
          </h2>
        </div>

        {/* Mobile Layout */}
        <div className="md:hidden relative">
          {/* Navigation Arrows */}
          <button
            onClick={prevSlide}
            className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 z-10 w-10 h-10 flex items-center justify-center text-gray-400 hover:text-red-500 transition-colors"
          >
            <ChevronLeft size={32} strokeWidth={1.5} />
          </button>
          
          <button
            onClick={nextSlide}
            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 z-10 w-10 h-10 flex items-center justify-center text-gray-400 hover:text-red-500 transition-colors"
          >
            <ChevronRight size={32} strokeWidth={1.5} />
          </button>

          {/* Testimonial Content */}
          <div className="text-center px-6">
            {/* Stars */}
            <div className="flex justify-center gap-1 mb-6">
              {[...Array(5)].map((_, i) => (
                <Star key={i} size={20} fill="#FFC107" stroke="#FFC107" />
              ))}
            </div>

            {/* Text */}
            <p className="text-gray-600 text-sm leading-relaxed mb-8">
              {testimonials[currentSlide].text}
            </p>

            {/* Avatar */}
            <div className="flex justify-center mb-4">
              <img 
                src={testimonials[currentSlide].image}
                alt={testimonials[currentSlide].name}
                className="w-16 h-16 rounded-full object-cover"
              />
            </div>

            {/* Name and Location */}
            <h4 className="text-red-500 font-semibold text-sm mb-1">
              {testimonials[currentSlide].name}
            </h4>
            <p className="text-gray-400 text-xs tracking-wide">
              {testimonials[currentSlide].location}
            </p>

            {/* Dots Indicator */}
            <div className="flex justify-center gap-2 mt-8">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentSlide(index)}
                  className={`h-1 rounded-full transition-all ${
                    index === currentSlide 
                      ? 'w-8 bg-red-500' 
                      : 'w-1 bg-gray-300'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Tablet Layout */}
        <div className="hidden md:block lg:hidden relative">
          <div className="flex items-center relative pt-32">
            {/* Background Image - Left side */}
            <div className="w-1/3 flex-shrink-0">
              <img 
                src={testimonialBg}
                alt="Background"
                className="w-full h-auto object-cover"
              />
            </div>

            {/* Testimonial Card */}
            <div className="relative -ml-4 bg-gray-100 flex-1 max-w-2xl z-10 mt-7">
              {/* Card content with padding */}
              <div className="py-4 px-4 relative">
                {/* Navigation Arrows */}
                <button
                  onClick={prevSlide}
                  className="absolute left-4 top-1/2 -translate-y-1/2 z-10 w-10 h-10 flex items-center justify-center text-gray-400 hover:text-red-500 transition-colors"
                >
                  <ChevronLeft size={32} strokeWidth={1.5} />
                </button>
                
                <button
                  onClick={nextSlide}
                  className="absolute right-4 top-1/2 -translate-y-1/2 z-10 w-10 h-10 flex items-center justify-center text-gray-400 hover:text-red-500 transition-colors"
                >
                  <ChevronRight size={32} strokeWidth={1.5} />
                </button>

                {/* Testimonial Content */}
                <div className="text-center px-8">
                  {/* Stars */}
                  <div className="flex justify-center gap-1 mb-8">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} size={24} fill="#FFC107" stroke="#FFC107" />
                    ))}
                  </div>

                  {/* Text */}
                  <p className="text-gray-600 text-base leading-relaxed mb-10">
                    {testimonials[currentSlide].text}
                  </p>

                  {/* Avatar */}
                  <div className="flex justify-center mb-4">
                    <img 
                      src={testimonials[currentSlide].image}
                      alt={testimonials[currentSlide].name}
                      className="w-16 h-16 rounded-full object-cover"
                    />
                  </div>

                  {/* Name and Location */}
                  <h4 className="text-red-500 font-semibold text-base mb-1">
                    {testimonials[currentSlide].name}
                  </h4>
                  <p className="text-gray-400 text-sm tracking-wide mb-6">
                    {testimonials[currentSlide].location}
                  </p>

                  {/* Dots Indicator */}
                  <div className="flex justify-center gap-2 mt-10">
                    {testimonials.map((_, index) => (
                      <button
                        key={index}
                        onClick={() => setCurrentSlide(index)}
                        className={`h-1 rounded-full transition-all ${
                          index === currentSlide 
                            ? 'w-8 bg-red-500' 
                            : 'w-1 bg-gray-300'
                        }`}
                      />
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Desktop Layout - Two testimonials side by side */}
        <div className="hidden lg:block relative">
          <div className="flex items-center gap-8 xl:gap-12 2xl:gap-16">
            {/* Background Image - Left side */}
            <div className="w-1/3 flex-shrink-0 xl:w-[35%] 2xl:w-[33%]">
              <img 
                src={testimonialBg}
                alt="Background"
                className="w-full h-auto object-cover"
              />
            </div>

            {/* Testimonials Container */}
            <div className="relative -ml-16 xl:-ml-20 2xl:-ml-24 bg-gray-100 flex-1 max-w-3xl xl:max-w-4xl 2xl:max-w-5xl z-10 mt-60 xl:mt-24 2xl:mt-32 lg:py-8 xl:py-12 2xl:py-16">
              {/* Navigation Arrows */}
              <button
                onClick={prevSlide}
                className="absolute left-4 xl:left-6 2xl:left-8 top-1/2 -translate-y-1/2 z-10 w-12 h-12 xl:w-14 xl:h-14 2xl:w-16 2xl:h-16 flex items-center justify-center text-gray-400 hover:text-red-500 transition-colors"
              >
                <ChevronLeft size={36} strokeWidth={1.5} className="xl:w-10 xl:h-10 2xl:w-12 2xl:h-12" />
              </button>
              
              <button
                onClick={nextSlide}
                className="absolute right-4 xl:right-6 2xl:right-8 top-1/2 -translate-y-1/2 z-10 w-12 h-12 xl:w-14 xl:h-14 2xl:w-16 2xl:h-16 flex items-center justify-center text-gray-400 hover:text-red-500 transition-colors"
              >
                <ChevronRight size={36} strokeWidth={1.5} className="xl:w-10 xl:h-10 2xl:w-12 2xl:h-12" />
              </button>

              {/* Two Testimonials */}
              <div className="grid grid-cols-2 gap-12 xl:gap-16 2xl:gap-20 px-16 xl:px-20 2xl:px-24">
                {/* Testimonial 1 */}
                <div className="text-center">
                  {/* Stars */}
                  <div className="flex justify-center gap-1 mb-6 xl:mb-8 2xl:mb-10">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} size={28} fill="#FFC107" stroke="#FFC107" className="xl:w-8 xl:h-8 2xl:w-10 2xl:h-10" />
                    ))}
                  </div>

                  {/* Text */}
                  <p className="text-gray-600 text-base xl:text-lg 2xl:text-xl leading-relaxed xl:leading-relaxed 2xl:leading-relaxed mb-8 xl:mb-10 2xl:mb-12">
                    {testimonials[currentSlide].text}
                  </p>

                  {/* Avatar */}
                  <div className="flex justify-center mb-4 xl:mb-5 2xl:mb-6">
                    <img 
                      src={testimonials[currentSlide].image}
                      alt={testimonials[currentSlide].name}
                      className="w-16 h-16 xl:w-20 xl:h-20 2xl:w-24 2xl:h-24 rounded-full object-cover"
                    />
                  </div>

                  {/* Name and Location */}
                  <h4 className="text-red-500 font-semibold text-lg xl:text-xl 2xl:text-2xl mb-1 xl:mb-2 2xl:mb-3">
                    {testimonials[currentSlide].name}
                  </h4>
                  <p className="text-gray-400 text-sm xl:text-base 2xl:text-lg tracking-wide">
                    {testimonials[currentSlide].location}
                  </p>
                </div>

                {/* Testimonial 2 */}
                <div className="text-center">
                  {/* Stars */}
                  <div className="flex justify-center gap-1 mb-6 xl:mb-8 2xl:mb-10">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} size={28} fill="#FFC107" stroke="#FFC107" className="xl:w-8 xl:h-8 2xl:w-10 2xl:h-10" />
                    ))}
                  </div>

                  {/* Text */}
                  <p className="text-gray-600 text-base xl:text-lg 2xl:text-xl leading-relaxed xl:leading-relaxed 2xl:leading-relaxed mb-8 xl:mb-10 2xl:mb-12">
                    {testimonials[(currentSlide + 1) % testimonials.length].text}
                  </p>

                  {/* Avatar */}
                  <div className="flex justify-center mb-4 xl:mb-5 2xl:mb-6">
                    <img 
                      src={testimonials[(currentSlide + 1) % testimonials.length].image}
                      alt={testimonials[(currentSlide + 1) % testimonials.length].name}
                      className="w-16 h-16 xl:w-20 xl:h-20 2xl:w-24 2xl:h-24 rounded-full object-cover"
                    />
                  </div>

                  {/* Name and Location */}
                  <h4 className="text-red-500 font-semibold text-lg xl:text-xl 2xl:text-2xl mb-1 xl:mb-2 2xl:mb-3">
                    {testimonials[(currentSlide + 1) % testimonials.length].name}
                  </h4>
                  <p className="text-gray-400 text-sm xl:text-base 2xl:text-lg tracking-wide">
                    {testimonials[(currentSlide + 1) % testimonials.length].location}
                  </p>
                </div>
              </div>

              {/* Dots Indicator */}
              <div className="flex justify-center gap-2 mt-12 xl:mt-16 2xl:mt-20">
                {testimonials.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentSlide(index)}
                    className={`h-1 rounded-full transition-all ${
                      index === currentSlide 
                        ? 'w-8 bg-red-500' 
                        : 'w-1 bg-gray-300'
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}