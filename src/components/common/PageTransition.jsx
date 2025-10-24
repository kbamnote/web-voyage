import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useLocation } from 'react-router-dom';
import TransitionOverlay from './TransitionOverlay';

const PageTransition = ({ children }) => {
  const location = useLocation();
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [showOverlay, setShowOverlay] = useState(false);
  const [currentKey, setCurrentKey] = useState(location.pathname);

  useEffect(() => {
    // Start transition when location changes
    if (currentKey !== location.pathname) {
      setIsTransitioning(true);
      setShowOverlay(true);
      
      // Update the key after overlay appears and stays for a moment
      setTimeout(() => {
        setCurrentKey(location.pathname);
      }, 600); // Allow overlay to be visible longer
    }
  }, [location.pathname, currentKey]);

  const handleOverlayComplete = () => {
    setShowOverlay(false);
    setIsTransitioning(false);
  };

  // Page animation variants
  const pageVariants = {
    initial: {
      y: '100%',
      opacity: 0,
    },
    in: {
      y: 0,
      opacity: 1,
    },
    out: {
      y: '-100%',
      opacity: 0,
    },
  };

  const pageTransition = {
    type: 'tween',
    ease: [0.4, 0, 0.2, 1],
    duration: 0.6,
  };

  return (
    <div className="relative min-h-screen overflow-hidden">
      <AnimatePresence mode="wait" onExitComplete={() => {}}>
        <motion.div
          key={currentKey}
          initial="initial"
          animate="in"
          exit="out"
          variants={pageVariants}
          transition={pageTransition}
          className="min-h-screen"
        >
          {children}
        </motion.div>
      </AnimatePresence>

      {/* Transition Overlay */}
      <AnimatePresence>
        {showOverlay && (
          <TransitionOverlay
            isVisible={showOverlay}
            onComplete={handleOverlayComplete}
          />
        )}
      </AnimatePresence>
    </div>
  );
};

export default PageTransition;