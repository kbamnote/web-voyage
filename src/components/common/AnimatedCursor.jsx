import React, { useState, useEffect, useCallback, useRef } from 'react';
import { motion, useSpring, useMotionValue } from 'framer-motion';

const AnimatedCursor = () => {
  const [isHovering, setIsHovering] = useState(false);
  const [trailPoints, setTrailPoints] = useState([]);
  const lastPositionRef = useRef({ x: 0, y: 0 });
  const animationFrameRef = useRef();
  
  // Motion values for smooth cursor tracking
  const cursorX = useMotionValue(0);
  const cursorY = useMotionValue(0);
  
  // Spring configuration for smooth movement
  const springConfig = { damping: 25, stiffness: 700, mass: 0.5 };
  const x = useSpring(cursorX, springConfig);
  const y = useSpring(cursorY, springConfig);

  // Enhanced trail system with smooth interpolation
  const updateTrail = useCallback((currentX, currentY) => {
    const lastPos = lastPositionRef.current;
    const distance = Math.sqrt(
      Math.pow(currentX - lastPos.x, 2) + Math.pow(currentY - lastPos.y, 2)
    );
    
    // Only add trail points if cursor moved significantly
    if (distance > 5) {
      const newTrailPoint = {
        id: Date.now() + Math.random(),
        x: currentX,
        y: currentY,
        opacity: 1,
        scale: 1,
        timestamp: Date.now(),
      };
      
      setTrailPoints(prev => {
        const updated = [...prev, newTrailPoint];
        // Keep last 15 trail points for smoother effect
        return updated.slice(-15);
      });
      
      lastPositionRef.current = { x: currentX, y: currentY };
    }
  }, []);

  // Mouse move handler
  const handleMouseMove = useCallback((e) => {
    cursorX.set(e.clientX);
    cursorY.set(e.clientY);
    updateTrail(e.clientX, e.clientY);
  }, [cursorX, cursorY, updateTrail]);

  // Hover state handlers
  const handleMouseEnter = useCallback(() => {
    setIsHovering(true);
  }, []);

  const handleMouseLeave = useCallback(() => {
    setIsHovering(false);
  }, []);

  useEffect(() => {
    // Add global mouse move listener
    document.addEventListener('mousemove', handleMouseMove);
    
    // Add hover listeners to interactive elements
    const interactiveElements = document.querySelectorAll('a, button, .hoverable, [role="button"]');
    
    interactiveElements.forEach(el => {
      el.addEventListener('mouseenter', handleMouseEnter);
      el.addEventListener('mouseleave', handleMouseLeave);
    });

    // Cleanup function
    return () => {
      document.removeEventListener('mousemove', handleMouseMove);
      interactiveElements.forEach(el => {
        el.removeEventListener('mouseenter', handleMouseEnter);
        el.removeEventListener('mouseleave', handleMouseLeave);
      });
    };
  }, [handleMouseMove, handleMouseEnter, handleMouseLeave]);

  // Trail animation and cleanup effect
  useEffect(() => {
    const animateTrail = () => {
      setTrailPoints(prev => 
        prev.map((point, index) => {
          const age = Date.now() - point.timestamp;
          const maxAge = 800; // Trail lasts 800ms
          const progress = Math.min(age / maxAge, 1);
          
          return {
            ...point,
            opacity: Math.max(1 - progress, 0),
            scale: Math.max(1 - progress * 0.8, 0.2),
          };
        }).filter(point => point.opacity > 0.05)
      );
      
      animationFrameRef.current = requestAnimationFrame(animateTrail);
    };
    
    animationFrameRef.current = requestAnimationFrame(animateTrail);
    
    return () => {
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
    };
  }, []);

  return (
    <>
      {/* Main Cursor */}
      <motion.div
        className="fixed top-0 left-0 pointer-events-none z-[9999]"
        style={{
          x,
          y,
          translateX: '-50%',
          translateY: '-50%',
        }}
        animate={{
          scale: isHovering ? 1.8 : 1,
          backgroundColor: isHovering ? '#00FFFF' : '#ffffff',
        }}
        transition={{
          type: 'spring',
          damping: 20,
          stiffness: 400,
          mass: 0.8,
        }}
      >
        <div
          className="w-5 h-5 rounded-full"
          style={{
            background: isHovering 
              ? 'radial-gradient(circle, #00FFFF 0%, #00AEEF 50%, transparent 70%)'
              : 'radial-gradient(circle, #ffffff 0%, #ffffff 50%, transparent 70%)',
            boxShadow: isHovering
              ? '0 0 20px #00FFFF, 0 0 40px #00FFFF, 0 0 60px #00FFFF'
              : '0 0 10px #ffffff, 0 0 20px #ffffff',
            mixBlendMode: 'difference',
          }}
        />
      </motion.div>

      {/* Enhanced Trail Effect */}
      {trailPoints.map((point, index) => {
        const size = Math.max(3 + (point.scale * 8), 2); // Dynamic size based on scale
        const intensity = point.opacity;
        
        return (
          <motion.div
            key={point.id}
            className="fixed top-0 left-0 pointer-events-none z-[9998]"
            style={{
              x: point.x,
              y: point.y,
              translateX: '-50%',
              translateY: '-50%',
            }}
            animate={{
              opacity: point.opacity,
              scale: point.scale,
            }}
            transition={{
              duration: 0.2,
              ease: 'easeOut',
            }}
          >
            <div
              className="rounded-full"
              style={{
                width: `${size}px`,
                height: `${size}px`,
                background: `radial-gradient(circle, rgba(0, 255, 255, ${intensity}) 0%, rgba(0, 174, 239, ${intensity * 0.7}) 40%, transparent 70%)`,
                boxShadow: `0 0 ${size * 2}px rgba(0, 255, 255, ${intensity * 0.8})`,
                mixBlendMode: 'screen',
              }}
            />
          </motion.div>
        );
      })}

      {/* Outer Ring (appears on hover) */}
      {isHovering && (
        <motion.div
          className="fixed top-0 left-0 pointer-events-none z-[9997]"
          style={{
            x,
            y,
            translateX: '-50%',
            translateY: '-50%',
          }}
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 2.5, opacity: 0.6 }}
          exit={{ scale: 0, opacity: 0 }}
          transition={{
            type: 'spring',
            damping: 15,
            stiffness: 300,
          }}
        >
          <div
            className="w-5 h-5 rounded-full border border-cyan-400"
            style={{
              boxShadow: '0 0 15px #00FFFF',
              mixBlendMode: 'screen',
            }}
          />
        </motion.div>
      )}
    </>
  );
};

export default AnimatedCursor;