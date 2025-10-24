import { motion } from "framer-motion";
import { useState } from "react";

const testimonials = [
  {
    name: "Priya Sharma",
    role: "CEO, TechVista Solutions",
    company: "Mumbai",
    image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&h=400&fit=crop",
    rating: 5,
    text: "Working with this team transformed our digital presence completely. Their attention to detail and innovative approach exceeded all our expectations. Highly recommended!",
    gradient: "from-cyan-400 to-blue-500"
  },
  {
    name: "Rajesh Kumar",
    role: "Founder, StartUp Hub",
    company: "Bangalore",
    image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=400&h=400&fit=crop",
    rating: 5,
    text: "The team delivered a stunning website that perfectly captured our brand identity. Their professionalism and expertise made the entire process seamless.",
    gradient: "from-blue-400 to-purple-500"
  },
  {
    name: "Ananya Desai",
    role: "Marketing Director, StyleCraft",
    company: "Delhi",
    image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&h=400&fit=crop",
    rating: 5,
    text: "Exceptional work! They understood our vision and brought it to life with creativity and technical excellence. Our conversion rates increased by 150%.",
    gradient: "from-purple-400 to-pink-500"
  },
  {
    name: "Arjun Patel",
    role: "CTO, FinTech Innovations",
    company: "Pune",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop",
    rating: 5,
    text: "Their technical expertise and problem-solving abilities are outstanding. They delivered a complex application on time and within budget.",
    gradient: "from-cyan-400 to-teal-500"
  },
  {
    name: "Meera Reddy",
    role: "Owner, Artisan Collective",
    company: "Hyderabad",
    image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=400&h=400&fit=crop",
    rating: 5,
    text: "They brought our e-commerce vision to life beautifully. The user experience is flawless and our customers love the new platform!",
    gradient: "from-pink-400 to-rose-500"
  },
  {
    name: "Vikram Singh",
    role: "Director, Global Ventures",
    company: "Chennai",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=400&fit=crop",
    rating: 5,
    text: "Professional, creative, and results-driven. They transformed our outdated website into a modern, high-performing platform.",
    gradient: "from-blue-400 to-cyan-500"
  }
];

export default function Testimonials() {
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
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="text-lg"
            >
              💬
            </motion.span>
            TESTIMONIALS
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
            className="text-5xl md:text-6xl font-bold mb-6"
          >
            <span className="text-white">What Our </span>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">
              Clients Say
            </span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            viewport={{ once: true }}
            className="text-gray-400 text-lg max-w-2xl mx-auto"
          >
            Don't just take our word for it. Here's what our clients have to say about working with us
          </motion.p>
        </motion.div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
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
                {/* Quote mark background */}
                <div className="absolute top-4 right-4 text-8xl text-cyan-400/5 font-serif leading-none">
                  "
                </div>

                {/* Profile Section */}
                <div className="relative flex items-center gap-4 mb-6">
                  <motion.div
                    whileHover={{ scale: 1.1 }}
                    transition={{ duration: 0.3 }}
                    className="relative"
                  >
                    <motion.div
                      animate={hoveredIndex === index ? {
                        scale: [1, 1.2, 1],
                        rotate: [0, 180, 360]
                      } : {}}
                      transition={{ duration: 3, repeat: Infinity }}
                      className={`absolute -inset-1 bg-gradient-to-r ${testimonial.gradient} rounded-full blur-md opacity-50`}
                    />
                    <img
                      src={testimonial.image}
                      alt={testimonial.name}
                      className="relative w-16 h-16 rounded-full object-cover border-2 border-cyan-400/50"
                    />
                  </motion.div>

                  <div>
                    <h3 className="text-lg font-bold text-white group-hover:text-cyan-400 transition-colors duration-300">
                      {testimonial.name}
                    </h3>
                    <p className="text-sm text-gray-400">{testimonial.role}</p>
                    <p className="text-xs text-cyan-400/70">{testimonial.company}</p>
                  </div>
                </div>

                {/* Rating Stars */}
                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <motion.span
                      key={i}
                      initial={{ opacity: 0, scale: 0 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.3, delay: 0.6 + i * 0.1 }}
                      viewport={{ once: true }}
                      animate={hoveredIndex === index ? {
                        scale: [1, 1.3, 1],
                        rotate: [0, 360, 0]
                      } : {}}
                      className="text-yellow-400 text-lg"
                    >
                      ★
                    </motion.span>
                  ))}
                </div>

                {/* Testimonial Text */}
                <p className="text-gray-300 leading-relaxed mb-4 relative z-10">
                  "{testimonial.text}"
                </p>

                {/* Corner accents */}
                <motion.div
                  animate={hoveredIndex === index ? { scale: 1.2 } : { scale: 1 }}
                  className="absolute top-0 right-0 w-20 h-20 border-t-2 border-r-2 border-cyan-400/30 rounded-tr-2xl"
                />
                <motion.div
                  animate={hoveredIndex === index ? { scale: 1.2 } : { scale: 1 }}
                  className="absolute bottom-0 left-0 w-20 h-20 border-b-2 border-l-2 border-cyan-400/30 rounded-bl-2xl"
                />

                {/* Verified badge */}
                <motion.div
                  initial={{ opacity: 0, scale: 0.5 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5, delay: 0.8 }}
                  viewport={{ once: true }}
                  className="absolute bottom-6 right-6 flex items-center gap-1 px-2 py-1 bg-cyan-400/10 border border-cyan-400/30 rounded-full"
                >
                  <span className="text-cyan-400 text-xs">✓</span>
                  <span className="text-cyan-400 text-xs font-medium">Verified</span>
                </motion.div>
              </motion.div>
            </motion.div>
          ))}
        </div>

        {/* Stats Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          viewport={{ once: true }}
          className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-16 p-8 border border-cyan-400/20 rounded-2xl bg-[#0f0f16]/50 backdrop-blur-sm"
        >
          {[
            { number: "150+", label: "Happy Clients" },
            { number: "98%", label: "Satisfaction Rate" },
            { number: "200+", label: "Projects Completed" },
            { number: "50+", label: "Five Star Reviews" }
          ].map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.5 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.05 }}
              className="text-center"
            >
              <motion.div
                animate={{ scale: [1, 1.1, 1] }}
                transition={{ duration: 2, repeat: Infinity, delay: index * 0.2 }}
                className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500 mb-2"
              >
                {stat.number}
              </motion.div>
              <div className="text-gray-400 text-sm">{stat.label}</div>
            </motion.div>
          ))}
        </motion.div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          viewport={{ once: true }}
          className="text-center mt-12"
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
              Read More Reviews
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