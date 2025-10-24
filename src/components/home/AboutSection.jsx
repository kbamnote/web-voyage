import { motion } from "framer-motion";
import { useState } from "react";

export default function AboutSection() {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <section className="relative py-24 bg-[#0a0a0f] text-white overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            rotate: [0, 90, 0],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "linear"
          }}
          className="absolute -top-40 -right-40 w-96 h-96 bg-cyan-400/10 rounded-full blur-3xl"
        />
        <motion.div
          animate={{
            scale: [1, 1.3, 1],
            rotate: [0, -90, 0],
          }}
          transition={{
            duration: 25,
            repeat: Infinity,
            ease: "linear"
          }}
          className="absolute -bottom-40 -left-40 w-96 h-96 bg-cyan-400/10 rounded-full blur-3xl"
        />
        
        {/* Floating particles */}
        {[...Array(6)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-2 h-2 bg-cyan-400/30 rounded-full"
            animate={{
              y: [0, -100, 0],
              x: [0, Math.random() * 100 - 50, 0],
              opacity: [0.3, 0.8, 0.3],
            }}
            transition={{
              duration: 3 + i,
              repeat: Infinity,
              delay: i * 0.5,
            }}
            style={{
              left: `${10 + i * 15}%`,
              top: `${30 + i * 10}%`,
            }}
          />
        ))}
      </div>

      <div className="relative flex flex-col md:flex-row items-center justify-between px-8 md:px-24 gap-16 max-w-7xl mx-auto">
        {/* Left: Text */}
        <motion.div
          initial={{ opacity: 0, x: -100 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="md:w-1/2 space-y-6 z-10"
        >
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-4 py-2 border border-cyan-400/40 rounded-full text-cyan-400 text-sm font-semibold backdrop-blur-sm bg-cyan-400/5"
          >
            <motion.span
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="w-2 h-2 bg-cyan-400 rounded-full"
            />
            WHO WE ARE
          </motion.div>
          
          <motion.h2 
            className="text-5xl md:text-6xl font-bold leading-tight"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            viewport={{ once: true }}
          >
            <motion.span 
              className="inline-block text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-blue-400 to-cyan-400"
              animate={{ backgroundPosition: ["0%", "100%", "0%"] }}
              transition={{ duration: 5, repeat: Infinity }}
              style={{ backgroundSize: "200% auto" }}
            >
              Crafting Digital
            </motion.span>
            <br />
            <motion.span 
              className="inline-block text-white"
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.5 }}
              viewport={{ once: true }}
            >
              Experiences
            </motion.span>
          </motion.h2>
          
          <motion.div 
            className="space-y-4"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            viewport={{ once: true }}
          >
            <p className="text-gray-400 text-lg leading-relaxed">
              At WebVoyage, we design and develop dynamic, responsive, and
              visually stunning websites that help brands grow and stand out in
              the digital space.
            </p>
            <p className="text-gray-400 text-lg leading-relaxed">
              We believe every website should be more than a page — it should be an{" "}
              <motion.span 
                className="text-cyan-400 font-semibold inline-block"
                animate={{ 
                  textShadow: [
                    "0 0 0px rgba(34, 211, 238, 0)",
                    "0 0 20px rgba(34, 211, 238, 0.6)",
                    "0 0 0px rgba(34, 211, 238, 0)"
                  ]
                }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                experience
              </motion.span>.
            </p>
          </motion.div>

          <motion.button
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            viewport={{ once: true }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onHoverStart={() => setIsHovered(true)}
            onHoverEnd={() => setIsHovered(false)}
            className="group relative mt-6 px-8 py-4 border-2 border-cyan-400 rounded-lg text-cyan-400 font-semibold overflow-hidden transition-all duration-300"
          >
            <motion.span 
              className="relative z-10 flex items-center gap-2"
              animate={isHovered ? { x: -5 } : { x: 0 }}
            >
              Learn More
              <motion.span
                animate={isHovered ? { x: 10 } : { x: 0 }}
                transition={{ duration: 0.3 }}
              >
                →
              </motion.span>
            </motion.span>
            <motion.div
              className="absolute inset-0 bg-cyan-400"
              initial={{ x: "-100%" }}
              animate={isHovered ? { x: 0 } : { x: "-100%" }}
              transition={{ duration: 0.3 }}
            />
            <motion.div
              className="absolute inset-0 bg-cyan-400/20"
              animate={isHovered ? { scale: [1, 1.5], opacity: [1, 0] } : {}}
              transition={{ duration: 0.6, repeat: isHovered ? Infinity : 0 }}
            />
          </motion.button>

          {/* Stats Row */}
          <motion.div 
            className="flex gap-8 pt-8"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1 }}
            viewport={{ once: true }}
          >
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="relative"
            >
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                className="absolute inset-0 bg-gradient-to-r from-cyan-400/20 to-transparent rounded-lg blur-md"
              />
              <div className="relative bg-[#0f0f16] border border-cyan-400/30 rounded-lg p-4 backdrop-blur-sm">
                <motion.div 
                  className="text-3xl font-bold text-cyan-400"
                  initial={{ opacity: 0, scale: 0.5 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5, delay: 1.2 }}
                  viewport={{ once: true }}
                >
                  500+
                </motion.div>
                <div className="text-gray-400 text-sm">Projects</div>
              </div>
            </motion.div>

            <motion.div
              whileHover={{ scale: 1.05 }}
              className="relative"
            >
              <motion.div
                animate={{ rotate: -360 }}
                transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                className="absolute inset-0 bg-gradient-to-r from-cyan-400/20 to-transparent rounded-lg blur-md"
              />
              <div className="relative bg-[#0f0f16] border border-cyan-400/30 rounded-lg p-4 backdrop-blur-sm">
                <motion.div 
                  className="text-3xl font-bold text-cyan-400"
                  initial={{ opacity: 0, scale: 0.5 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5, delay: 1.4 }}
                  viewport={{ once: true }}
                >
                  98%
                </motion.div>
                <div className="text-gray-400 text-sm">Satisfaction</div>
              </div>
            </motion.div>
          </motion.div>
        </motion.div>

        {/* Right: Image with effects */}
        <motion.div
          initial={{ opacity: 0, x: 100, rotateY: -20 }}
          whileInView={{ opacity: 1, x: 0, rotateY: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
          viewport={{ once: true }}
          className="md:w-1/2 flex justify-center relative z-10"
        >
          <motion.div
            whileHover={{ scale: 1.03, rotateY: 5 }}
            transition={{ duration: 0.4 }}
            className="relative group"
            style={{ perspective: "1000px" }}
          >
            {/* Animated glow effect */}
            <motion.div
              animate={{
                scale: [1, 1.1, 1],
                opacity: [0.3, 0.6, 0.3],
              }}
              transition={{ duration: 3, repeat: Infinity }}
              className="absolute -inset-4 bg-gradient-to-r from-cyan-400/30 to-blue-500/30 rounded-3xl blur-2xl"
            />
            
            {/* Border animation */}
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
              className="absolute -inset-1 bg-gradient-to-r from-cyan-400 via-blue-500 to-cyan-400 rounded-2xl opacity-50 blur-sm"
            />
            
            <div className="relative">
              <img
                src="https://images.unsplash.com/photo-1556761175-129418cb2dfe?auto=format&fit=crop&w=900&q=80"
                alt="Team working"
                className="rounded-2xl shadow-2xl relative z-10 w-full"
              />
              
              {/* Animated corner accents */}
              <motion.div 
                className="absolute -top-2 -left-2 w-24 h-24"
                initial={{ opacity: 0, scale: 0 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: 0.8 }}
                viewport={{ once: true }}
              >
                <motion.div
                  animate={{ 
                    pathLength: [0, 1],
                    opacity: [0.5, 1, 0.5]
                  }}
                  transition={{ duration: 2, repeat: Infinity }}
                  className="w-full h-full border-t-4 border-l-4 border-cyan-400 rounded-tl-2xl"
                />
              </motion.div>
              
              <motion.div 
                className="absolute -bottom-2 -right-2 w-24 h-24"
                initial={{ opacity: 0, scale: 0 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: 1 }}
                viewport={{ once: true }}
              >
                <motion.div
                  animate={{ 
                    pathLength: [0, 1],
                    opacity: [0.5, 1, 0.5]
                  }}
                  transition={{ duration: 2, repeat: Infinity, delay: 1 }}
                  className="w-full h-full border-b-4 border-r-4 border-cyan-400 rounded-br-2xl"
                />
              </motion.div>

              {/* Scan line effect */}
              <motion.div
                animate={{ y: ["0%", "400%"] }}
                transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-cyan-400/50 to-transparent"
              />
            </div>

            {/* Floating elements around image */}
            <motion.div
              animate={{ 
                y: [0, -20, 0],
                rotate: [0, 5, 0]
              }}
              transition={{ duration: 4, repeat: Infinity }}
              className="absolute -top-6 -right-6 w-16 h-16 border-2 border-cyan-400/40 rounded-lg backdrop-blur-sm bg-cyan-400/5 flex items-center justify-center"
            >
              <motion.div
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="text-2xl"
              >
                ✨
              </motion.div>
            </motion.div>

            <motion.div
              animate={{ 
                y: [0, 20, 0],
                rotate: [0, -5, 0]
              }}
              transition={{ duration: 5, repeat: Infinity, delay: 1 }}
              className="absolute -bottom-6 -left-6 w-16 h-16 border-2 border-cyan-400/40 rounded-lg backdrop-blur-sm bg-cyan-400/5 flex items-center justify-center"
            >
              <motion.div
                animate={{ rotate: [0, 360] }}
                transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                className="text-2xl"
              >
                ⚡
              </motion.div>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}