import React from 'react';
import { motion } from 'framer-motion';

const Contact = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-900 via-purple-900 to-pink-900 flex items-center justify-center p-8">
      <motion.div
        className="text-center max-w-4xl"
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.2 }}
      >
        <motion.h1
          className="text-6xl md:text-8xl font-bold mb-6"
          style={{
            background: 'linear-gradient(45deg, #6366F1, #8B5CF6, #EC4899)',
            backgroundClip: 'text',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            textShadow: '0 0 30px rgba(99, 102, 241, 0.5)',
          }}
        >
          Contact Us
        </motion.h1>

        <motion.p
          className="text-xl md:text-2xl text-indigo-300 mb-12 leading-relaxed"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.5 }}
        >
          Let's start a conversation about your next project.
        </motion.p>
      </motion.div>
    </div>
  );
};

export default Contact;