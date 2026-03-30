'use client';

import { motion } from 'framer-motion';

const leftVariants = {
  hidden: { opacity: 0, x: -50 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.8, ease: 'easeOut' },
  },
};

const rightVariants = {
  hidden: { opacity: 0, x: 50 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.8, ease: 'easeOut' },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.1 + 0.3, duration: 0.6, ease: 'easeOut' },
  }),
};

export default function Home() {
  return (
    <main className="min-h-screen bg-black pt-20 overflow-hidden">
      {/* Hero Section */}
      <section id="home" className="min-h-[calc(100vh-80px)] flex items-center justify-center px-6 py-20 relative overflow-hidden">
        {/* Animated Background Gradients */}
        <div className="absolute inset-0 -z-10 overflow-hidden">
          <motion.div
            animate={{ x: [0, 50, 0], y: [0, 30, 0] }}
            transition={{ duration: 15, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute -top-40 -left-40 w-96 h-96 bg-gradient-to-br from-[#FF3E9B]/40 via-[#FF3E9B]/20 to-transparent rounded-full blur-3xl"
          ></motion.div>

          <motion.div
            animate={{ x: [0, -50, 0], y: [0, -30, 0] }}
            transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
            className="absolute -bottom-40 -right-40 w-80 h-80 bg-gradient-to-tl from-[#FF3E9B]/30 via-pink-600/20 to-transparent rounded-full blur-3xl"
          ></motion.div>

          <div className="absolute inset-0 bg-gradient-to-b from-black via-transparent to-black"></div>
        </div>

        <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-8 items-center">
          {/* Left Side - Video */}
          <motion.div
            variants={leftVariants}
            initial="hidden"
            animate="visible"
            className="relative h-96 lg:h-full lg:min-h-screen flex items-center justify-center"
          >
            <motion.div
              whileHover={{ scale: 1.02 }}
              className="relative w-full h-96 lg:h-96 rounded-3xl overflow-hidden shadow-2xl shadow-[#FF3E9B]/40 border border-[#FF3E9B]/30"
            >
              {/* Video Placeholder with Gradient */}
              <div className="absolute inset-0 bg-gradient-to-br from-[#FF3E9B]/30 via-pink-600/20 to-transparent"></div>

              {/* Video Background Gradient Orbs */}
              <motion.div
                animate={{ scale: [1, 1.1, 1] }}
                transition={{ duration: 8, repeat: Infinity }}
                className="absolute inset-0 bg-gradient-to-br from-[#FF3E9B] via-pink-600 to-rose-600 opacity-10"
              ></motion.div>

              {/* Play Button */}
              <div className="absolute inset-0 flex items-center justify-center backdrop-blur-sm">
                <motion.button
                  whileHover={{ scale: 1.15 }}
                  whileTap={{ scale: 0.9 }}
                  className="w-20 h-20 rounded-full bg-gradient-to-r from-[#FF3E9B] to-pink-600 flex items-center justify-center shadow-lg shadow-[#FF3E9B]/50 hover:shadow-[#FF3E9B]/80 transition-shadow"
                >
                  <svg className="w-8 h-8 text-white ml-1" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M8 5v14l11-7z" />
                  </svg>
                </motion.button>
              </div>
            </motion.div>

            {/* Floating Badge on Video */}
            <motion.div
              animate={{ y: [-10, 10, -10] }}
              transition={{ duration: 4, repeat: Infinity }}
              className="absolute -bottom-6 -right-6 bg-gradient-to-r from-[#FF3E9B] to-pink-600 px-6 py-3 rounded-full shadow-lg shadow-[#FF3E9B]/50 backdrop-blur-sm border border-white/20"
            >
              <p className="text-white font-bold text-sm">Premium Quality</p>
            </motion.div>
          </motion.div>

          {/* Right Side - Content */}
          <motion.div
            variants={rightVariants}
            initial="hidden"
            animate="visible"
            className="flex flex-col justify-center"
          >
            {/* Badge */}
            <motion.div
              custom={0}
              variants={itemVariants}
              initial="hidden"
              animate="visible"
              className="mb-6"
            >
              <motion.div
                whileHover={{ scale: 1.05 }}
                className="w-fit px-4 py-2 rounded-full border border-[#FF3E9B]/50 bg-gradient-to-r from-[#FF3E9B]/10 to-pink-600/10"
              >
                <span className="bg-gradient-to-r from-[#FF3E9B] to-pink-500 bg-clip-text text-transparent font-semibold text-sm">
                  ✨ Professional Video Editing
                </span>
              </motion.div>
            </motion.div>

            {/* Main Heading */}
            <motion.h1
              custom={1}
              variants={itemVariants}
              initial="hidden"
              animate="visible"
              className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-black mb-6 leading-tight"
            >
              <span className="text-white block">Master Video</span>
              <span className="bg-gradient-to-r from-[#FF3E9B] via-pink-500 to-rose-500 bg-clip-text text-transparent block">
                Editing Like a Pro
              </span>
            </motion.h1>

            {/* Subheading */}
            <motion.p
              custom={2}
              variants={itemVariants}
              initial="hidden"
              animate="visible"
              className="text-lg lg:text-xl text-white/80 mb-8 leading-relaxed font-light max-w-xl"
            >
              Learn professional editing techniques and create stunning <span className="text-[#FF3E9B] font-semibold">viral-worthy content</span>. Transform your raw footage into <span className="text-[#FF3E9B] font-semibold">cinematic masterpieces</span>.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              custom={3}
              variants={itemVariants}
              initial="hidden"
              animate="visible"
              className="flex flex-col sm:flex-row gap-4 mb-8"
            >
              <motion.button
                whileHover={{ scale: 1.05, boxShadow: '0 0 40px rgba(255, 62, 155, 0.5)' }}
                whileTap={{ scale: 0.95 }}
                className="bg-gradient-to-r from-[#FF3E9B] via-pink-500 to-rose-500 hover:from-[#FF1E7B] hover:via-pink-600 hover:to-rose-600 text-white font-bold px-8 py-4 rounded-full shadow-lg shadow-[#FF3E9B]/40 flex items-center gap-2 justify-center relative overflow-hidden group"
              >
                <span className="relative z-10">Get Started Now</span>
                <motion.span
                  animate={{ x: [0, 5, 0] }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  →
                </motion.span>
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.05, boxShadow: '0 0 30px rgba(255, 62, 155, 0.3)' }}
                whileTap={{ scale: 0.95 }}
                className="border-2 border-[#FF3E9B]/40 hover:border-[#FF3E9B] text-white font-semibold px-8 py-4 rounded-full bg-gradient-to-r from-[#FF3E9B]/5 to-pink-600/5"
              >
                View Portfolio
              </motion.button>
            </motion.div>

            {/* Stats */}
            <motion.div
              custom={4}
              variants={itemVariants}
              initial="hidden"
              animate="visible"
              className="flex gap-8 pt-8 border-t border-white/10"
            >
              {[
                { number: '500+', label: 'Editors' },
                { number: '10K+', label: 'Projects' },
                { number: '4.9/5', label: 'Rating' },
              ].map((stat, i) => (
                <div key={i}>
                  <p className="text-3xl font-black bg-gradient-to-r from-[#FF3E9B] to-pink-500 bg-clip-text text-transparent">
                    {stat.number}
                  </p>
                  <p className="text-white/60 text-sm font-medium">{stat.label}</p>
                </div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </section>
    </main>
  );
}
