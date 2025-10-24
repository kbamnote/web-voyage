import { motion } from "framer-motion";
import { useState } from "react";

const services = [
  {
    icon: "🎨",
    title: "UI/UX Design",
    description: "Creating intuitive and visually stunning interfaces that captivate users and drive engagement.",
    features: ["Wireframing", "Prototyping", "User Research"]
  },
  {
    icon: "💻",
    title: "Web Development",
    description: "Building robust, scalable, and responsive websites using cutting-edge technologies.",
    features: ["React/Next.js", "Performance", "SEO Optimized"]
  },
  {
    icon: "📱",
    title: "Mobile Apps",
    description: "Crafting seamless mobile experiences for iOS and Android platforms.",
    features: ["Native Apps", "Cross-Platform", "App Store Ready"]
  },
  {
    icon: "🚀",
    title: "Brand Identity",
    description: "Developing unique brand identities that resonate with your target audience.",
    features: ["Logo Design", "Style Guides", "Brand Strategy"]
  },
  {
    icon: "⚡",
    title: "Performance Optimization",
    description: "Enhancing website speed and performance for better user experience and rankings.",
    features: ["Speed Boost", "Code Splitting", "Caching"]
  },
  {
    icon: "🔧",
    title: "Maintenance & Support",
    description: "Providing ongoing support and updates to keep your digital presence running smoothly.",
    features: ["24/7 Support", "Updates", "Bug Fixes"]
  }
];

export default function ServicesPreview() {
  const [hoveredIndex, setHoveredIndex] = useState(null);

  return (
    <section className="relative py-24 bg-gradient-to-b from-[#0a0a0f] to-[#050508] text-white overflow-hidden">
      {/* Animated background grid */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute inset-0" style={{
          backgroundImage: `linear-gradient(rgba(34, 211, 238, 0.1) 1px, transparent 1px),
                           linear-gradient(90deg, rgba(34, 211, 238, 0.1) 1px, transparent 1px)`,
          backgroundSize: '50px 50px'
        }} />
      </div>

      {/* Floating orbs */}
      <motion.div
        animate={{
          scale: [1, 1.3, 1],
          x: [0, 100, 0],
          y: [0, -50, 0],
        }}
        transition={{ duration: 20, repeat: Infinity }}
        className="absolute top-20 right-20 w-72 h-72 bg-cyan-400/10 rounded-full blur-3xl"
      />
      <motion.div
        animate={{
          scale: [1, 1.2, 1],
          x: [0, -80, 0],
          y: [0, 80, 0],
        }}
        transition={{ duration: 25, repeat: Infinity }}
        className="absolute bottom-20 left-20 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl"
      />

      <div className="relative max-w-7xl mx-auto px-8 md:px-16">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-4 py-2 border border-cyan-400/40 rounded-full text-cyan-400 text-sm font-semibold backdrop-blur-sm bg-cyan-400/5 mb-6"
          >
            <motion.span
              animate={{ rotate: 360 }}
              transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
              className="text-lg"
            >
              ⚙️
            </motion.span>
            OUR SERVICES
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
            className="text-5xl md:text-6xl font-bold mb-6"
          >
            <span className="text-white">What We </span>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">
              Deliver
            </span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            viewport={{ once: true }}
            className="text-gray-400 text-lg max-w-2xl mx-auto"
          >
            From concept to launch, we provide end-to-end digital solutions tailored to your business needs
          </motion.p>
        </motion.div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              onHoverStart={() => setHoveredIndex(index)}
              onHoverEnd={() => setHoveredIndex(null)}
              className="relative group"
            >
              {/* Card glow effect */}
              <motion.div
                animate={hoveredIndex === index ? {
                  opacity: [0.5, 0.8, 0.5],
                  scale: [1, 1.05, 1]
                } : {}}
                transition={{ duration: 2, repeat: Infinity }}
                className="absolute -inset-1 bg-gradient-to-r from-cyan-400/30 to-blue-500/30 rounded-2xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"
              />

              {/* Card */}
              <motion.div
                whileHover={{ y: -8 }}
                transition={{ duration: 0.3 }}
                className="relative h-full bg-[#0f0f16] border border-cyan-400/20 rounded-2xl p-8 backdrop-blur-sm overflow-hidden"
              >
                {/* Background pattern */}
                <div className="absolute top-0 right-0 w-32 h-32 opacity-5">
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                    className="text-6xl"
                  >
                    {service.icon}
                  </motion.div>
                </div>

                {/* Icon */}
                <motion.div
                  whileHover={{ scale: 1.2, rotate: 360 }}
                  transition={{ duration: 0.5 }}
                  className="relative w-16 h-16 mb-6 bg-gradient-to-br from-cyan-400/20 to-blue-500/20 rounded-xl flex items-center justify-center border border-cyan-400/30"
                >
                  <motion.span
                    animate={hoveredIndex === index ? {
                      scale: [1, 1.2, 1]
                    } : {}}
                    transition={{ duration: 0.5 }}
                    className="text-3xl"
                  >
                    {service.icon}
                  </motion.span>
                  
                  {/* Icon glow */}
                  <motion.div
                    animate={hoveredIndex === index ? {
                      scale: [1, 1.5],
                      opacity: [0.5, 0]
                    } : {}}
                    transition={{ duration: 1, repeat: Infinity }}
                    className="absolute inset-0 bg-cyan-400/30 rounded-xl blur-md"
                  />
                </motion.div>

                {/* Content */}
                <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-cyan-400 transition-colors duration-300">
                  {service.title}
                </h3>

                <p className="text-gray-400 mb-6 leading-relaxed">
                  {service.description}
                </p>

                {/* Features */}
                <div className="flex flex-wrap gap-2">
                  {service.features.map((feature, i) => (
                    <motion.span
                      key={i}
                      initial={{ opacity: 0, scale: 0.8 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.3, delay: 0.6 + i * 0.1 }}
                      viewport={{ once: true }}
                      whileHover={{ scale: 1.05 }}
                      className="px-3 py-1 bg-cyan-400/10 border border-cyan-400/30 rounded-full text-cyan-400 text-xs font-medium"
                    >
                      {feature}
                    </motion.span>
                  ))}
                </div>

                {/* Hover arrow */}
                <motion.div
                  initial={{ opacity: 0, x: -10 }}
                  animate={hoveredIndex === index ? { opacity: 1, x: 0 } : { opacity: 0, x: -10 }}
                  transition={{ duration: 0.3 }}
                  className="absolute bottom-6 right-6 text-cyan-400 text-2xl"
                >
                  →
                </motion.div>

                {/* Corner accents */}
                <motion.div
                  animate={hoveredIndex === index ? { scale: 1.2 } : { scale: 1 }}
                  className="absolute top-0 right-0 w-20 h-20 border-t-2 border-r-2 border-cyan-400/30 rounded-tr-2xl"
                />
                <motion.div
                  animate={hoveredIndex === index ? { scale: 1.2 } : { scale: 1 }}
                  className="absolute bottom-0 left-0 w-20 h-20 border-b-2 border-l-2 border-cyan-400/30 rounded-bl-2xl"
                />
              </motion.div>
            </motion.div>
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          viewport={{ once: true }}
          className="text-center mt-16"
        >
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="group relative px-10 py-4 border-2 border-cyan-400 rounded-lg text-cyan-400 font-semibold overflow-hidden transition-all duration-300"
          >
            <motion.span 
              className="relative z-10 flex items-center gap-2"
              whileHover={{ x: -5 }}
            >
              View All Services
              <motion.span
                animate={{ x: [0, 5, 0] }}
                transition={{ duration: 1.5, repeat: Infinity }}
              >
                →
              </motion.span>
            </motion.span>
            <motion.div
              className="absolute inset-0 bg-cyan-400"
              initial={{ x: "-100%" }}
              whileHover={{ x: 0 }}
              transition={{ duration: 0.3 }}
            />
          </motion.button>
        </motion.div>
      </div>

      {/* Animated particles */}
      {[...Array(8)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-2 h-2 bg-cyan-400/40 rounded-full"
          animate={{
            y: [0, -150, 0],
            x: [0, Math.random() * 100 - 50, 0],
            opacity: [0, 1, 0],
          }}
          transition={{
            duration: 4 + i,
            repeat: Infinity,
            delay: i * 0.7,
          }}
          style={{
            left: `${10 + i * 12}%`,
            bottom: `${20}%`,
          }}
        />
      ))}
    </section>
  );
}