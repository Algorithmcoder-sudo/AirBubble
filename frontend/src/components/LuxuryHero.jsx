import React, { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { Play } from 'lucide-react';
import { useCompanyData } from '../hooks/useCompanyData';
import { useProductCategories } from '../hooks/useProductCategories';
import { Button } from './ui/button';

const LuxuryHero = () => {
  const heroRef = useRef(null);
  const titleRef = useRef(null);
  const leftVideoRef = useRef(null);
  const rightVideoRef = useRef(null);
  const [leftHover, setLeftHover] = useState(false);
  const [rightHover, setRightHover] = useState(false);
  const [playingLeft, setPlayingLeft] = useState(false);
  const [playingRight, setPlayingRight] = useState(false);

  // Use API data instead of mock data
  const { companyData } = useCompanyData();
  const { categories: productCategories } = useProductCategories();

  // Show loading state if data is not ready
  if (!companyData || !productCategories || productCategories.length < 2) {
    return (
      <section className="relative h-screen flex items-center justify-center overflow-hidden bg-[#0a0a0a]">
        <div className="text-center">
          <div className="animate-spin w-8 h-8 border-2 border-[#d4af37] border-t-transparent rounded-full mx-auto mb-4"></div>
          <p className="text-[#e8e8e8]">Loading luxury experience...</p>
        </div>
      </section>
    );
  }

  useEffect(() => {
    // Cinematic entrance animation
    const tl = gsap.timeline();
    
    // Dark curtain lift effect
    tl.from('.hero-overlay', {
      scaleY: 1,
      transformOrigin: 'top',
      duration: 2.5,
      ease: "power3.inOut"
    })
    // Floating particles entrance
    .from('.floating-particle', {
      y: 100,
      opacity: 0,
      duration: 3,
      stagger: 0.1,
      ease: "power2.out"
    }, "-=2")
    // Title reveal with golden shimmer
    .from('.hero-title', {
      y: 120,
      opacity: 0,
      duration: 2,
      ease: "power3.out"
    }, "-=1.5")
    // Subtitle elegant fade
    .from('.hero-subtitle', {
      y: 60,
      opacity: 0,
      duration: 1.5,
      ease: "power2.out"
    }, "-=1")
    // Side panels entrance
    .from('.side-panel', {
      x: (index, target) => target.classList.contains('left') ? -300 : 300,
      opacity: 0,
      duration: 1.8,
      ease: "power3.out"
    }, "-=1");

    // Continuous floating animation for particles
    gsap.to('.floating-particle', {
      y: -20,
      duration: 3,
      ease: "power1.inOut",
      stagger: 0.2,
      repeat: -1,
      yoyo: true
    });

  }, []);

  const handleLeftHover = (isHovering) => {
    setLeftHover(isHovering);
    if (isHovering) {
      setPlayingLeft(true);
      gsap.to(leftVideoRef.current, {
        scale: 1.05,
        duration: 0.6,
        ease: "power2.out"
      });
    } else {
      setPlayingLeft(false);
      gsap.to(leftVideoRef.current, {
        scale: 1,
        duration: 0.6,
        ease: "power2.out"
      });
    }
  };

  const handleRightHover = (isHovering) => {
    setRightHover(isHovering);
    if (isHovering) {
      setPlayingRight(true);
      gsap.to(rightVideoRef.current, {
        scale: 1.05,
        duration: 0.6,
        ease: "power2.out"
      });
    } else {
      setPlayingRight(false);
      gsap.to(rightVideoRef.current, {
        scale: 1,
        duration: 0.6,
        ease: "power2.out"
      });
    }
  };

  return (
    <section ref={heroRef} className="relative h-screen flex items-center justify-center overflow-hidden bg-[#0a0a0a]">
      {/* Dark Luxury Background */}
      <div className="absolute inset-0 bg-gradient-radial from-[#1a1a1a] via-[#0a0a0a] to-[#000000]"></div>
      
      {/* Animated Background Elements */}
      <div className="absolute inset-0">
        {/* Floating Luxury Particles */}
        {Array.from({ length: 20 }, (_, i) => (
          <div
            key={i}
            className="floating-particle absolute w-2 h-2 rounded-full bg-[#d4af37] opacity-20"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 5}s`
            }}
          />
        ))}
        
        {/* Subtle Light Rays */}
        <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-96 h-96 bg-gradient-radial from-[#d4af37] opacity-5 blur-3xl"></div>
      </div>
      
      {/* Dark Overlay for Cinematic Effect */}
      <div className="hero-overlay absolute inset-0 bg-[#0a0a0a]"></div>
      
      {/* Left Side Panel - Air Bubble Rolls */}
      <div 
        className="side-panel left absolute left-0 top-0 w-1/3 h-full cursor-pointer group"
        onMouseEnter={() => handleLeftHover(true)}
        onMouseLeave={() => handleLeftHover(false)}
      >
        <div ref={leftVideoRef} className="relative w-full h-full overflow-hidden">
          {/* Video Background */}
          <div className="absolute inset-0">
            <img 
              src={productCategories[0].thumbnailUrl}
              alt={productCategories[0].name}
              className="w-full h-full object-cover transition-all duration-500"
              style={{
                filter: playingLeft ? 'brightness(1.2) contrast(1.1)' : 'brightness(0.8)',
                transform: playingLeft ? 'scale(1.05)' : 'scale(1)'
              }}
            />
            {/* Video Overlay Effect */}
            {playingLeft && (
              <div className="absolute inset-0 bg-gradient-to-br from-blue-500/20 via-transparent to-purple-500/20 animate-pulse"></div>
            )}
          </div>
          
          {/* Luxury Overlay */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#0a0a0a]/80 via-transparent to-transparent group-hover:from-[#0a0a0a]/60 transition-all duration-500"></div>
          
          {/* Content */}
          <div className="absolute bottom-16 left-8 text-white z-10">
            <h3 className="text-2xl font-serif font-semibold mb-2 group-hover:text-[#d4af37] transition-colors duration-300">
              {productCategories[0].name}
            </h3>
            <p className="text-sm text-gray-300 mb-4 max-w-xs">
              {productCategories[0].description}
            </p>
            <Button 
              variant="outline" 
              className="border-[#d4af37] text-[#d4af37] hover:bg-[#d4af37] hover:text-black transition-all duration-300"
            >
              Shop Now
            </Button>
          </div>
          
          {/* Play Icon Overlay */}
          {!playingLeft && (
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-16 h-16 rounded-full bg-[#d4af37]/20 backdrop-blur-sm flex items-center justify-center group-hover:bg-[#d4af37]/40 transition-all duration-300">
                <Play className="w-6 h-6 text-[#d4af37] ml-1" />
              </div>
            </div>
          )}
        </div>
      </div>
      
      {/* Center Logo Section */}
      <div className="relative z-20 text-center max-w-2xl mx-auto px-6">
        <h1 ref={titleRef} className="hero-title text-6xl lg:text-8xl font-serif font-semibold mb-4 bg-gradient-to-r from-[#d4af37] to-[#f4d03f] bg-clip-text text-transparent leading-tight">
          {companyInfo.name}
        </h1>
        
        <p className="hero-subtitle text-lg text-[#e8e8e8] max-w-xl mx-auto mb-8 opacity-90 leading-relaxed">
          {companyInfo.tagline}
        </p>
        
        <div className="flex flex-col items-center space-y-6">
          <div className="w-px h-16 bg-gradient-to-b from-[#d4af37] to-transparent animate-pulse"></div>
          <span className="text-sm font-light tracking-wider text-[#e8e8e8]">DISCOVER EXCELLENCE</span>
        </div>
      </div>
      
      {/* Right Side Panel - Stretch Films */}
      <div 
        className="side-panel right absolute right-0 top-0 w-1/3 h-full cursor-pointer group"
        onMouseEnter={() => handleRightHover(true)}
        onMouseLeave={() => handleRightHover(false)}
      >
        <div ref={rightVideoRef} className="relative w-full h-full overflow-hidden">
          {/* Video Background */}
          <div className="absolute inset-0">
            <img 
              src={productCategories[1].thumbnailUrl}
              alt={productCategories[1].name}
              className="w-full h-full object-cover transition-all duration-500"
              style={{
                filter: playingRight ? 'brightness(1.2) contrast(1.1)' : 'brightness(0.8)',
                transform: playingRight ? 'scale(1.05)' : 'scale(1)'
              }}
            />
            {/* Video Overlay Effect */}
            {playingRight && (
              <div className="absolute inset-0 bg-gradient-to-bl from-green-500/20 via-transparent to-teal-500/20 animate-pulse"></div>
            )}
          </div>
          
          {/* Luxury Overlay */}
          <div className="absolute inset-0 bg-gradient-to-l from-[#0a0a0a]/80 via-transparent to-transparent group-hover:from-[#0a0a0a]/60 transition-all duration-500"></div>
          
          {/* Content */}
          <div className="absolute bottom-16 right-8 text-white z-10 text-right">
            <h3 className="text-2xl font-serif font-semibold mb-2 group-hover:text-[#d4af37] transition-colors duration-300">
              {productCategories[1].name}
            </h3>
            <p className="text-sm text-gray-300 mb-4 max-w-xs">
              {productCategories[1].description}
            </p>
            <Button 
              variant="outline" 
              className="border-[#d4af37] text-[#d4af37] hover:bg-[#d4af37] hover:text-black transition-all duration-300"
            >
              Shop Now
            </Button>
          </div>
          
          {/* Play Icon Overlay */}
          {!playingRight && (
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-16 h-16 rounded-full bg-[#d4af37]/20 backdrop-blur-sm flex items-center justify-center group-hover:bg-[#d4af37]/40 transition-all duration-300">
                <Play className="w-6 h-6 text-[#d4af37] ml-1" />
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default LuxuryHero;