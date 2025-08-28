import React, { useState, useEffect } from 'react';
import { Menu, X, ChevronDown, Package } from 'lucide-react';
import { Button } from './ui/button';
import { navigationData } from '../data/mockData';

const LuxuryNavigation = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [showProductMenu, setShowProductMenu] = useState(false);
  
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);
  
  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
      scrolled ? 'bg-[#0a0a0a]/90 backdrop-blur-lg shadow-2xl' : 'bg-transparent'
    }`}>
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-center justify-between py-6">
          {/* Logo */}
          <a href="/" className="flex items-center space-x-3 group">
            <div className="w-10 h-10 bg-gradient-to-r from-[#d4af37] to-[#f4d03f] rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
              <Package className="text-[#0a0a0a] w-5 h-5" />
            </div>
            <span className="text-xl font-serif font-semibold text-white group-hover:text-[#d4af37] transition-colors duration-300">
              {navigationData.logo}
            </span>
          </a>
          
          {/* Desktop Menu */}
          <div className="hidden lg:flex items-center space-x-8">
            <a href="/" className="text-[#e8e8e8] hover:text-[#d4af37] transition-colors duration-300 font-medium">
              Home
            </a>
            
            {/* Products Dropdown */}
            <div 
              className="relative group"
              onMouseEnter={() => setShowProductMenu(true)}
              onMouseLeave={() => setShowProductMenu(false)}
            >
              <button className="text-[#e8e8e8] hover:text-[#d4af37] transition-colors duration-300 flex items-center space-x-1 font-medium">
                <span>Products</span>
                <ChevronDown className="w-4 h-4" />
              </button>
              
              {/* Mega Menu */}
              {showProductMenu && (
                <div className="absolute top-full left-0 mt-2 w-64 bg-[#1a1a1a] rounded-lg shadow-2xl border border-[#2d2d2d] overflow-hidden">
                  <div className="p-2">
                    {navigationData.productSubmenu.map((item, index) => (
                      <a
                        key={index}
                        href={item.path}
                        className="block px-4 py-3 text-[#e8e8e8] hover:text-[#d4af37] hover:bg-[#2d2d2d] rounded-lg transition-all duration-200"
                      >
                        {item.name}
                      </a>
                    ))}
                  </div>
                </div>
              )}
            </div>
            
            <a href="/about" className="text-[#e8e8e8] hover:text-[#d4af37] transition-colors duration-300 font-medium">
              About
            </a>
            <a href="/contact" className="text-[#e8e8e8] hover:text-[#d4af37] transition-colors duration-300 font-medium">
              Contact
            </a>
            
            <Button className="bg-gradient-to-r from-[#d4af37] to-[#f4d03f] text-[#0a0a0a] font-semibold hover:scale-105 transition-transform duration-300 shadow-lg">
              Get Quote
            </Button>
          </div>
          
          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="lg:hidden text-white p-2 hover:text-[#d4af37] transition-colors duration-300"
          >
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>
      
      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="lg:hidden bg-[#0a0a0a]/95 backdrop-blur-lg border-t border-[#2d2d2d]">
          <div className="px-6 py-4 space-y-4">
            <a href="/" className="block text-[#e8e8e8] hover:text-[#d4af37] transition-colors duration-300 font-medium">
              Home
            </a>
            
            {/* Mobile Products Menu */}
            <div className="space-y-2">
              <div className="text-[#d4af37] font-medium">Products</div>
              {navigationData.productSubmenu.map((item, index) => (
                <a
                  key={index}
                  href={item.path}
                  className="block pl-4 text-[#e8e8e8] hover:text-[#d4af37] transition-colors duration-300"
                >
                  {item.name}
                </a>
              ))}
            </div>
            
            <a href="/about" className="block text-[#e8e8e8] hover:text-[#d4af37] transition-colors duration-300 font-medium">
              About
            </a>
            <a href="/contact" className="block text-[#e8e8e8] hover:text-[#d4af37] transition-colors duration-300 font-medium">
              Contact
            </a>
            
            <Button className="w-full bg-gradient-to-r from-[#d4af37] to-[#f4d03f] text-[#0a0a0a] font-semibold">
              Get Quote
            </Button>
          </div>
        </div>
      )}
    </nav>
  );
};

export default LuxuryNavigation;