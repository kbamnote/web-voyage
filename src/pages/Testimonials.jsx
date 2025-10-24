import React from 'react';
import { motion } from 'framer-motion';

const Testimonials = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-yellow-900 via-orange-900 to-red-900 flex items-center justify-center p-8">
      <motion.div
        className="text-center max-w-4xl"
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.2 }}
      >
        <motion.h1
          className="text-6xl md:text-8xl font-bold mb-6"
          style={{
            background: 'linear-gradient(45deg, #F59E0B, #F97316, #EF4444)',
            backgroundClip: 'text',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            textShadow: '0 0 30px rgba(245, 158, 11, 0.5)',
          }}
        >
          Testimonials
        </motion.h1>

        <motion.p
          className="text-xl md:text-2xl text-yellow-300 mb-12 leading-relaxed"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.5 }}
        >
          What our clients say about working with us.
        </motion.p>
      </motion.div>
    </div>
  );
};

export default Testimonials;