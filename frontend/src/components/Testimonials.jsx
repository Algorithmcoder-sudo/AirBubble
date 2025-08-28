import React, { useRef, useEffect, useState } from 'react';
import { gsap } from 'gsap';
import { Star, Quote, ChevronLeft, ChevronRight } from 'lucide-react';
import { useTestimonials } from '../hooks/useTestimonials';
import { Button } from './ui/button';
import { Card, CardContent } from './ui/card';

const TestimonialCard = ({ testimonial, isActive }) => {
  return (
    <Card className={`bg-gradient-to-br from-[#1a1a1a] to-[#0a0a0a] border-[#2d2d2d] transition-all duration-500 ${isActive ? 'scale-105 border-[#d4af37]/50' : 'scale-95 opacity-70'}`}>
      <CardContent className="p-8 text-center">
        <Quote className="w-8 h-8 text-[#d4af37] mx-auto mb-6" />
        
        <p className="text-[#e8e8e8] text-lg leading-relaxed mb-8 italic">
          "{testimonial.review}"
        </p>
        
        {/* Star Rating */}
        <div className="flex items-center justify-center space-x-1 mb-6">
          {[...Array(testimonial.rating)].map((_, i) => (
            <Star key={i} className="w-4 h-4 fill-[#d4af37] text-[#d4af37]" />
          ))}
        </div>
        
        <div className="border-t border-[#2d2d2d] pt-6">
          <h4 className="text-white font-semibold text-lg mb-1">
            {testimonial.name}
          </h4>
          <p className="text-[#d4af37] text-sm">
            {testimonial.company}
          </p>
        </div>
      </CardContent>
    </Card>
  );
};

const Testimonials = () => {
  const sectionRef = useRef(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const { testimonials, loading } = useTestimonials({ featured: true });
  
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            gsap.from('.testimonial-header', {
              y: 60,
              opacity: 0,
              duration: 1,
              ease: "power3.out"
            });
            
            gsap.from('.testimonial-card', {
              y: 80,
              opacity: 0,
              duration: 1,
              stagger: 0.2,
              delay: 0.3,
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
  
  const nextTestimonial = () => {
    if (testimonials.length > 0) {
      setCurrentIndex((prev) => (prev + 1) % testimonials.length);
    }
  };
  
  const prevTestimonial = () => {
    if (testimonials.length > 0) {
      setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
    }
  };

  if (loading) {
    return (
      <section className="py-20 bg-gradient-to-b from-[#1a1a1a] to-[#0a0a0a]">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <div className="animate-spin w-8 h-8 border-2 border-[#d4af37] border-t-transparent rounded-full mx-auto mb-4"></div>
          <p className="text-[#e8e8e8]">Loading testimonials...</p>
        </div>
      </section>
    );
  }
  
  return (
    <section ref={sectionRef} className="py-20 bg-gradient-to-b from-[#1a1a1a] to-[#0a0a0a] relative overflow-hidden">
      {/* Background Patterns */}
      <div className="absolute inset-0">
        <div className="absolute top-10 left-10 w-32 h-32 border border-[#d4af37]/10 rounded-full"></div>
        <div className="absolute bottom-10 right-10 w-48 h-48 border border-[#d4af37]/5 rounded-full"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-[#d4af37] opacity-2 rounded-full blur-3xl"></div>
      </div>
      
      <div className="max-w-6xl mx-auto px-6 relative z-10">
        {/* Section Header */}
        <div className="testimonial-header text-center mb-16">
          <div className="flex items-center justify-center space-x-2 mb-4">
            <Star className="w-5 h-5 text-[#d4af37]" />
            <span className="text-[#d4af37] text-sm font-medium tracking-wider uppercase">Client Stories</span>
            <Star className="w-5 h-5 text-[#d4af37]" />
          </div>
          <h2 className="text-4xl lg:text-5xl font-serif font-semibold text-white mb-6">
            What Our Clients Say
          </h2>
          <p className="text-lg text-[#e8e8e8] max-w-2xl mx-auto leading-relaxed">
            Trusted by hundreds of businesses across India for our exceptional quality 
            and reliable service in packaging solutions.
          </p>
        </div>
        
        {/* Testimonial Carousel */}
        <div className="relative">
          {/* Navigation Buttons */}
          <div className="absolute top-1/2 -translate-y-1/2 -left-12 z-20">
            <Button
              variant="outline"
              size="sm"
              onClick={prevTestimonial}
              className="w-10 h-10 rounded-full border-[#d4af37] text-[#d4af37] hover:bg-[#d4af37] hover:text-[#0a0a0a] transition-all duration-300"
            >
              <ChevronLeft className="w-4 h-4" />
            </Button>
          </div>
          
          <div className="absolute top-1/2 -translate-y-1/2 -right-12 z-20">
            <Button
              variant="outline"
              size="sm"
              onClick={nextTestimonial}
              className="w-10 h-10 rounded-full border-[#d4af37] text-[#d4af37] hover:bg-[#d4af37] hover:text-[#0a0a0a] transition-all duration-300"
            >
              <ChevronRight className="w-4 h-4" />
            </Button>
          </div>
          
          {/* Testimonial Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="testimonial-card">
                <TestimonialCard
                  testimonial={testimonial}
                  isActive={index === currentIndex}
                />
              </div>
            ))}
          </div>
          
          {/* Indicators */}
          <div className="flex items-center justify-center space-x-3 mt-12">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                className={`w-3 h-3 rounded-full transition-all duration-300 ${
                  index === currentIndex 
                    ? 'bg-[#d4af37] scale-125' 
                    : 'bg-[#2d2d2d] hover:bg-[#d4af37]/50'
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;