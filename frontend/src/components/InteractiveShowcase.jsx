import React, { useRef, useEffect, useState } from 'react';
import { gsap } from 'gsap';
import { ArrowRight, Package, Shield, Zap } from 'lucide-react';
import { useBubbleWrapConfig, useStretchFilmConfig, useCorrugatedBoxConfig } from '../hooks/useInteractiveElements';
import { Button } from './ui/button';
import { Card, CardContent } from './ui/card';

const BubbleWrapInteraction = () => {
  const { config: bubbleConfig } = useBubbleWrapConfig();
  const [bubbles, setBubbles] = useState([]);
  const [poppedCount, setPoppedCount] = useState(0);

  // Initialize bubbles when config is loaded
  useEffect(() => {
    if (bubbleConfig) {
      setBubbles(
        Array.from({ length: bubbleConfig.bubbleCount || 40 }, (_, i) => ({
          id: i,
          row: Math.floor(i / (bubbleConfig.cols || 8)),
          col: i % (bubbleConfig.cols || 8),
          popped: false,
          x: (i % (bubbleConfig.cols || 8)) * 60 + 30,
          y: Math.floor(i / (bubbleConfig.cols || 8)) * 60 + 30
        }))
      );
    }
  }, [bubbleConfig]);

  if (!bubbleConfig) {
    return (
      <div className="bubble-wrap-container relative w-full h-96 bg-gradient-to-b from-gray-800 to-gray-900 rounded-xl overflow-hidden flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin w-6 h-6 border-2 border-[#d4af37] border-t-transparent rounded-full mx-auto mb-2"></div>
          <p className="text-white text-sm">Loading bubble wrap...</p>
        </div>
      </div>
    );
  }

  const handleBubblePop = (bubbleId) => {
    setBubbles(prev => prev.map(bubble => 
      bubble.id === bubbleId ? { ...bubble, popped: true } : bubble
    ));
    
    // Visual pop animation
    gsap.to(`#bubble-${bubbleId}`, {
      scale: 1.3,
      opacity: 0,
      duration: 0.4,
      ease: "back.out(1.7)"
    });
    
    // Reveal content behind this specific bubble
    gsap.to(`#content-${bubbleId}`, {
      opacity: 1,
      scale: 1,
      duration: 0.6,
      delay: 0.2,
      ease: "power2.out"
    });
    
    setPoppedCount(prev => prev + 1);
    
    // Mock sound effect
    console.log('🎵 Bubble pop sound played');
  };

  const getContentForBubble = (bubbleId) => {
    if (!bubbleConfig || !bubbleConfig.revealContent) return 'Premium';
    return bubbleConfig.revealContent[bubbleId] || 'Premium';
  };

  return (
    <div className="bubble-wrap-container relative w-full h-96 bg-gradient-to-b from-gray-800 to-gray-900 rounded-xl overflow-hidden">
      {/* Bubble Wrap Background Texture */}
      <div className="absolute inset-0 opacity-30 bg-gradient-to-br from-blue-900/20 to-purple-900/20"></div>
      
      {/* Individual Bubbles */}
      {bubbles.map((bubble) => (
        <div
          key={bubble.id}
          id={`bubble-${bubble.id}`}
          className="absolute cursor-pointer transform hover:scale-105 transition-transform"
          style={{
            left: bubble.x,
            top: bubble.y,
            width: 48,
            height: 48
          }}
          onClick={() => !bubble.popped && handleBubblePop(bubble.id)}
        >
          {/* Bubble Visual */}
          {!bubble.popped && (
            <div className="bubble-dome relative w-full h-full">
              <div className="w-full h-full rounded-full bg-gradient-to-br from-blue-200 via-blue-100 to-blue-300 shadow-inner border border-blue-300 hover:shadow-lg transition-all duration-200">
                {/* Realistic highlight */}
                <div className="absolute top-2 left-2 w-3 h-3 rounded-full bg-white opacity-60"></div>
              </div>
            </div>
          )}
          
          {/* Hidden Content Behind Each Bubble */}
          <div
            id={`content-${bubble.id}`}
            className="absolute inset-0 opacity-0 scale-0 flex items-center justify-center text-xs text-[#d4af37] font-medium bg-[#1a1a1a] rounded-full border border-[#d4af37]/30"
          >
            {getContentForBubble(bubble.id)}
          </div>
        </div>
      ))}
      
      {/* Progress Indicator */}
      <div className="absolute bottom-4 left-4 text-white text-sm bg-black/50 rounded-lg px-3 py-1">
        Pop bubbles to reveal features: {poppedCount}/40
      </div>
      
      {/* Reset Button */}
      <div className="absolute bottom-4 right-4">
        <Button 
          variant="outline" 
          size="sm"
          className="border-[#d4af37] text-[#d4af37] hover:bg-[#d4af37] hover:text-black"
          onClick={() => {
            setBubbles(prev => prev.map(bubble => ({ ...bubble, popped: false })));
            setPoppedCount(0);
            gsap.set('.bubble-dome', { scale: 1, opacity: 1 });
            gsap.set('[id^="content-"]', { opacity: 0, scale: 0 });
          }}
        >
          Reset
        </Button>
      </div>
    </div>
  );
};

const StretchFilmInteraction = () => {
  const filmRef = useRef(null);
  const { config: stretchConfig } = useStretchFilmConfig();
  const [isStretching, setIsStretching] = useState(false);
  const [stretchAmount, setStretchAmount] = useState(0);

  if (!stretchConfig) {
    return (
      <div className="stretch-film-container relative w-full h-64 bg-[#2d2d2d] rounded-xl overflow-hidden flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin w-6 h-6 border-2 border-[#d4af37] border-t-transparent rounded-full mx-auto mb-2"></div>
          <p className="text-white text-sm">Loading stretch film...</p>
        </div>
      </div>
    );
  }
  
  const handleStretchStart = (e) => {
    setIsStretching(true);
    const initialX = e.clientX;
    
    const handleStretchMove = (moveEvent) => {
      const deltaX = moveEvent.clientX - initialX;
      const stretch = Math.min(Math.max(deltaX / 200, 0), 2);
      setStretchAmount(stretch);
      
      // Real-time stretch animation
      if (filmRef.current) {
        gsap.set('.stretch-film-layer', {
          scaleX: 1 + stretch * 0.5,
          skewX: stretch * 3,
          opacity: 1 - stretch * 0.3
        });
        
        // Reveal content progressively
        gsap.set('.stretch-reveal-content', {
          clipPath: `polygon(0 0, ${stretch * 50}% 0, ${stretch * 50}% 100%, 0 100%)`,
          opacity: stretch * 0.8
        });
      }
      
      // Mock stretch sound effect
      if (stretch > 0.1) {
        console.log(`🎵 Stretch sound at ${Math.round(stretch * 100)}% intensity`);
      }
    };
    
    const handleStretchEnd = () => {
      setIsStretching(false);
      // Elastic snap-back animation
      gsap.to('.stretch-film-layer', {
        scaleX: 1,
        skewX: 0,
        opacity: 1,
        duration: 0.8,
        ease: "elastic.out(1, 0.3)"
      });
      
      gsap.to('.stretch-reveal-content', {
        clipPath: 'polygon(0 0, 0% 0, 0% 100%, 0 100%)',
        opacity: 0,
        duration: 0.8,
        ease: "elastic.out(1, 0.3)"
      });
      
      setStretchAmount(0);
      
      document.removeEventListener('mousemove', handleStretchMove);
      document.removeEventListener('mouseup', handleStretchEnd);
    };
    
    document.addEventListener('mousemove', handleStretchMove);
    document.addEventListener('mouseup', handleStretchEnd);
  };

  return (
    <div 
      ref={filmRef}
      className="stretch-film-container relative w-full h-64 bg-[#2d2d2d] rounded-xl overflow-hidden cursor-grab active:cursor-grabbing"
      onMouseDown={handleStretchStart}
    >
      {/* Stretch Film Layer */}
      <div className="stretch-film-layer absolute inset-0 bg-gradient-to-r from-gray-300 via-gray-200 to-gray-300 opacity-80">
        {/* Realistic Film Texture */}
        <div className="absolute inset-0 bg-gradient-to-br from-transparent via-white/10 to-transparent opacity-40"></div>
        
        {/* Stretch Indicators */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-gray-600 font-medium text-center">
            {isStretching ? (
              <div>
                <div className="text-lg">Stretch: {Math.round(stretchAmount * 100)}%</div>
                <div className="text-sm">Tensile Strength: {Math.round(300 - (stretchAmount * 100))} MPa</div>
              </div>
            ) : (
              <div>
                <div className="text-lg">Click & Drag to Stretch</div>
                <div className="text-sm">Experience Premium Quality</div>
              </div>
            )}
          </div>
        </div>
      </div>
      
      {/* Hidden Content Behind Film */}
      <div className="stretch-reveal-content absolute inset-0 flex items-center justify-center bg-[#0a0a0a] text-white opacity-0">
        <div className="text-center">
          <Shield className="w-8 h-8 text-[#d4af37] mx-auto mb-2" />
          <h4 className="text-xl font-semibold mb-2">Stretch Film Specifications</h4>
          <p className="text-sm text-gray-300">High-tensile strength • Crystal clarity • Superior cling</p>
          <div className="mt-4 space-y-1 text-xs">
            <div>Material: {stretchConfig.revealSpecs?.material || 'Premium LLDPE'}</div>
            <div>Thickness: {stretchConfig.revealSpecs?.thickness || '15-25 microns'}</div>
            <div>Stretch: {stretchConfig.revealSpecs?.stretch || 'Up to 300%'}</div>
          </div>
        </div>
      </div>
    </div>
  );
};

const BoxOpeningEffect = () => {
  const boxRef = useRef(null);
  const { config: boxConfig } = useCorrugatedBoxConfig();
  const [isOpen, setIsOpen] = useState(false);

  if (!boxConfig) {
    return (
      <div className="box-container relative w-full h-96 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin w-6 h-6 border-2 border-[#d4af37] border-t-transparent rounded-full mx-auto mb-2"></div>
          <p className="text-white text-sm">Loading corrugated box...</p>
        </div>
      </div>
    );
  }
  
  const handleBoxOpen = () => {
    if (isOpen) return;
    
    setIsOpen(true);
    
    const tl = gsap.timeline();
    
    // Mock box opening sound
    console.log('🎵 Cardboard box opening sound played');
    
    // Box lid animation with realistic 3D rotation
    tl.to('.box-lid', {
      rotationX: -145,
      transformOrigin: 'bottom',
      duration: 1.8,
      ease: "power2.inOut"
    })
    // Dust particles effect
    .to('.dust-particle', {
      y: -60,
      x: 'random(-30, 30)',
      opacity: 0,
      duration: 2,
      stagger: 0.05,
      ease: "power1.out"
    }, "-=1.5")
    // Contents rising from box
    .from('.box-content-item', {
      y: 50,
      rotationX: 90,
      opacity: 0,
      duration: 1.2,
      stagger: 0.15,
      ease: "back.out(1.7)"
    }, "-=1")
    // Information cards revealing
    .from('.info-card', {
      scale: 0,
      rotation: 180,
      opacity: 0,
      duration: 0.8,
      stagger: 0.1,
      ease: "back.out(1.7)"
    }, "-=0.5");
  };

  const resetBox = () => {
    setIsOpen(false);
    gsap.set('.box-lid', { rotationX: 0 });
    gsap.set('.dust-particle', { y: 0, x: 0, opacity: 0 });
    gsap.set('.box-content-item', { y: 0, rotationX: 0, opacity: 0 });
    gsap.set('.info-card', { scale: 0, rotation: 0, opacity: 0 });
  };

  return (
    <div className="box-container relative w-full h-96 flex items-center justify-center" style={{ perspective: '1000px' }}>
      <div 
        ref={boxRef}
        className="relative cursor-pointer"
        style={{ transformStyle: 'preserve-3d' }}
        onClick={handleBoxOpen}
      >
        {/* Box Base */}
        <div className="box-base w-64 h-32 bg-gradient-to-b from-yellow-800 to-yellow-900 rounded-lg shadow-2xl relative">
          <div className="absolute inset-0 opacity-60 rounded-lg bg-gradient-to-br from-yellow-700/50 to-yellow-900/50"></div>
        </div>
        
        {/* Box Lid */}
        <div 
          className="box-lid absolute top-0 left-0 w-64 h-6 bg-gradient-to-b from-yellow-700 to-yellow-800 rounded-t-lg"
          style={{ transformOrigin: 'bottom', transformStyle: 'preserve-3d' }}
        >
          <div className="absolute inset-0 opacity-60 rounded-t-lg bg-gradient-to-br from-yellow-600/50 to-yellow-800/50"></div>
          
          {/* Box Opening Hint */}
          {!isOpen && (
            <div className="absolute -top-8 left-1/2 transform -translate-x-1/2 text-[#d4af37] text-sm font-medium animate-bounce">
              <Package className="w-4 h-4 mx-auto mb-1" />
              Click to Open
            </div>
          )}
        </div>
        
        {/* Dust Particles */}
        {Array.from({ length: 10 }, (_, i) => (
          <div 
            key={i}
            className="dust-particle absolute w-1 h-1 bg-yellow-600 rounded-full opacity-0"
            style={{
              left: `${50 + Math.random() * 20}%`,
              top: `${30 + Math.random() * 20}%`
            }}
          />
        ))}
        
        {/* Box Contents (Initially Hidden) */}
        <div className="absolute top-8 left-4 right-4 bottom-4">
          {interactiveElements.corrugatedBox.contents.map((item, index) => (
            <div 
              key={index}
              className={`box-content-item w-full h-6 bg-gradient-to-r from-${item.color}-600 to-${item.color}-700 rounded mb-2 opacity-0 flex items-center px-2`}
            >
              <span className="text-white text-xs">{item.name}</span>
            </div>
          ))}
        </div>
        
        {/* Information Cards */}
        <div className="absolute -right-20 top-0 space-y-2">
          {interactiveElements.corrugatedBox.specifications.map((spec, index) => (
            <div key={index} className="info-card bg-[#0a0a0a] text-white p-3 rounded-lg shadow-lg opacity-0 max-w-48 border border-[#d4af37]/20">
              <h5 className="text-sm font-semibold text-[#d4af37]">{spec.name}</h5>
              <p className="text-xs text-gray-300">{spec.description}</p>
            </div>
          ))}
        </div>
      </div>
      
      {/* Reset Button */}
      {isOpen && (
        <div className="absolute bottom-4 right-4">
          <Button 
            variant="outline" 
            size="sm"
            className="border-[#d4af37] text-[#d4af37] hover:bg-[#d4af37] hover:text-black"
            onClick={resetBox}
          >
            Reset
          </Button>
        </div>
      )}
    </div>
  );
};

const InteractiveShowcase = () => {
  return (
    <section className="py-20 bg-gradient-to-b from-[#0a0a0a] to-[#1a1a1a]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-serif font-semibold text-white mb-6">
            Interactive Product Experience
          </h2>
          <p className="text-lg text-[#e8e8e8] max-w-3xl mx-auto">
            Experience our premium packaging solutions through engaging interactions that showcase quality and innovation.
          </p>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Air Bubble Wrap Interaction */}
          <Card className="bg-[#1a1a1a] border-[#2d2d2d] overflow-hidden">
            <CardContent className="p-6">
              <div className="flex items-center space-x-3 mb-4">
                <Zap className="w-6 h-6 text-[#d4af37]" />
                <h3 className="text-xl font-semibold text-white">Air Bubble Rolls</h3>
              </div>
              <p className="text-gray-300 text-sm mb-6">
                Pop the bubbles to discover premium features and specifications
              </p>
              <BubbleWrapInteraction />
            </CardContent>
          </Card>
          
          {/* Stretch Film Interaction */}
          <Card className="bg-[#1a1a1a] border-[#2d2d2d] overflow-hidden">
            <CardContent className="p-6">
              <div className="flex items-center space-x-3 mb-4">
                <Shield className="w-6 h-6 text-[#d4af37]" />
                <h3 className="text-xl font-semibold text-white">Stretch Films</h3>
              </div>
              <p className="text-gray-300 text-sm mb-6">
                Experience the stretching capability and reveal technical specifications
              </p>
              <StretchFilmInteraction />
            </CardContent>
          </Card>
          
          {/* Corrugated Box Interaction */}
          <Card className="bg-[#1a1a1a] border-[#2d2d2d] overflow-hidden">
            <CardContent className="p-6">
              <div className="flex items-center space-x-3 mb-4">
                <Package className="w-6 h-6 text-[#d4af37]" />
                <h3 className="text-xl font-semibold text-white">Corrugated Solutions</h3>
              </div>
              <p className="text-gray-300 text-sm mb-6">
                Open the box to explore our comprehensive packaging solutions
              </p>
              <BoxOpeningEffect />
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default InteractiveShowcase;