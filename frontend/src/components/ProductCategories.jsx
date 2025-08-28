import React, { useRef, useEffect } from 'react';
import { gsap } from 'gsap';
import { ArrowRight, Package, Shield, Zap, Star, Award, CheckCircle } from 'lucide-react';
import { useProductCategories } from '../hooks/useProductCategories';
import { Button } from './ui/button';
import { Card, CardContent } from './ui/card';

const ProductCategoryCard = ({ product, index }) => {
  const cardRef = useRef(null);
  const overlayRef = useRef(null);
  
  const handleCardEnter = () => {
    gsap.to(cardRef.current, {
      y: -15,
      scale: 1.03,
      duration: 0.6,
      ease: "power2.out"
    });
    
    gsap.to(overlayRef.current, {
      opacity: 0.9,
      duration: 0.4,
      ease: "power2.out"
    });
  };

  const handleCardLeave = () => {
    gsap.to(cardRef.current, {
      y: 0,
      scale: 1,
      duration: 0.6,
      ease: "power2.out"
    });
    
    gsap.to(overlayRef.current, {
      opacity: 0.7,
      duration: 0.4,
      ease: "power2.out"
    });
  };

  const getProductIcon = (type) => {
    switch(type) {
      case 'air-bubble': return <Zap className="w-6 h-6" />;
      case 'stretch': return <Shield className="w-6 h-6" />;
      case 'corrugated': return <Package className="w-6 h-6" />;
      default: return <Package className="w-6 h-6" />;
    }
  };

  return (
    <div 
      ref={cardRef}
      className="group relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#1a1a1a] to-[#0a0a0a] shadow-2xl cursor-pointer h-80 border border-[#2d2d2d] hover:border-[#d4af37]/50 transition-all duration-500"
      onMouseEnter={handleCardEnter}
      onMouseLeave={handleCardLeave}
    >
      {/* Product Background Image */}
      <div className="absolute inset-0">
        <img 
          src={product.backgroundImage} 
          alt={product.name}
          className="w-full h-full object-cover opacity-40 group-hover:opacity-60 transition-opacity duration-500"
        />
      </div>
      
      {/* Luxury Overlay */}
      <div 
        ref={overlayRef}
        className="absolute inset-0 bg-gradient-to-br from-[#0a0a0a]/70 to-[#1a1a1a]/70 opacity-70"
      />
      
      {/* Card Content */}
      <div className="relative z-10 p-8 h-full flex flex-col justify-between">
        <div>
          <div className="w-12 h-12 mb-6 text-[#d4af37] bg-[#d4af37]/10 rounded-lg flex items-center justify-center backdrop-blur-sm">
            {getProductIcon(product.type)}
          </div>
          <h3 className="text-2xl font-serif font-semibold text-white mb-4">
            {product.name}
          </h3>
          <p className="text-[#e8e8e8] text-sm leading-relaxed opacity-90 mb-4">
            {product.description}
          </p>
          
          {/* Features List */}
          <div className="space-y-2">
            {product.features.slice(0, 2).map((feature, idx) => (
              <div key={idx} className="flex items-center space-x-2">
                <CheckCircle className="w-3 h-3 text-[#d4af37]" />
                <span className="text-xs text-[#e8e8e8]">{feature}</span>
              </div>
            ))}
          </div>
        </div>
        
        <div className="flex items-center justify-between">
          <div className="flex flex-col">
            <span className="text-[#d4af37] font-medium text-sm tracking-wide">
              {product.productCount} Products
            </span>
            <span className="text-[#e8e8e8] text-xs opacity-75">
              Premium Quality
            </span>
          </div>
          <div className="w-10 h-10 rounded-full border-2 border-[#d4af37] flex items-center justify-center group-hover:bg-[#d4af37] group-hover:text-[#0a0a0a] transition-all duration-300">
            <ArrowRight className="w-4 h-4" />
          </div>
        </div>
      </div>
      
      {/* Premium Glow Effect */}
      <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-30 transition-opacity duration-300 bg-gradient-to-r from-[#d4af37]/20 to-[#f4d03f]/20 blur-sm"></div>
    </div>
  );
};

const ProductCategories = () => {
  const sectionRef = useRef(null);
  const { categories: productCategories, loading } = useProductCategories();
  
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            gsap.from('.product-card', {
              y: 100,
              opacity: 0,
              duration: 1,
              stagger: 0.2,
              ease: "power3.out"
            });
          }
        });
      },
      { threshold: 0.1 }
    );
    
    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }
    
    return () => observer.disconnect();
  }, []);

  if (loading) {
    return (
      <section className="py-20 bg-gradient-to-b from-[#1a1a1a] to-[#0a0a0a]">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <div className="animate-spin w-8 h-8 border-2 border-[#d4af37] border-t-transparent rounded-full mx-auto mb-4"></div>
          <p className="text-[#e8e8e8]">Loading product categories...</p>
        </div>
      </section>
    );
  }
  
  return (
    <section ref={sectionRef} className="py-20 bg-gradient-to-b from-[#1a1a1a] to-[#0a0a0a]">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="flex items-center justify-center space-x-2 mb-4">
            <Star className="w-5 h-5 text-[#d4af37]" />
            <span className="text-[#d4af37] text-sm font-medium tracking-wider uppercase">Premium Collection</span>
            <Star className="w-5 h-5 text-[#d4af37]" />
          </div>
          <h2 className="text-4xl lg:text-5xl font-serif font-semibold text-white mb-6">
            Luxury Packaging Solutions
          </h2>
          <p className="text-lg text-[#e8e8e8] max-w-3xl mx-auto leading-relaxed">
            Discover our premium range of packaging materials, each crafted with precision 
            and designed to exceed the highest standards of quality and performance.
          </p>
        </div>
        
        {/* Product Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {productCategories.map((product, index) => (
            <div key={product.id} className="product-card">
              <ProductCategoryCard product={product} index={index} />
            </div>
          ))}
        </div>
        
        {/* CTA Section */}
        <div className="text-center mt-16">
          <Button 
            size="lg"
            className="bg-gradient-to-r from-[#d4af37] to-[#f4d03f] text-[#0a0a0a] font-semibold text-lg px-12 py-4 hover:scale-105 transition-transform duration-300 shadow-2xl"
          >
            View Complete Catalog
          </Button>
        </div>
      </div>
    </section>
  );
};

export default ProductCategories;