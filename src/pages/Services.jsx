import React from 'react';
import { motion } from 'framer-motion';

const Services = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-green-900 via-teal-900 to-blue-900 flex items-center justify-center p-8">
      <motion.div
        className="text-center max-w-4xl"
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.2 }}
      >
        <motion.h1
          className="text-6xl md:text-8xl font-bold mb-6"
          style={{
            background: 'linear-gradient(45deg, #10B981, #06B6D4, #3B82F6)',
            backgroundClip: 'text',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            textShadow: '0 0 30px rgba(16, 185, 129, 0.5)',
          }}
        >
          Our Services
        </motion.h1>

        <motion.p
          className="text-xl md:text-2xl text-teal-300 mb-12 leading-relaxed"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.5 }}
        >
          Comprehensive web development solutions tailored to your needs.
        </motion.p>
      </motion.div>
    </div>
  );
};

export default Services;