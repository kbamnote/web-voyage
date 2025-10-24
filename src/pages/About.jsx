import React from 'react';
import { motion } from 'framer-motion';

const About = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-blue-900 to-gray-900 flex items-center justify-center p-8">
      <motion.div
        className="text-center max-w-4xl"
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.2 }}
      >
        <motion.h1
          className="text-6xl md:text-8xl font-bold mb-6"
          style={{
            background: 'linear-gradient(45deg, #FF6B6B, #4ECDC4, #45B7D1)',
            backgroundClip: 'text',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            textShadow: '0 0 30px rgba(255, 107, 107, 0.5)',
          }}
          initial={{ scale: 0.8 }}
          animate={{ scale: 1 }}
          transition={{ duration: 1, delay: 0.3 }}
        >
          About Us
        </motion.h1>

        <motion.p
          className="text-xl md:text-2xl text-purple-300 mb-12 leading-relaxed"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.5 }}
        >
          We are passionate about creating amazing web experiences with cutting-edge technology and beautiful design.
        </motion.p>

        <motion.div
          className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.7 }}
        >
          <div className="p-6 bg-white/10 backdrop-blur-sm rounded-lg border border-purple-400/30">
            <h3 className="text-2xl font-bold text-purple-300 mb-4">Innovation</h3>
            <p className="text-gray-300">Pushing the boundaries of what's possible in web development.</p>
          </div>
          
          <div className="p-6 bg-white/10 backdrop-blur-sm rounded-lg border border-blue-400/30">
            <h3 className="text-2xl font-bold text-blue-300 mb-4">Quality</h3>
            <p className="text-gray-300">Delivering exceptional results with attention to every detail.</p>
          </div>
          
          <div className="p-6 bg-white/10 backdrop-blur-sm rounded-lg border border-cyan-400/30">
            <h3 className="text-2xl font-bold text-cyan-300 mb-4">Experience</h3>
            <p className="text-gray-300">Years of expertise in modern web technologies and design.</p>
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
};

export default About;