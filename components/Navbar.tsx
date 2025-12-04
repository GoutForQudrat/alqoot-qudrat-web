import React, { useState } from 'react';
import { Menu, X, Zap } from 'lucide-react';

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed top-0 w-full z-50 glass-nav transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Logo Section */}
          <div className="flex items-center flex-shrink-0">
            <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center ml-3 shadow-lg shadow-primary/20">
              <Zap className="text-white w-6 h-6" />
            </div>
            <span className="font-tajawal font-bold text-2xl text-white tracking-wide">
              القوت <span className="text-primary">للقدرات</span>
            </span>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-4 space-x-reverse">
              <a href="#home" className="text-white hover:text-primary px-3 py-2 rounded-md text-sm font-medium transition-colors">الرئيسية</a>
              <a href="#features" className="text-gray-300 hover:text-white px-3 py-2 rounded-md text-sm font-medium transition-colors">المميزات</a>
              <a href="#tests" className="text-gray-300 hover:text-white px-3 py-2 rounded-md text-sm font-medium transition-colors">الاختبارات</a>
              <a href="#ai-assistant" className="text-gray-300 hover:text-white px-3 py-2 rounded-md text-sm font-medium transition-colors">المساعد الذكي</a>
              <a href="#testimonials" className="text-gray-300 hover:text-white px-3 py-2 rounded-md text-sm font-medium transition-colors">آراء الطلاب</a>
            </div>
          </div>

          {/* CTA Button */}
          <div className="hidden md:block">
            <button className="bg-primary hover:bg-primary-hover text-white px-6 py-2.5 rounded-full font-bold shadow-lg shadow-primary/20 transition-all transform hover:scale-105">
              ابدأ الآن مجاناً
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="-mr-2 flex md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="inline-flex items-center justify-center p-2 rounded-md text-gray-400 hover:text-white hover:bg-gray-700 focus:outline-none"
            >
              {isOpen ? <X className="block h-6 w-6" /> : <Menu className="block h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {isOpen && (
        <div className="md:hidden glass-card border-t-0 border-x-0">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 text-right">
            <a href="#home" className="text-white block px-3 py-2 rounded-md text-base font-medium hover:bg-white/10">الرئيسية</a>
            <a href="#features" className="text-gray-300 block px-3 py-2 rounded-md text-base font-medium hover:bg-white/10">المميزات</a>
            <a href="#tests" className="text-gray-300 block px-3 py-2 rounded-md text-base font-medium hover:bg-white/10">الاختبارات</a>
            <a href="#ai-assistant" className="text-gray-300 block px-3 py-2 rounded-md text-base font-medium hover:bg-white/10">المساعد الذكي</a>
            <button className="w-full text-right mt-4 bg-primary text-white px-5 py-3 rounded-lg font-bold shadow-lg">
              ابدأ الآن مجاناً
            </button>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;