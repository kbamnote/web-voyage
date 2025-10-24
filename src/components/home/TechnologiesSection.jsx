import { motion } from "framer-motion";
import { useState } from "react";

const technologies = [
  {
    category: "Frontend",
    icon: "🎨",
    color: "from-cyan-400 to-blue-400",
    tech: [
      { name: "React", icon: "⚛️", level: 95 },
      { name: "Next.js", icon: "▲", level: 90 },
      { name: "Vue.js", icon: "💚", level: 85 },
      { name: "TypeScript", icon: "📘", level: 92 },
      { name: "Tailwind", icon: "🎨", level: 98 },
    ]
  },
  {
    category: "Backend",
    icon: "⚙️",
    color: "from-blue-400 to-purple-400",
    tech: [
      { name: "Node.js", icon: "🟢", level: 93 },
      { name: "Python", icon: "🐍", level: 88 },
      { name: "Express", icon: "🚂", level: 90 },
      { name: "MongoDB", icon: "🍃", level: 87 },
      { name: "PostgreSQL", icon: "🐘", level: 85 },
    ]
  },
  {
    category: "Mobile",
    icon: "📱",
    color: "from-purple-400 to-pink-400",
    tech: [
      { name: "React Native", icon: "📱", level: 90 },
      { name: "Flutter", icon: "🦋", level: 85 },
      { name: "Swift", icon: "🍎", level: 80 },
      { name: "Kotlin", icon: "🤖", level: 82 },
      { name: "Expo", icon: "⚡", level: 88 },
    ]
  },
  {
    category: "Cloud & DevOps",
    icon: "☁️",
    color: "from-cyan-400 to-green-400",
    tech: [
      { name: "AWS", icon: "☁️", level: 88 },
      { name: "Docker", icon: "🐳", level: 90 },
      { name: "Kubernetes", icon: "⚓", level: 85 },
      { name: "GitHub Actions", icon: "🔄", level: 92 },
      { name: "Vercel", icon: "▲", level: 95 },
    ]
  },
  {
    category: "Design",
    icon: "✨",
    color: "from-pink-400 to-red-400",
    tech: [
      { name: "Figma", icon: "🎨", level: 96 },
      { name: "Adobe XD", icon: "💎", level: 88 },
      { name: "Framer", icon: "🖼️", level: 90 },
      { name: "Blender", icon: "🔷", level: 75 },
      { name: "After Effects", icon: "🎬", level: 82 },
    ]
  },
  {
    category: "Tools",
    icon: "🔧",
    color: "from-orange-400 to-yellow-400",
    tech: [
      { name: "Git", icon: "📦", level: 98 },
      { name: "VS Code", icon: "💻", level: 99 },
      { name: "Postman", icon: "📮", level: 92 },
      { name: "Jira", icon: "📊", level: 85 },
      { name: "Slack", icon: "💬", level: 95 },
    ]
  }
];

export default function TechnologiesSection() {
  const [activeCategory, setActiveCategory] = useState(null);
  const [hoveredTech, setHoveredTech] = useState(null);

  return (
    <section className="relative py-24 bg-[#0a0a0f] text-white overflow-hidden">
      {/* Animated background */}
      <div className="absolute inset-0">
        {/* Grid pattern */}
        <motion.div
          animate={{ opacity: [0.1, 0.2, 0.1] }}
          transition={{ duration: 4, repeat: Infinity }}
          className="absolute inset-0"
          style={{
            backgroundImage: `radial-gradient(circle at center, rgba(34, 211, 238, 0.1) 1px, transparent 1px)`,
            backgroundSize: '40px 40px'
          }}
        />

        {/* Floating orbs */}
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            rotate: [0, 180, 360],
          }}
          transition={{ duration: 25, repeat: Infinity }}
          className="absolute top-0 left-1/4 w-96 h-96 bg-cyan-400/10 rounded-full blur-3xl"
        />
        <motion.div
          animate={{
            scale: [1, 1.3, 1],
            rotate: [360, 180, 0],
          }}
          transition={{ duration: 30, repeat: Infinity }}
          className="absolute bottom-0 right-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl"
        />
      </div>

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
              animate={{ rotate: [0, 360] }}
              transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
              className="text-lg"
            >
              🚀
            </motion.span>
            OUR TECH STACK
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
            className="text-5xl md:text-6xl font-bold mb-6"
          >
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-400">
              Technologies
            </span>
            <br />
            <span className="text-white">We Master</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            viewport={{ once: true }}
            className="text-gray-400 text-lg max-w-2xl mx-auto"
          >
            Leveraging cutting-edge tools and frameworks to build exceptional digital products
          </motion.p>
        </motion.div>

        {/* Technologies Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {technologies.map((category, catIndex) => (
            <motion.div
              key={catIndex}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: catIndex * 0.1 }}
              viewport={{ once: true }}
              onHoverStart={() => setActiveCategory(catIndex)}
              onHoverEnd={() => setActiveCategory(null)}
              className="relative group"
            >
              {/* Card glow */}
              <motion.div
                animate={activeCategory === catIndex ? {
                  opacity: [0.3, 0.6, 0.3],
                  scale: [1, 1.05, 1]
                } : {}}
                transition={{ duration: 2, repeat: Infinity }}
                className={`absolute -inset-1 bg-gradient-to-r ${category.color} rounded-2xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500`}
              />

              {/* Card */}
              <div className="relative h-full bg-[#0f0f16] border border-cyan-400/20 rounded-2xl p-6 backdrop-blur-sm overflow-hidden">
                {/* Header */}
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center gap-3">
                    <motion.div
                      whileHover={{ rotate: 360, scale: 1.2 }}
                      transition={{ duration: 0.5 }}
                      className={`w-12 h-12 bg-gradient-to-r ${category.color} rounded-xl flex items-center justify-center text-2xl`}
                    >
                      {category.icon}
                    </motion.div>
                    <h3 className={`text-xl font-bold bg-gradient-to-r ${category.color} bg-clip-text text-transparent`}>
                      {category.category}
                    </h3>
                  </div>

                  {/* Pulsing indicator */}
                  <motion.div
                    animate={{ scale: [1, 1.3, 1], opacity: [1, 0.5, 1] }}
                    transition={{ duration: 2, repeat: Infinity }}
                    className={`w-3 h-3 bg-gradient-to-r ${category.color} rounded-full`}
                  />
                </div>

                {/* Tech items */}
                <div className="space-y-3">
                  {category.tech.map((item, techIndex) => (
                    <motion.div
                      key={techIndex}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.4, delay: 0.6 + techIndex * 0.05 }}
                      viewport={{ once: true }}
                      onHoverStart={() => setHoveredTech(`${catIndex}-${techIndex}`)}
                      onHoverEnd={() => setHoveredTech(null)}
                      whileHover={{ x: 5 }}
                      className="relative"
                    >
                      <div className="flex items-center justify-between mb-1">
                        <div className="flex items-center gap-2">
                          <motion.span
                            animate={hoveredTech === `${catIndex}-${techIndex}` ? {
                              rotate: [0, 20, -20, 0],
                              scale: [1, 1.2, 1]
                            } : {}}
                            transition={{ duration: 0.5 }}
                            className="text-lg"
                          >
                            {item.icon}
                          </motion.span>
                          <span className="text-gray-300 font-medium">{item.name}</span>
                        </div>
                        <motion.span
                          animate={hoveredTech === `${catIndex}-${techIndex}` ? {
                            scale: [1, 1.2, 1]
                          } : {}}
                          className={`text-sm font-bold bg-gradient-to-r ${category.color} bg-clip-text text-transparent`}
                        >
                          {item.level}%
                        </motion.span>
                      </div>

                      {/* Progress bar */}
                      <div className="relative h-1.5 bg-gray-800 rounded-full overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          whileInView={{ width: `${item.level}%` }}
                          transition={{ duration: 1, delay: 0.8 + techIndex * 0.05 }}
                          viewport={{ once: true }}
                          className={`h-full bg-gradient-to-r ${category.color} relative`}
                        >
                          {/* Shine effect */}
                          <motion.div
                            animate={{ x: ["-100%", "200%"] }}
                            transition={{ duration: 2, repeat: Infinity, repeatDelay: 1 }}
                            className="absolute inset-0 w-1/3 bg-gradient-to-r from-transparent via-white/30 to-transparent skew-x-12"
                          />
                        </motion.div>

                        {/* Glow on hover */}
                        {hoveredTech === `${catIndex}-${techIndex}` && (
                          <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            className={`absolute inset-0 bg-gradient-to-r ${category.color} opacity-50 blur-sm`}
                          />
                        )}
                      </div>
                    </motion.div>
                  ))}
                </div>

                {/* Corner decoration */}
                <motion.div
                  animate={activeCategory === catIndex ? {
                    scale: [1, 1.2, 1],
                    rotate: [0, 90, 0]
                  } : {}}
                  transition={{ duration: 2, repeat: Infinity }}
                  className={`absolute -bottom-2 -right-2 w-16 h-16 bg-gradient-to-r ${category.color} opacity-10 rounded-tl-full`}
                />
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom stats */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          viewport={{ once: true }}
          className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6"
        >
          {[
            { number: "50+", label: "Technologies", icon: "🛠️" },
            { number: "10+", label: "Years Experience", icon: "⏱️" },
            { number: "100%", label: "Code Quality", icon: "✨" },
            { number: "24/7", label: "Support", icon: "💬" }
          ].map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.6 + index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.05, y: -5 }}
              className="relative group"
            >
              <motion.div
                animate={{
                  rotate: 360
                }}
                transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
                className="absolute -inset-1 bg-gradient-to-r from-cyan-400 to-blue-500 rounded-xl opacity-0 group-hover:opacity-20 blur-md"
              />
              <div className="relative bg-[#0f0f16] border border-cyan-400/30 rounded-xl p-6 text-center backdrop-blur-sm">
                <motion.div
                  animate={{ rotate: [0, 10, -10, 0] }}
                  transition={{ duration: 2, repeat: Infinity }}
                  className="text-3xl mb-2"
                >
                  {stat.icon}
                </motion.div>
                <motion.div
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  transition={{ duration: 0.5, delay: 0.8 + index * 0.1 }}
                  viewport={{ once: true }}
                  className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500 mb-1"
                >
                  {stat.number}
                </motion.div>
                <div className="text-gray-400 text-sm">{stat.label}</div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          viewport={{ once: true }}
          className="text-center mt-16"
        >
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="group relative px-10 py-4 border-2 border-cyan-400 rounded-lg font-semibold overflow-hidden"
          >
            <motion.span 
              className="relative z-10 flex items-center gap-2 text-cyan-400"
            >
              Start Your Project
              <motion.span
                animate={{ x: [0, 5, 0] }}
                transition={{ duration: 1.5, repeat: Infinity }}
              >
                →
              </motion.span>
            </motion.span>
            <motion.div
              className="absolute inset-0 bg-gradient-to-r from-cyan-400 to-blue-500"
              initial={{ x: "-100%" }}
              whileHover={{ x: 0 }}
              transition={{ duration: 0.3 }}
            />
          </motion.button>
        </motion.div>
      </div>

      {/* Floating tech icons */}
      {["⚛️", "🐍", "🦋", "☁️", "🎨", "🔧"].map((icon, i) => (
        <motion.div
          key={i}
          className="absolute text-4xl opacity-10"
          animate={{
            y: [0, -30, 0],
            rotate: [0, 360],
            opacity: [0.1, 0.3, 0.1]
          }}
          transition={{
            duration: 5 + i,
            repeat: Infinity,
            delay: i * 0.8,
          }}
          style={{
            left: `${15 + i * 15}%`,
            top: `${20 + (i % 3) * 30}%`,
          }}
        >
          {icon}
        </motion.div>
      ))}
    </section>
  );
}