import React, { useRef, useEffect } from 'react';
import { gsap } from 'gsap';
import { Award, Shield, Truck, Users, Clock, Globe } from 'lucide-react';
import { Card, CardContent } from './ui/card';

const FeatureCard = ({ icon: Icon, title, description, index }) => {
  const cardRef = useRef(null);
  
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            gsap.from(cardRef.current, {
              y: 80,
              opacity: 0,
              duration: 0.8,
              delay: index * 0.1,
              ease: "power3.out"
            });
          }
        });
      },
      { threshold: 0.3 }
    );
    
    if (cardRef.current) {
      observer.observe(cardRef.current);
    }
    
    return () => observer.disconnect();
  }, [index]);
  
  const handleHover = () => {
    gsap.to(cardRef.current, {
      y: -10,
      duration: 0.3,
      ease: "power2.out"
    });
  };
  
  const handleLeave = () => {
    gsap.to(cardRef.current, {
      y: 0,
      duration: 0.3,
      ease: "power2.out"
    });
  };
  
  return (
    <Card 
      ref={cardRef}
      className="bg-gradient-to-br from-[#1a1a1a] to-[#0a0a0a] border-[#2d2d2d] hover:border-[#d4af37]/50 transition-all duration-500 group cursor-pointer"
      onMouseEnter={handleHover}
      onMouseLeave={handleLeave}
    >
      <CardContent className="p-8 text-center">
        <div className="w-16 h-16 mx-auto mb-6 bg-gradient-to-r from-[#d4af37] to-[#f4d03f] rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
          <Icon className="w-8 h-8 text-[#0a0a0a]" />
        </div>
        <h3 className="text-xl font-serif font-semibold text-white mb-4 group-hover:text-[#d4af37] transition-colors duration-300">
          {title}
        </h3>
        <p className="text-[#e8e8e8] leading-relaxed">
          {description}
        </p>
      </CardContent>
    </Card>
  );
};

const LuxuryFeatures = () => {
  const features = [
    {
      icon: Award,
      title: "Premium Quality",
      description: "Every product meets the highest international standards with rigorous quality control and premium materials."
    },
    {
      icon: Shield,
      title: "Superior Protection",
      description: "Advanced protection technology ensures your products remain safe during storage and transportation."
    },
    {
      icon: Truck,
      title: "Fast Delivery",
      description: "Efficient logistics network ensuring timely delivery across India with real-time tracking."
    },
    {
      icon: Users,
      title: "Expert Support",
      description: "Dedicated customer service team providing personalized solutions and technical expertise."
    },
    {
      icon: Clock,
      title: "On-Time Service",
      description: "Reliable scheduling and consistent delivery times to keep your operations running smoothly."
    },
    {
      icon: Globe,
      title: "Eco-Friendly",
      description: "Sustainable packaging solutions that reduce environmental impact while maintaining superior performance."
    }
  ];
  
  return (
    <section className="py-20 bg-gradient-to-b from-[#0a0a0a] to-[#1a1a1a] relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-20 left-20 w-64 h-64 bg-[#d4af37] opacity-5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-20 w-96 h-96 bg-[#f4d03f] opacity-3 rounded-full blur-3xl"></div>
      </div>
      
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-serif font-semibold text-white mb-6">
            Why Choose Mahavir Traders
          </h2>
          <p className="text-lg text-[#e8e8e8] max-w-3xl mx-auto leading-relaxed">
            Experience excellence through our commitment to quality, innovation, and customer satisfaction. 
            We deliver more than just packaging—we deliver peace of mind.
          </p>
        </div>
        
        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <FeatureCard
              key={index}
              icon={feature.icon}
              title={feature.title}
              description={feature.description}
              index={index}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default LuxuryFeatures;