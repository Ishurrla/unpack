import React from 'react';
import { ChevronRight, Calendar } from 'lucide-react';
import blogbig from '../assets/images/blog-big.jpg';
import blog1 from '../assets/images/blog 1.jpg';
import blog2 from '../assets/images/blog 2.jpg';
import blog3 from '../assets/images/blog 3.jpg';
import blog4 from '../assets/images/blog 4.jpg';
import testiimg from '../assets/images/Testi-Image 1.jpg';

export default function Blog() {
  return (
    <section id="blog" className="px-5 py-16 bg-white md:px-8 md:py-20 lg:px-16 lg:py-28">
      <div className="max-w-6xl mx-auto lg:max-w-7xl xl:max-w-[1400px]">
        {/* Header */}
        <div className="flex items-start justify-between mb-8 md:mb-12 lg:mb-16 xl:mb-20">
          <div>
            <div className="flex items-center gap-3 mb-4 md:mb-5 lg:mb-6 xl:mb-8">
              <div className="w-12 h-px bg-red-500 md:w-16 lg:w-20 xl:w-24"></div>
              <h3 className="text-red-500 text-xs font-medium tracking-widest md:text-sm lg:text-base xl:text-lg">OUR NEWS</h3>
            </div>
            <h2 className="text-3xl md:text-5xl font-semibold md:leading-tight lg:text-6xl lg:leading-tight xl:text-7xl xl:leading-tight">
              RECENTLY<br/>
              <span className="text-red-500">UPDATED</span>
            </h2>
          </div>
          <button className="flex items-center gap-2 xl:gap-3 text-gray-900 text-xs font-semibold hover:text-red-500 transition-colors mt-8 md:text-sm lg:text-base xl:text-lg">
            DISCOVER NEWS
            <div className="bg-gray-100 rounded-full p-2 md:p-2.5 lg:p-3 xl:p-3.5">
              <ChevronRight size={16} className="md:w-5 md:h-5 lg:w-6 lg:h-6 xl:w-7 xl:h-7 text-gray-600" />
            </div>
          </button>
        </div>

        <div className="md:flex md:gap-8 lg:gap-12 xl:gap-16">
          {/* Featured Blog Post */}
          <div className="mb-8 md:mb-0 md:flex-1 lg:max-w-2xl xl:max-w-3xl">
            <div className="relative rounded-lg overflow-hidden mb-4 md:mb-6 lg:mb-8 xl:mb-10">
              <img 
                src={blogbig}
                alt="Commercial moving" 
                className="w-full h-56 object-cover md:h-64 lg:h-96 xl:h-[420px]"
              />
              <div className="absolute top-4 left-4 bg-transparent border-2 border-red-500 text-white px-3 py-1 rounded text-xs font-medium md:bottom-4 md:top-auto md:px-4 md:py-2 md:text-sm lg:px-5 lg:py-3 lg:text-base lg:left-6 lg:bottom-6 xl:px-6 xl:py-4 xl:text-lg xl:left-8 xl:bottom-8">
                COMMERCIAL MOVING
              </div>
            </div>
            
            <h3 className="text-base font-semibold mb-3 text-gray-900 leading-tight md:text-xl md:mb-4 lg:text-2xl lg:mb-6 lg:leading-tight xl:text-3xl xl:mb-8 xl:leading-tight">
              COMMON LONG-DISTANCE MOVING MISTAKES AND HOW TO AVOID THEM
            </h3>
            
            <p className="text-gray-600 text-sm leading-relaxed mb-4 md:text-base md:leading-relaxed md:mb-6 lg:text-lg lg:leading-relaxed lg:mb-8 xl:text-xl xl:leading-relaxed xl:mb-10">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
            </p>

            <div className="flex items-center justify-between pt-4 border-t border-gray-200 md:pt-6 lg:pt-8 xl:pt-10">
              <div className="flex items-center gap-3 lg:gap-4 xl:gap-5">
                <img 
                  src={testiimg}
                  alt="Joel Cairns" 
                  className="w-8 h-8 rounded-full object-cover md:w-10 md:h-10 lg:w-12 lg:h-12 xl:w-14 xl:h-14"
                />
                <span className="text-xs text-gray-500 md:text-sm lg:text-base xl:text-lg">JOEL CAIRNS</span>
                <div className="flex items-center gap-1 text-gray-400 lg:gap-2 xl:gap-2">
                  <Calendar size={14} className="md:w-4 md:h-4 lg:w-5 lg:h-5 xl:w-6 xl:h-6" />
                  <span className="text-xs md:text-sm lg:text-base xl:text-lg">18 DECEMBER 2023</span>
                </div>
              </div>
              <button className="text-red-500 text-xs font-semibold hover:text-red-600 transition-colors md:text-sm lg:text-base xl:text-lg">
                READ MORE
              </button>
            </div>
          </div>

          {/* Blog List */}
          <div className="space-y-4 md:w-80 md:space-y-6 lg:w-96 lg:space-y-8 xl:w-[450px] xl:space-y-10">
            {/* Blog Item 1 */}
            <div className="flex gap-4 md:gap-5 lg:gap-6 xl:gap-8">
              <img 
                src={blog1}
                alt="Packing" 
                className="w-20 h-20 object-cover rounded flex-shrink-0 md:w-24 md:h-24 lg:w-32 lg:h-32 xl:w-36 xl:h-36"
              />
              <div className="flex-1">
                <h4 className="text-sm font-semibold mb-2 text-gray-900 leading-tight md:text-base md:mb-3 lg:text-lg lg:mb-4 xl:text-xl xl:mb-5">
                  HOW TO PACK A LONG DISTANCE MOVE...
                </h4>
                <p className="text-gray-600 text-xs leading-relaxed md:text-sm lg:text-base lg:leading-relaxed xl:text-lg xl:leading-relaxed">
                  Lorem ipsum dolor sit amet, consectetur...
                </p>
              </div>
            </div>

            {/* Blog Item 2 */}
            <div className="flex gap-4 md:gap-5 lg:gap-6 xl:gap-8">
              <img 
                src={blog2}
                alt="Home office" 
                className="w-20 h-20 object-cover rounded flex-shrink-0 md:w-24 md:h-24 lg:w-32 lg:h-32 xl:w-36 xl:h-36"
              />
              <div className="flex-1">
                <h4 className="text-sm font-semibold mb-2 text-gray-900 leading-tight md:text-base md:mb-3 lg:text-lg lg:mb-4 xl:text-xl xl:mb-5">
                  HOW TO SET UP YOUR HOME FOR OFFICE
                </h4>
                <p className="text-gray-600 text-xs leading-relaxed md:text-sm lg:text-base lg:leading-relaxed xl:text-lg xl:leading-relaxed">
                  Lorem ipsum dolor sit amet, consectetur...
                </p>
              </div>
            </div>

            {/* Blog Item 3 */}
            <div className="flex gap-4 md:gap-5 lg:gap-6 xl:gap-8">
              <img 
                src={blog3}
                alt="Moving process" 
                className="w-20 h-20 object-cover rounded flex-shrink-0 md:w-24 md:h-24 lg:w-32 lg:h-32 xl:w-36 xl:h-36"
              />
              <div className="flex-1">
                <h4 className="text-sm font-semibold mb-2 text-gray-900 leading-tight md:text-base md:mb-3 lg:text-lg lg:mb-4 xl:text-xl xl:mb-5">
                  5 WAYS TO MAKE THE PROCESS EASIER...
                </h4>
                <p className="text-gray-600 text-xs leading-relaxed md:text-sm lg:text-base lg:leading-relaxed xl:text-lg xl:leading-relaxed">
                  Lorem ipsum dolor sit amet, consectetur...
                </p>
              </div>
            </div>

            {/* Blog Item 4 */}
            <div className="flex gap-4 md:gap-5 lg:gap-6 xl:gap-8">
              <img 
                src={blog4}
                alt="Budget friendly" 
                className="w-20 h-20 object-cover rounded flex-shrink-0 md:w-24 md:h-24 lg:w-32 lg:h-32 xl:w-36 xl:h-36"
              />
              <div className="flex-1">
                <h4 className="text-sm font-semibold mb-2 text-gray-900 leading-tight md:text-base md:mb-3 lg:text-lg lg:mb-4 xl:text-xl xl:mb-5">
                  5 BUDGET FRIENDLY LONG DISTANCE...
                </h4>
                <p className="text-gray-600 text-xs leading-relaxed md:text-sm lg:text-base lg:leading-relaxed xl:text-lg xl:leading-relaxed">
                  Lorem ipsum dolor sit amet, consectetur...
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}